import { soundEngine } from './audio.js';
import { store } from './storage.js';

export function setupFocusTimer(container) {
  let mode = 'work'; // 'work' | 'break'
  let timeLeft = 45 * 60; // 45 minutes in seconds
  let initialTime = 45 * 60;
  let timerId = null;
  let isRunning = false;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const render = () => {
    const isAudioPlaying = soundEngine.isPlaying;
    const currentAudioType = soundEngine.currentType;

    container.innerHTML = `
      <div class="p-6 rounded-2xl border border-slate-800 bg-slate-900/90 shadow-xl space-y-6">
        <!-- Header -->
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>⏱️</span> Deep Focus & Ambient Soundscape
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Sesi fokus tanpa gangguan disertai suara alam penghening pikiran</p>
          </div>

          <div class="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
            <button id="set-preset-25" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${initialTime === 25 * 60 ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'}">25m</button>
            <button id="set-preset-45" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${initialTime === 45 * 60 ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'}">45m</button>
            <button id="set-preset-60" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${initialTime === 60 * 60 ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'}">60m</button>
          </div>
        </div>

        <!-- Timer Display -->
        <div class="text-center py-6 bg-slate-950/60 rounded-2xl border border-slate-800/80 relative overflow-hidden">
          <div class="text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">
            ${mode === 'work' ? '⚡ Sesi Deep Work' : '🍵 Sesi Istirahat'}
          </div>

          <div class="text-6xl sm:text-7xl font-bold font-mono tracking-tight text-slate-100 my-2">
            ${formatTime(timeLeft)}
          </div>

          <div class="mt-6 flex justify-center gap-3">
            <button id="btn-toggle-timer" class="px-6 py-2.5 text-sm font-semibold rounded-xl transition-all cursor-pointer shadow-lg ${isRunning ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/30' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30'} flex items-center gap-2">
              <span>${isRunning ? '⏸️ Jeda' : '▶️ Mulai Fokus'}</span>
            </button>
            <button id="btn-reset-timer" class="px-4 py-2.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all cursor-pointer">
              🔄 Reset
            </button>
          </div>
        </div>

        <!-- Ambient Audio Synthesizer Controls -->
        <div class="pt-2 border-t border-slate-800/80">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold uppercase text-slate-300 flex items-center gap-1.5">
              <span>🎧</span> Suara Penghening (Ambient Soundscape)
            </span>
            <span class="text-[11px] text-slate-500 font-mono">100% Offline Synthesizer</span>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <button data-audio="rain" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${isAudioPlaying && currentAudioType === 'rain' ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950' : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'}">
              <div class="text-xl mb-1">🌧️</div>
              <div class="text-xs font-bold">Hujan Lembut</div>
              <div class="text-[10px] text-slate-400">Soft Pink Noise</div>
            </button>

            <button data-audio="ocean" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${isAudioPlaying && currentAudioType === 'ocean' ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950' : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'}">
              <div class="text-xl mb-1">🌊</div>
              <div class="text-xs font-bold">Ombak Laut</div>
              <div class="text-[10px] text-slate-400">LFO Ocean Waves</div>
            </button>

            <button data-audio="brown" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${isAudioPlaying && currentAudioType === 'brown' ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950' : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'}">
              <div class="text-xl mb-1">☕</div>
              <div class="text-xs font-bold">Brown Noise</div>
              <div class="text-[10px] text-slate-400">Deep Relaxation</div>
            </button>
          </div>
        </div>
      </div>
    `;

    // Add listeners
    const btnToggle = container.querySelector('#btn-toggle-timer');
    const btnReset = container.querySelector('#btn-reset-timer');

    btnToggle.addEventListener('click', () => {
      if (isRunning) {
        clearInterval(timerId);
        isRunning = false;
      } else {
        isRunning = true;
        timerId = setInterval(() => {
          if (timeLeft > 0) {
            timeLeft--;
            renderTimeOnly();
          } else {
            clearInterval(timerId);
            isRunning = false;
            // Play notification sound & toggle break mode
            alert(mode === 'work' ? 'Sesi Fokus Selesai! Saatnya istirahat 15 menit.' : 'Waktu istirahat selesai! Siap kembali fokus?');
            mode = mode === 'work' ? 'break' : 'work';
            timeLeft = mode === 'work' ? initialTime : 15 * 60;
            render();
          }
        }, 1000);
      }
      render();
    });

    btnReset.addEventListener('click', () => {
      clearInterval(timerId);
      isRunning = false;
      timeLeft = initialTime;
      render();
    });

    ['25', '45', '60'].forEach(mins => {
      const btn = container.querySelector(`#set-preset-${mins}`);
      if (btn) {
        btn.addEventListener('click', () => {
          clearInterval(timerId);
          isRunning = false;
          initialTime = Number(mins) * 60;
          timeLeft = initialTime;
          render();
        });
      }
    });

    container.querySelectorAll('.btn-sound-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = e.currentTarget.getAttribute('data-audio');
        soundEngine.toggle(type);
        render();
      });
    });
  };

  const renderTimeOnly = () => {
    const timerElem = container.querySelector('.font-mono');
    if (timerElem) {
      timerElem.textContent = formatTime(timeLeft);
    }
  };

  render();
}
