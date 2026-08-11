/**
 * LocalStorage Storage Engine & State Manager for Produktif OS
 */

const STORAGE_KEY = 'produktif_os_state_v1';

const DEFAULT_STATE = {
  energy: {
    level: 'medium', // 'high' | 'medium' | 'low'
    score: 8, // 1 to 10 mood/energy check-in
    lastCheckIn: new Date().toISOString(),
    restMode: false
  },
  tasks: [
    {
      id: 'task-1',
      title: 'Setup Produktif OS di HP & Laptop',
      description: 'Tambahkan ke Layar Utama (Add to Home Screen) agar dapat digunakan sebagai PWA.',
      energy: 'low', // 'high' | 'medium' | 'low'
      priority: 'high',
      completed: true,
      category: 'System',
      dueDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-2',
      title: 'Tentukan 1 Tugas Utama Hari Ini (One Thing)',
      description: 'Hindari multitasking berlebihan. Pilih 1 prioritas terbesar yang berdampak tinggi.',
      energy: 'high',
      priority: 'high',
      completed: false,
      category: 'Focus Work',
      dueDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-3',
      title: 'Peregangan Badan & Rehidrasi',
      description: 'Istirahat 5 menit setiap 45 menit bekerja untuk mencegah kelelahan fisik.',
      energy: 'low',
      priority: 'medium',
      completed: false,
      category: 'Wellness',
      dueDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-4',
      title: 'Review Catatan & Ide Cepat Minggu Ini',
      description: 'Pindahkan ide dari Quick Capture ke folder atau tindakan nyata.',
      energy: 'medium',
      priority: 'low',
      completed: false,
      category: 'Review',
      dueDate: '',
      createdAt: new Date().toISOString()
    }
  ],
  notes: [
    {
      id: 'note-1',
      title: 'Prinsip Anti-Burnout Produktif OS',
      content: `1. **Bekerja Sesuai Tingkat Energi**: Jangan paksakan tugas High Focus saat fisik/mental lelah.\n2. **Satu Sumber Kebenaran (One Source of Truth)**: Catat semua ide di Quick Capture (Ctrl/Cmd + K) agar otak tidak terbeban menyimpan memori.\n3. **Ritme Mikro > Marathon**: Istirahat berkala menjaga produktivitas bertahan bertahun-tahun.\n4. **Review Tanpa Judgment**: Evaluasi mingguan adalah tempat belajar, bukan menghakimi diri.`,
      tags: ['Prinsip', 'Mindset'],
      pinned: true,
      updatedAt: new Date().toISOString()
    },
    {
      id: 'note-2',
      title: 'Daftar Referensi & Bookmark Penting',
      content: 'Tempat menyimpan link, kata bijak, atau referensi yang sering diakses.',
      tags: ['Reference'],
      pinned: false,
      updatedAt: new Date().toISOString()
    }
  ],
  habits: [
    {
      id: 'habit-1',
      name: 'Minum Air Mineral (2L)',
      icon: '💧',
      targetStreak: 7,
      history: { [new Date().toISOString().split('T')[0]]: true }
    },
    {
      id: 'habit-2',
      name: 'Jalan Kaki / Stretching 15 Mnt',
      icon: '🚶',
      targetStreak: 7,
      history: {}
    },
    {
      id: 'habit-3',
      name: 'Tanpa Gadget 30 Mnt Sebelum Tidur',
      icon: '🌙',
      targetStreak: 7,
      history: {}
    },
    {
      id: 'habit-4',
      name: 'Deep Work 2x 45 Mnt',
      icon: '⚡',
      targetStreak: 5,
      history: { [new Date().toISOString().split('T')[0]]: true }
    }
  ],
  reflections: [
    {
      id: 'ref-1',
      date: new Date().toISOString().split('T')[0],
      wins: 'Berhasil menginstall & menggunakan Produktif OS sebagai sistem anti-burnout.',
      challenges: 'Masih suka tergoda multitasking di jam pertama kerja.',
      adjustments: 'Akan menggunakan Focus Timer 45/15 secara konsisten.',
      moodRating: 8
    }
  ],
  settings: {
    focusDuration: 45, // mins
    breakDuration: 15, // mins
    soundscapeVolume: 0.5,
    autoRestModeThreshold: 4 // score <= 4 triggers auto rest recommendation
  }
};

