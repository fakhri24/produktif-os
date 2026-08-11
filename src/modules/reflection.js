import { store } from './storage.js';

export function setupReflectionModule(container) {
  const render = () => {
    const state = store.getState();
    const reflections = state.reflections || [];

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Weekly Review Header -->
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>🪞</span> Evaluasi & Refleksi Anti-Burnout
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Tinjauan berkala tanpa judgment untuk merayakan pencapaian & menyesuaikan kapasitas</p>
          </div>

          <button id="btn-add-ref" class="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-900/30">
            <span>+</span> Catat Refleksi Baru
          </button>
        </div>

        <!-- Reflection Entries -->
        <div class="space-y-3">
          ${reflections.length === 0 ? `
            <div class="p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">🌿</div>
              <p class="text-sm font-medium text-slate-300">Belum ada catatan refleksi mingguan</p>
              <p class="text-xs text-slate-400 mt-1">Lakukan evaluasi singkat di akhir minggu untuk mengukur ritme produktivitas Anda.</p>
            </div>
          ` : reflections.map(ref => `
            <div class="p-5 rounded-2xl border border-slate-800 bg-slate-900/90 space-y-3">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                  📅 ${ref.date}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  Mood Rating: ${ref.moodRating || 8}/10
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                  <div class="font-bold text-emerald-400 mb-1 flex items-center gap-1">🏆 Pencapaian (Wins)</div>
                  <p class="text-slate-300 leading-relaxed">${escapeHtml(ref.wins)}</p>
                </div>

                <div class="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20">
                  <div class="font-bold text-amber-400 mb-1 flex items-center gap-1">🧱 Tantangan / Hambatan</div>
                  <p class="text-slate-300 leading-relaxed">${escapeHtml(ref.challenges)}</p>
                </div>

                <div class="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/20">
                  <div class="font-bold text-indigo-400 mb-1 flex items-center gap-1">🔧 Penyesuaian Strategi</div>
                  <p class="text-slate-300 leading-relaxed">${escapeHtml(ref.adjustments)}</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Data Backup & Settings Section -->
        <div class="pt-6 border-t border-slate-800 space-y-3">
          <h3 class="text-sm font-bold text-slate-200 flex items-center gap-2">
            <span>💾</span> Manajemen Data & Cadangan (One Source of Truth)
          </h3>

          <div class="p-4 rounded-xl border border-slate-800 bg-slate-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 class="text-xs font-semibold text-slate-200">Ekspor / Impor Data Lengkap (JSON)</h4>
              <p class="text-[11px] text-slate-400 mt-0.5">Cadangkan semua tugas, catatan, kebiasaan, dan refleksi untuk dipindahkan ke perangkat lain.</p>
            </div>

            <div class="flex items-center gap-2 w-full sm:w-auto">
              <button id="btn-export-json" class="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-all cursor-pointer flex items-center gap-1">
                📥 Ekspor Data (JSON)
              </button>
              <label class="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-all cursor-pointer flex items-center gap-1">
                📤 Impor Data
                <input type="file" id="input-import-json" accept=".json" class="hidden">
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Reflection Modal -->
      <dialog id="modal-add-ref" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-lg w-full shadow-2xl backdrop:backdrop-blur-sm">
        <form method="dialog" id="form-add-ref">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>🪞</span> Catat Refleksi Mingguan
            </h3>
            <button type="button" id="close-ref-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Pencapaian Terbaik (Wins)</label>
              <textarea id="input-ref-wins" required rows="2" placeholder="Apa saja kemajuan kecil atau besar minggu ini?" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Tantangan & Pemicu Stress (Challenges)</label>
              <textarea id="input-ref-challenges" required rows="2" placeholder="Apa yang membuat Anda lelah atau menghambat?" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Penyesuaian untuk Minggu Depan (Adjustments)</label>
              <textarea id="input-ref-adjustments" required rows="2" placeholder="Langkah konkrit apa yang akan Anda ubah agar tidak lelah?" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Kepuasan Mood Keseluruhan (1-10)</label>
              <input type="number" id="input-ref-mood" min="1" max="10" value="8" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
            </div>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button type="button" id="btn-cancel-ref" class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-indigo-900/30">Simpan Refleksi</button>
          </div>
        </form>
      </dialog>
    `;

    // Event Listeners
    const modal = container.querySelector('#modal-add-ref');
    const btnAdd = container.querySelector('#btn-add-ref');
    const btnClose = container.querySelector('#close-ref-modal');
    const btnCancel = container.querySelector('#btn-cancel-ref');
    const form = container.querySelector('#form-add-ref');
    const btnExport = container.querySelector('#btn-export-json');
    const inputImport = container.querySelector('#input-import-json');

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
      const wins = form.querySelector('#input-ref-wins').value.trim();
      const challenges = form.querySelector('#input-ref-challenges').value.trim();
      const adjustments = form.querySelector('#input-ref-adjustments').value.trim();
      const moodRating = Number(form.querySelector('#input-ref-mood').value);

      if (wins && challenges) {
        store.addReflection({ wins, challenges, adjustments, moodRating });
        closeModal();
      }
    });

    btnExport.addEventListener('click', () => {
      store.exportJSON();
    });

    inputImport.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const success = store.importJSON(event.target.result);
          if (success) {
            alert('Data berhasil diimpor!');
            render();
          } else {
            alert('Gagal mengimpor file: Format file JSON tidak valid.');
          }
        };
        reader.readAsText(file);
      }
    });
  };

  render();
  store.subscribe(render);
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
