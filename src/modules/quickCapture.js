import { store } from './storage.js';

export function setupQuickCapture(container) {
  container.innerHTML = `
    <!-- Floating Action Button (FAB) for Mobile/Tablet/Desktop -->
    <button id="fab-quick-capture" class="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-900/60 flex items-center justify-center text-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer border border-indigo-400/30" title="Quick Capture (Ctrl + K)">
      ⚡
    </button>

    <!-- Quick Capture Dialog Modal -->
    <dialog id="modal-quick-capture" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-md w-full shadow-2xl backdrop:backdrop-blur-md">
      <form method="dialog" id="form-quick-capture">
        <div class="flex justify-between items-center mb-3">
          <div class="flex items-center gap-2">
            <span class="text-xl">⚡</span>
            <div>
              <h3 class="text-base font-bold text-slate-100">2-Second Quick Capture</h3>
              <p class="text-[11px] text-slate-400">Catat ide, ingatan, atau tugas seketika</p>
            </div>
          </div>
          <button type="button" id="close-qc-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
        </div>

        <div class="space-y-3">
          <div>
            <textarea id="input-qc-text" required rows="3" placeholder="Tulis tugas atau ide di sini... (mis. Beli vitamin C, Ide draf tulisan)" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500 resize-none font-sans"></textarea>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-[11px] font-semibold text-slate-400 mb-1">Simpan Sebagai:</label>
              <select id="select-qc-type" class="w-full px-2.5 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
                <option value="task">🎯 Fokus Tugas</option>
                <option value="note">💡 Catatan Ide</option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-semibold text-slate-400 mb-1">Energi / Tag:</label>
              <select id="select-qc-energy" class="w-full px-2.5 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
                <option value="medium">⛅ Medium Energy</option>
                <option value="high">⚡ High Focus</option>
                <option value="low">🍵 Low Energy / Cozy</option>
              </select>
            </div>
          </div>
        </div>

        <div class="mt-5 flex items-center justify-between">
          <span class="text-[10px] text-slate-500 hidden sm:inline">Pintasan: <kbd class="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 font-mono">Cmd / Ctrl + K</kbd></span>
          <div class="flex gap-2 ml-auto">
            <button type="button" id="btn-cancel-qc" class="px-3.5 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-indigo-900/30">Simpan Seketika</button>
          </div>
        </div>
      </form>
    </dialog>
  `;

  const modal = container.querySelector('#modal-quick-capture');
  const fab = container.querySelector('#fab-quick-capture');
  const btnClose = container.querySelector('#close-qc-modal');
  const btnCancel = container.querySelector('#btn-cancel-qc');
  const form = container.querySelector('#form-quick-capture');
  const inputText = container.querySelector('#input-qc-text');

  const openModal = () => {
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', 'true');
    setTimeout(() => inputText.focus(), 50);
  };

  const closeModal = () => {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
    form.reset();
  };

  fab.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  btnCancel.addEventListener('click', closeModal);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (modal.hasAttribute('open') || modal.open) {
        closeModal();
      } else {
        openModal();
      }
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = inputText.value.trim();
    const type = form.querySelector('#select-qc-type').value;
    const energy = form.querySelector('#select-qc-energy').value;

    if (text) {
      if (type === 'task') {
        store.addTask({
          title: text,
          energy,
          category: 'Quick Capture',
          priority: 'medium'
        });
      } else {
        store.addNote({
          title: text.length > 35 ? text.substring(0, 35) + '...' : text,
          content: text,
          tags: ['QuickCapture'],
          pinned: false
        });
      }
      closeModal();
    }
  });
}