class StorageEngine {
  constructor() {
    this.listeners = new Set();
    this.state = this.loadState();
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        this.saveState(DEFAULT_STATE);
        return DEFAULT_STATE;
      }
      const parsed = JSON.parse(raw);
      // Merge defaults for missing keys if schema updates
      return { ...DEFAULT_STATE, ...parsed };
    } catch (e) {
      console.error('Failed to parse localStorage, resetting to default:', e);
      return DEFAULT_STATE;
    }
  }

  saveState(newState = this.state) {
    this.state = newState;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.notifyListeners();
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notifyListeners() {
    this.listeners.forEach(fn => fn(this.state));
  }

  getState() {
    return this.state;
  }

  // --- Helpers for CRUD ---

  updateEnergy(level, score, restMode = false) {
    this.state.energy = {
      level,
      score: Number(score),
      lastCheckIn: new Date().toISOString(),
      restMode: Boolean(restMode)
    };
    this.saveState();
  }

  addTask(taskData) {
    const newTask = {
      id: 'task-' + Date.now(),
      title: taskData.title,
      description: taskData.description || '',
      energy: taskData.energy || 'medium',
      priority: taskData.priority || 'medium',
      completed: false,
      category: taskData.category || 'General',
      dueDate: taskData.dueDate || '',
      createdAt: new Date().toISOString()
    };
    this.state.tasks.unshift(newTask);
    this.saveState();
    return newTask;
  }

  toggleTask(id) {
    const task = this.state.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveState();
    }
  }

  deleteTask(id) {
    this.state.tasks = this.state.tasks.filter(t => t.id !== id);
    this.saveState();
  }

  addNote(noteData) {
    const newNote = {
      id: 'note-' + Date.now(),
      title: noteData.title || 'Catatan Baru',
      content: noteData.content || '',
      tags: noteData.tags || [],
      pinned: Boolean(noteData.pinned),
      updatedAt: new Date().toISOString()
    };
    this.state.notes.unshift(newNote);
    this.saveState();
    return newNote;
  }

  updateNote(id, noteData) {
    const index = this.state.notes.findIndex(n => n.id === id);
    if (index !== -1) {
      this.state.notes[index] = {
        ...this.state.notes[index],
        ...noteData,
        updatedAt: new Date().toISOString()
      };
      this.saveState();
    }
  }

  deleteNote(id) {
    this.state.notes = this.state.notes.filter(n => n.id !== id);
    this.saveState();
  }

  toggleHabitToday(id) {
    const today = new Date().toISOString().split('T')[0];
    const habit = this.state.habits.find(h => h.id === id);
    if (habit) {
      if (!habit.history) habit.history = {};
      habit.history[today] = !habit.history[today];
      this.saveState();
    }
  }

  addHabit(name, icon = '✨') {
    const newHabit = {
      id: 'habit-' + Date.now(),
      name,
      icon,
      targetStreak: 7,
      history: {}
    };
    this.state.habits.push(newHabit);
    this.saveState();
  }

  deleteHabit(id) {
    this.state.habits = this.state.habits.filter(h => h.id !== id);
    this.saveState();
  }

  addReflection(reflectionData) {
    const newRef = {
      id: 'ref-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...reflectionData
    };
    this.state.reflections.unshift(newRef);
    this.saveState();
  }

  // --- Export & Import ---

  exportJSON() {
    const dataStr = JSON.stringify(this.state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `produktif-os-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.tasks && parsed.notes && parsed.habits) {
        this.saveState(parsed);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }

  resetAllData() {
    this.saveState(DEFAULT_STATE);
  }
}

export const store = new StorageEngine();
