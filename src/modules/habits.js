import { store } from './storage.js';

export function setupHabitTracker(container) {
  const todayKey = new Date().toISOString().split('T')[0];

  const render = () => {
    const state = store.getState();
    const habits = state.habits;

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Control Header -->
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>🌱</span> Micro-Habit Rhythm
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Kebiasaan mikro harian untuk menjaga stabilitas & kesehatan mental</p>
          </div>

          <button id="btn-add-habit" class="px-3 py-1.5 text-xs font-semibold bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 rounded-lg transition-all flex items-center gap-1 cursor-pointer">
            <span>+</span> Kebiasaan Baru
          </button>
        </div>

        <!-- Habits Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${habits.map(habit => {
            const isCompletedToday = Boolean(habit.history && habit.history[todayKey]);
            const streakCount = calculateStreak(habit.history || {});

            return `
              <div class="p-4 rounded-xl border bg-slate-900/90 transition-all flex items-center justify-between gap-3 ${isCompletedToday ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800'}">
                <div class="flex items-center gap-3">
                  <button data-habit-id="${habit.id}" class="btn-toggle-habit w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer ${isCompletedToday ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/40 scale-105' : 'bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700'}">
                    ${isCompletedToday ? '✓' : habit.icon || '✨'}
                  </button>
                  <div>
                    <h3 class="text-xs font-bold ${isCompletedToday ? 'text-emerald-300' : 'text-slate-200'}">
                      ${escapeHtml(habit.name)}
                    </h3>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-[11px] text-amber-400 font-semibold flex items-center gap-0.5">
                        🔥 ${streakCount} hari streak
                      </span>
                    </div>
                  </div>
                </div>

                <button data-delete-habit-id="${habit.id}" class="btn-delete-habit text-slate-600 hover:text-rose-400 text-xs p-1 cursor-pointer" title="Hapus Kebiasaan">
                  🗑️
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Add Habit Modal -->
      <dialog id="modal-add-habit" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-md w-full shadow-2xl backdrop:backdrop-blur-sm">
        <form method="dialog" id="form-add-habit">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>🌱</span> Tambah Kebiasaan Mikro
            </h3>
            <button type="button" id="close-habit-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Nama Kebiasaan *</label>
              <input type="text" id="input-habit-name" required placeholder="mis. Minum Air 2L, Jalan Kaki 15 mnt..." class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Emoji / Ikon</label>
              <select id="select-habit-icon" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
                <option value="💧">💧 Minum Air</option>
                <option value="🚶">🚶 Olahraga / Jalan</option>
                <option value="🌙">🌙 Sleep Hygiene</option>
                <option value="⚡">⚡ Deep Work</option>
                <option value="🧘">🧘 Meditasi / Rehat</option>
                <option value="📖">📖 Membaca Buku</option>
                <option value="🥗">🥗 Nutrisi Sehat</option>
              </select>
            </div>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button type="button" id="btn-cancel-habit" class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-indigo-900/30">Simpan</button>
          </div>
        </form>
      </dialog>
    `;

    // Event listeners
    const modal = container.querySelector('#modal-add-habit');
    const btnAdd = container.querySelector('#btn-add-habit');
    const btnClose = container.querySelector('#close-habit-modal');
    const btnCancel = container.querySelector('#btn-cancel-habit');
    const form = container.querySelector('#form-add-habit');

    btnAdd.addEventListener('click', () => {
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', 'true');
    });

    const closeModal = () => {
      if (typeof modal.close === 'function') modal.close();
      else modal.removeAttribute('open');
      form.reset();
    };

    btnClose.addEventListener('click', closeModal);
    btnCancel.addEventListener('click', closeModal);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#input-habit-name').value.trim();
      const icon = form.querySelector('#select-habit-icon').value;
      if (name) {
        store.addHabit(name, icon);
        closeModal();
      }
    });

    container.querySelectorAll('.btn-toggle-habit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-habit-id');
        store.toggleHabitToday(id);
      });
    });

    container.querySelectorAll('.btn-delete-habit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-delete-habit-id');
        if (confirm('Hapus kebiasaan ini?')) {
          store.deleteHabit(id);
        }
      });
    });
  };

  render();
  store.subscribe(render);
}

function calculateStreak(history) {
  let streak = 0;
  let d = new Date();

  while (true) {
    const key = d.toISOString().split('T')[0];
    if (history[key]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      // Check if missing today, check yesterday before breaking
      if (streak === 0 && key === new Date().toISOString().split('T')[0]) {
        d.setDate(d.getDate() - 1);
        const yestKey = d.toISOString().split('T')[0];
        if (history[yestKey]) {
          // Keep loop going from yesterday
          continue;
        }
      }
      break;
    }
  }
  return streak;
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
