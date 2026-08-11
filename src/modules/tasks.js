import { store } from './storage.js';

export function setupTasksManager(container) {
  let activeEnergyFilter = 'all'; // 'all' | 'high' | 'medium' | 'low'
  let activeCategoryFilter = 'all';
  let searchQuery = '';

  const render = () => {
    const state = store.getState();
    const tasks = state.tasks;
    const currentEnergy = state.energy.level;
    const isRestMode = state.energy.restMode;

    // Filter logic
    let filteredTasks = tasks.filter(task => {
      // Energy filter
      if (activeEnergyFilter !== 'all' && task.energy !== activeEnergyFilter) return false;
      // Rest mode auto-hides High Focus tasks unless explicitly filtered
      if (isRestMode && activeEnergyFilter === 'all' && task.energy === 'high' && !task.completed) return false;
      // Category filter
      if (activeCategoryFilter !== 'all' && task.category !== activeCategoryFilter) return false;
      // Search
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = task.title.toLowerCase().includes(q);
        const matchesDesc = task.description.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc) return false;
      }
      return true;
    });

    // Categories list
    const categories = Array.from(new Set(tasks.map(t => t.category).filter(Boolean)));

    const energyBadges = {
      high: { label: '⚡ High Focus', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
      medium: { label: '⛅ Medium', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
      low: { label: '🍵 Cozy / Low', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' }
    };

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Control Header & Filters -->
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>🎯</span> Focus Task Manager
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Daftar tugas terstruktur berdasarkan kapasitas & energi Anda</p>
          </div>

          <div class="flex items-center gap-2 w-full sm:w-auto">
            <input type="text" id="task-search-input" value="${searchQuery}" placeholder="Cari tugas..." class="w-full sm:w-48 px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500">
            <button id="btn-add-task" class="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md shadow-indigo-900/30">
              <span>+</span> Tugas Baru
            </button>
          </div>
        </div>

        <!-- Energy Level Quick Filters -->
        <div class="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60">
          <span class="text-[11px] font-semibold uppercase text-slate-400 mr-1">Filter Energi:</span>
          <button data-filter="all" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeEnergyFilter === 'all' ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
            Semua (${tasks.length})
          </button>
          <button data-filter="high" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeEnergyFilter === 'high' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
            ⚡ High Focus
          </button>
          <button data-filter="medium" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeEnergyFilter === 'medium' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
            ⛅ Medium
          </button>
          <button data-filter="low" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeEnergyFilter === 'low' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
            🍵 Low / Cozy
          </button>
        </div>

        ${isRestMode && activeEnergyFilter === 'all' ? `
          <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
            <span>🛑</span>
            <span><strong>Mode Istirahat Aktif:</strong> Tugas High Focus otomatis disembunyikan untuk menjaga pemulihan energi Anda.</span>
          </div>
        ` : ''}

        <!-- Task List Container -->
        <div class="space-y-2">
          ${filteredTasks.length === 0 ? `
            <div class="p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">🍃</div>
              <p class="text-sm font-medium text-slate-300">Tidak ada tugas pada kategori ini</p>
              <p class="text-xs text-slate-400 mt-1">Nikmati momen ini atau tambahkan tugas baru yang ringan.</p>
            </div>
          ` : filteredTasks.map(task => {
            const energyBadge = energyBadges[task.energy] || energyBadges.medium;
            return `
              <div class="task-card p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${task.completed ? 'bg-slate-900/40 border-slate-800/60 opacity-60' : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-sm'}">
                <div class="flex items-start gap-3 flex-1 min-w-0">
                  <input type="checkbox" data-task-id="${task.id}" ${task.completed ? 'checked' : ''} class="task-checkbox mt-1 w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
                  <div class="flex-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-sm font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-100'}">
                        ${escapeHtml(task.title)}
                      </span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-semibold border ${energyBadge.color}">
                        ${energyBadge.label}
                      </span>
                      ${task.category ? `
                        <span class="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700/50">
                          ${escapeHtml(task.category)}
                        </span>
                      ` : ''}
                    </div>
                    ${task.description ? `
                      <p class="text-xs text-slate-400 mt-1 line-clamp-2">${escapeHtml(task.description)}</p>
                    ` : ''}
                  </div>
                </div>

                <div class="flex items-center gap-1 shrink-0">
                  <button data-delete-id="${task.id}" class="btn-delete-task p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer text-xs" title="Hapus Tugas">
                    🗑️
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Add Task Modal -->
      <dialog id="modal-add-task" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-md w-full shadow-2xl backdrop:backdrop-blur-sm">
        <form method="dialog" id="form-add-task">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>✍️</span> Tambah Tugas Baru
            </h3>
            <button type="button" id="close-task-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Judul Tugas *</label>
              <input type="text" id="input-task-title" required placeholder="mis. Tulis draf proposal proyek..." class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Kebutuhan Energi (Energy Level)</label>
              <select id="select-task-energy" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
                <option value="high">⚡ High Focus (Kerja Keras & Kreatif)</option>
                <option value="medium" selected>⛅ Medium Energy (Rutin / Standar)</option>
                <option value="low">🍵 Low Energy / Cozy (Tugas Ringan saat lelah)</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1">Kategori / Projek</label>
                <input type="text" id="input-task-category" placeholder="mis. Work, Personal, Life" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-1">Prioritas</label>
                <select id="select-task-priority" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
                  <option value="high">🔥 Tinggi</option>
                  <option value="medium" selected>⚖️ Sedang</option>
                  <option value="low">🌱 Santai</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Catatan Tambahan (Opsional)</label>
              <textarea id="input-task-desc" rows="2" placeholder="Detail atau poin penting..." class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"></textarea>
            </div>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button type="button" id="btn-cancel-task" class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-indigo-900/30">Simpan Tugas</button>
          </div>
        </form>
      </dialog>
    `;

    // Event listeners
    const modal = container.querySelector('#modal-add-task');
    const btnAdd = container.querySelector('#btn-add-task');
    const btnClose = container.querySelector('#close-task-modal');
    const btnCancel = container.querySelector('#btn-cancel-task');
    const form = container.querySelector('#form-add-task');
    const searchInput = container.querySelector('#task-search-input');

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
      const title = form.querySelector('#input-task-title').value.trim();
      const energy = form.querySelector('#select-task-energy').value;
      const category = form.querySelector('#input-task-category').value.trim() || 'General';
      const priority = form.querySelector('#select-task-priority').value;
      const description = form.querySelector('#input-task-desc').value.trim();

      if (title) {
        store.addTask({ title, energy, category, priority, description });
        closeModal();
      }
    });

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });

    container.querySelectorAll('.btn-energy-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeEnergyFilter = e.currentTarget.getAttribute('data-filter');
        render();
      });
    });

    container.querySelectorAll('.task-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-task-id');
        store.toggleTask(id);
      });
    });

    container.querySelectorAll('.btn-delete-task').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-delete-id');
        if (confirm('Hapus tugas ini?')) {
          store.deleteTask(id);
        }
      });
    });
  };

  render();
  store.subscribe(render);
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
