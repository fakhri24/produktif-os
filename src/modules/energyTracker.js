import { store } from './storage.js';

export function setupEnergyTracker(container) {
  const render = () => {
    const state = store.getState();
    const energy = state.energy;

    const levelBadges = {
      high: { label: 'High Focus ⚡', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
      medium: { label: 'Medium Energy ⛅', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
      low: { label: 'Cozy / Low Energy 🍵', color: 'bg-rose-500/20 text-rose-400 border-rose-500/30' }
    };

    const currentBadge = levelBadges[energy.level] || levelBadges.medium;

    container.innerHTML = `
      <div class="energy-status-card p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-slate-800 border border-slate-700">
            ${energy.level === 'high' ? '⚡' : energy.level === 'medium' ? '⛅' : '🍵'}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Energi Saat Ini:</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-medium border ${currentBadge.color}">
                ${currentBadge.label}
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-1">
              Skor Mood & Fisik: <span class="font-bold text-slate-200">${energy.score}/10</span>
              ${energy.restMode ? ' • <span class="text-rose-400 font-semibold">🛑 Mode Istirahat Aktif</span>' : ''}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button id="btn-checkin-energy" class="px-3.5 py-2 text-xs font-medium rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 transition-all flex items-center gap-1.5 cursor-pointer">
            <span>📊</span> Check-In Mood & Energi
          </button>
        </div>
      </div>

      <!-- Burnout Check-in Modal -->
      <dialog id="modal-energy-checkin" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-md w-full shadow-2xl backdrop:backdrop-blur-sm">
        <form method="dialog" id="form-energy-checkin">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>🔋</span> Evaluasi Kapasitas Diri
            </h3>
            <button type="button" id="close-energy-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
          </div>

          <p class="text-xs text-slate-400 mb-5">
            Mengecek energi harian membantu mencegah burnout. Pilih kondisi yang paling menggambarkan fisik & pikiran Anda saat ini:
          </p>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Tingkat Energi Bekerja:</label>
              <div class="grid grid-cols-3 gap-2">
                <label class="energy-option p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 cursor-pointer text-center block transition-all">
                  <input type="radio" name="energyLevel" value="high" ${energy.level === 'high' ? 'checked' : ''} class="sr-only">
                  <div class="text-xl mb-1">⚡</div>
                  <div class="text-xs font-bold text-emerald-400">High Focus</div>
                  <div class="text-[10px] text-slate-400 mt-1">Siap tugas berat</div>
                </label>

                <label class="energy-option p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 cursor-pointer text-center block transition-all">
                  <input type="radio" name="energyLevel" value="medium" ${energy.level === 'medium' ? 'checked' : ''} class="sr-only">
                  <div class="text-xl mb-1">⛅</div>
                  <div class="text-xs font-bold text-amber-400">Medium</div>
                  <div class="text-[10px] text-slate-400 mt-1">Tugas standar</div>
                </label>

                <label class="energy-option p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 cursor-pointer text-center block transition-all">
                  <input type="radio" name="energyLevel" value="low" ${energy.level === 'low' ? 'checked' : ''} class="sr-only">
                  <div class="text-xl mb-1">🍵</div>
                  <div class="text-xs font-bold text-rose-400">Cozy / Low</div>
                  <div class="text-[10px] text-slate-400 mt-1">Santai & rungan</div>
                </label>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-xs font-semibold text-slate-300">Skor Kebugaran / Mood (1-10):</label>
                <span id="score-val-disp" class="text-xs font-bold text-indigo-400">${energy.score}</span>
              </div>
              <input type="range" id="input-mood-score" min="1" max="10" value="${energy.score}" class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500">
              <div class="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>1 (Sangat Lelah)</span>
                <span>5 (Cukup)</span>
                <span>10 (Sangat Prima)</span>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="check-rest-mode" ${energy.restMode ? 'checked' : ''} class="rounded border-slate-700 text-rose-500 focus:ring-rose-500">
                <span class="text-xs font-medium text-slate-200">Aktifkan Rest Mode (Istirahat Dini)</span>
              </label>
              <p class="text-[11px] text-slate-400 mt-1 pl-6">
                Menyembunyikan tugas berfokus tinggi untuk memberi ruang memulihkan energi tanpa rasa bersalah.
              </p>
            </div>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button type="button" id="btn-cancel-energy" class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-emerald-900/30">Simpan Status</button>
          </div>
        </form>
      </dialog>
    `;

    // Add Event Listeners
    const modal = container.querySelector('#modal-energy-checkin');
    const btnCheckin = container.querySelector('#btn-checkin-energy');
    const btnClose = container.querySelector('#close-energy-modal');
    const btnCancel = container.querySelector('#btn-cancel-energy');
    const form = container.querySelector('#form-energy-checkin');
    const inputScore = container.querySelector('#input-mood-score');
    const scoreValDisp = container.querySelector('#score-val-disp');

    btnCheckin.addEventListener('click', () => {
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', 'true');
      }
    });

    const closeModal = () => {
      if (typeof modal.close === 'function') {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
    };

    btnClose.addEventListener('click', closeModal);
    btnCancel.addEventListener('click', closeModal);

    inputScore.addEventListener('input', (e) => {
      scoreValDisp.textContent = e.target.value;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedEnergy = form.querySelector('input[name="energyLevel"]:checked')?.value || 'medium';
      const score = Number(inputScore.value);
      const restMode = form.querySelector('#check-rest-mode').checked;

      store.updateEnergy(selectedEnergy, score, restMode);
      closeModal();
    });
  };

  render();
  store.subscribe(render);
}
