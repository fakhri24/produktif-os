import './style.css';
import { setupEnergyTracker } from './modules/energyTracker.js';
import { setupTasksManager } from './modules/tasks.js';
import { setupNotesManager } from './modules/notes.js';
import { setupHabitTracker } from './modules/habits.js';
import { setupFocusTimer } from './modules/focus.js';
import { setupReflectionModule } from './modules/reflection.js';
import { setupQuickCapture } from './modules/quickCapture.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Date
  const dateElem = document.querySelector('#date-display');
  if (dateElem) {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    dateElem.textContent = now.toLocaleDateString('id-ID', options);
  }

  // 2. Initialize Modules
  setupEnergyTracker(document.querySelector('#section-energy-tracker'));
  setupTasksManager(document.querySelector('#view-tasks'));
  setupNotesManager(document.querySelector('#view-notes'));
  setupHabitTracker(document.querySelector('#view-habits'));
  setupFocusTimer(document.querySelector('#view-focus'));
  setupReflectionModule(document.querySelector('#view-reflection'));
  setupQuickCapture(document.querySelector('#container-quick-capture'));

  // 3. Tab Switching Logic
  const desktopTabs = document.querySelectorAll('.tab-btn');
  const mobileTabs = document.querySelectorAll('.mobile-tab-btn');
  const views = {
    tasks: document.querySelector('#view-tasks'),
    notes: document.querySelector('#view-notes'),
    habits: document.querySelector('#view-habits'),
    focus: document.querySelector('#view-focus'),
    reflection: document.querySelector('#view-reflection')
  };

  const switchTab = (targetTab) => {
    Object.keys(views).forEach(key => {
      if (views[key]) {
        if (key === targetTab) {
          views[key].classList.remove('hidden');
          views[key].classList.add('block');
        } else {
          views[key].classList.add('hidden');
          views[key].classList.remove('block');
        }
      }
    });

    // Update Desktop tab buttons
    desktopTabs.forEach(btn => {
      if (btn.getAttribute('data-tab') === targetTab) {
        btn.className = 'tab-btn flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer bg-indigo-600 text-white shadow-md';
      } else {
        btn.className = 'tab-btn flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 hover:bg-slate-800/60';
      }
    });

    // Update Mobile tab buttons
    mobileTabs.forEach(btn => {
      if (btn.getAttribute('data-tab') === targetTab) {
        btn.className = 'mobile-tab-btn flex flex-col items-center gap-1 text-[10px] font-semibold text-indigo-400';
      } else {
        btn.className = 'mobile-tab-btn flex flex-col items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-slate-200';
      }
    });
  };

  desktopTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchTab(tab);
    });
  });

  mobileTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchTab(tab);
    });
  });

  // 4. PWA Installation & Service Worker Registration
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then((reg) => {
        console.log('Produktif OS ServiceWorker ready:', reg.scope);
      }).catch((err) => {
        console.error('ServiceWorker error:', err);
      });
    });
  }

  // PWA Install Prompt handling
  let deferredPrompt;
  const pwaInstallBtn = document.querySelector('#btn-pwa-install');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (pwaInstallBtn) {
      pwaInstallBtn.classList.remove('hidden');
    }
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to install prompt: ${outcome}`);
        deferredPrompt = null;
        pwaInstallBtn.classList.add('hidden');
      }
    });
  }
});
