(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`produktif_os_state_v1`,t={energy:{level:`medium`,score:8,lastCheckIn:new Date().toISOString(),restMode:!1},tasks:[{id:`task-1`,title:`Setup Produktif OS di HP & Laptop`,description:`Tambahkan ke Layar Utama (Add to Home Screen) agar dapat digunakan sebagai PWA.`,energy:`low`,priority:`high`,completed:!0,category:`System`,dueDate:new Date().toISOString().split(`T`)[0],createdAt:new Date().toISOString()},{id:`task-2`,title:`Tentukan 1 Tugas Utama Hari Ini (One Thing)`,description:`Hindari multitasking berlebihan. Pilih 1 prioritas terbesar yang berdampak tinggi.`,energy:`high`,priority:`high`,completed:!1,category:`Focus Work`,dueDate:new Date().toISOString().split(`T`)[0],createdAt:new Date().toISOString()},{id:`task-3`,title:`Peregangan Badan & Rehidrasi`,description:`Istirahat 5 menit setiap 45 menit bekerja untuk mencegah kelelahan fisik.`,energy:`low`,priority:`medium`,completed:!1,category:`Wellness`,dueDate:new Date().toISOString().split(`T`)[0],createdAt:new Date().toISOString()},{id:`task-4`,title:`Review Catatan & Ide Cepat Minggu Ini`,description:`Pindahkan ide dari Quick Capture ke folder atau tindakan nyata.`,energy:`medium`,priority:`low`,completed:!1,category:`Review`,dueDate:``,createdAt:new Date().toISOString()}],notes:[{id:`note-1`,title:`Prinsip Anti-Burnout Produktif OS`,content:`1. **Bekerja Sesuai Tingkat Energi**: Jangan paksakan tugas High Focus saat fisik/mental lelah.
2. **Satu Sumber Kebenaran (One Source of Truth)**: Catat semua ide di Quick Capture (Ctrl/Cmd + K) agar otak tidak terbeban menyimpan memori.
3. **Ritme Mikro > Marathon**: Istirahat berkala menjaga produktivitas bertahan bertahun-tahun.
4. **Review Tanpa Judgment**: Evaluasi mingguan adalah tempat belajar, bukan menghakimi diri.`,tags:[`Prinsip`,`Mindset`],pinned:!0,updatedAt:new Date().toISOString()},{id:`note-2`,title:`Daftar Referensi & Bookmark Penting`,content:`Tempat menyimpan link, kata bijak, atau referensi yang sering diakses.`,tags:[`Reference`],pinned:!1,updatedAt:new Date().toISOString()}],habits:[{id:`habit-1`,name:`Minum Air Mineral (2L)`,icon:`💧`,targetStreak:7,history:{[new Date().toISOString().split(`T`)[0]]:!0}},{id:`habit-2`,name:`Jalan Kaki / Stretching 15 Mnt`,icon:`🚶`,targetStreak:7,history:{}},{id:`habit-3`,name:`Tanpa Gadget 30 Mnt Sebelum Tidur`,icon:`🌙`,targetStreak:7,history:{}},{id:`habit-4`,name:`Deep Work 2x 45 Mnt`,icon:`⚡`,targetStreak:5,history:{[new Date().toISOString().split(`T`)[0]]:!0}}],reflections:[{id:`ref-1`,date:new Date().toISOString().split(`T`)[0],wins:`Berhasil menginstall & menggunakan Produktif OS sebagai sistem anti-burnout.`,challenges:`Masih suka tergoda multitasking di jam pertama kerja.`,adjustments:`Akan menggunakan Focus Timer 45/15 secara konsisten.`,moodRating:8}],settings:{focusDuration:45,breakDuration:15,soundscapeVolume:.5,autoRestModeThreshold:4}},n=new class{constructor(){this.listeners=new Set,this.state=this.loadState()}loadState(){try{let n=localStorage.getItem(e);if(!n)return this.saveState(t),t;let r=JSON.parse(n);return{...t,...r}}catch(e){return console.error(`Failed to parse localStorage, resetting to default:`,e),t}}saveState(t=this.state){this.state=t;try{localStorage.setItem(e,JSON.stringify(this.state)),this.notifyListeners()}catch(e){console.error(`Failed to save to localStorage:`,e)}}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notifyListeners(){this.listeners.forEach(e=>e(this.state))}getState(){return this.state}updateEnergy(e,t,n=!1){this.state.energy={level:e,score:Number(t),lastCheckIn:new Date().toISOString(),restMode:!!n},this.saveState()}addTask(e){let t={id:`task-`+Date.now(),title:e.title,description:e.description||``,energy:e.energy||`medium`,priority:e.priority||`medium`,completed:!1,category:e.category||`General`,dueDate:e.dueDate||``,createdAt:new Date().toISOString()};return this.state.tasks.unshift(t),this.saveState(),t}toggleTask(e){let t=this.state.tasks.find(t=>t.id===e);t&&(t.completed=!t.completed,this.saveState())}deleteTask(e){this.state.tasks=this.state.tasks.filter(t=>t.id!==e),this.saveState()}addNote(e){let t={id:`note-`+Date.now(),title:e.title||`Catatan Baru`,content:e.content||``,tags:e.tags||[],pinned:!!e.pinned,updatedAt:new Date().toISOString()};return this.state.notes.unshift(t),this.saveState(),t}updateNote(e,t){let n=this.state.notes.findIndex(t=>t.id===e);n!==-1&&(this.state.notes[n]={...this.state.notes[n],...t,updatedAt:new Date().toISOString()},this.saveState())}deleteNote(e){this.state.notes=this.state.notes.filter(t=>t.id!==e),this.saveState()}toggleHabitToday(e){let t=new Date().toISOString().split(`T`)[0],n=this.state.habits.find(t=>t.id===e);n&&(n.history||={},n.history[t]=!n.history[t],this.saveState())}addHabit(e,t=`✨`){let n={id:`habit-`+Date.now(),name:e,icon:t,targetStreak:7,history:{}};this.state.habits.push(n),this.saveState()}deleteHabit(e){this.state.habits=this.state.habits.filter(t=>t.id!==e),this.saveState()}addReflection(e){let t={id:`ref-`+Date.now(),date:new Date().toISOString().split(`T`)[0],...e};this.state.reflections.unshift(t),this.saveState()}exportJSON(){let e=JSON.stringify(this.state,null,2),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`produktif-os-backup-${new Date().toISOString().split(`T`)[0]}.json`,r.click(),URL.revokeObjectURL(n)}importJSON(e){try{let t=JSON.parse(e);return t.tasks&&t.notes&&t.habits?(this.saveState(t),!0):!1}catch(e){return console.error(`Import failed:`,e),!1}}resetAllData(){this.saveState(t)}};function r(e){let t=()=>{let t=n.getState().energy,r={high:{label:`High Focus ⚡`,color:`bg-emerald-500/20 text-emerald-400 border-emerald-500/30`},medium:{label:`Medium Energy ⛅`,color:`bg-amber-500/20 text-amber-400 border-amber-500/30`},low:{label:`Cozy / Low Energy 🍵`,color:`bg-rose-500/20 text-rose-400 border-rose-500/30`}},i=r[t.level]||r.medium;e.innerHTML=`
      <div class="energy-status-card p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center text-xl bg-slate-800 border border-slate-700">
            ${t.level===`high`?`⚡`:t.level===`medium`?`⛅`:`🍵`}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">Energi Saat Ini:</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-medium border ${i.color}">
                ${i.label}
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-1">
              Skor Mood & Fisik: <span class="font-bold text-slate-200">${t.score}/10</span>
              ${t.restMode?` • <span class="text-rose-400 font-semibold">🛑 Mode Istirahat Aktif</span>`:``}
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
                  <input type="radio" name="energyLevel" value="high" ${t.level===`high`?`checked`:``} class="sr-only">
                  <div class="text-xl mb-1">⚡</div>
                  <div class="text-xs font-bold text-emerald-400">High Focus</div>
                  <div class="text-[10px] text-slate-400 mt-1">Siap tugas berat</div>
                </label>

                <label class="energy-option p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 cursor-pointer text-center block transition-all">
                  <input type="radio" name="energyLevel" value="medium" ${t.level===`medium`?`checked`:``} class="sr-only">
                  <div class="text-xl mb-1">⛅</div>
                  <div class="text-xs font-bold text-amber-400">Medium</div>
                  <div class="text-[10px] text-slate-400 mt-1">Tugas standar</div>
                </label>

                <label class="energy-option p-3 rounded-xl border border-slate-800 bg-slate-800/40 hover:bg-slate-800 cursor-pointer text-center block transition-all">
                  <input type="radio" name="energyLevel" value="low" ${t.level===`low`?`checked`:``} class="sr-only">
                  <div class="text-xl mb-1">🍵</div>
                  <div class="text-xs font-bold text-rose-400">Cozy / Low</div>
                  <div class="text-[10px] text-slate-400 mt-1">Santai & rungan</div>
                </label>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="text-xs font-semibold text-slate-300">Skor Kebugaran / Mood (1-10):</label>
                <span id="score-val-disp" class="text-xs font-bold text-indigo-400">${t.score}</span>
              </div>
              <input type="range" id="input-mood-score" min="1" max="10" value="${t.score}" class="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500">
              <div class="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>1 (Sangat Lelah)</span>
                <span>5 (Cukup)</span>
                <span>10 (Sangat Prima)</span>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" id="check-rest-mode" ${t.restMode?`checked`:``} class="rounded border-slate-700 text-rose-500 focus:ring-rose-500">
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
    `;let a=e.querySelector(`#modal-energy-checkin`),o=e.querySelector(`#btn-checkin-energy`),s=e.querySelector(`#close-energy-modal`),c=e.querySelector(`#btn-cancel-energy`),l=e.querySelector(`#form-energy-checkin`),u=e.querySelector(`#input-mood-score`),d=e.querySelector(`#score-val-disp`);o.addEventListener(`click`,()=>{typeof a.showModal==`function`?a.showModal():a.setAttribute(`open`,`true`)});let f=()=>{typeof a.close==`function`?a.close():a.removeAttribute(`open`)};s.addEventListener(`click`,f),c.addEventListener(`click`,f),u.addEventListener(`input`,e=>{d.textContent=e.target.value}),l.addEventListener(`submit`,e=>{e.preventDefault();let t=l.querySelector(`input[name="energyLevel"]:checked`)?.value||`medium`,r=Number(u.value),i=l.querySelector(`#check-rest-mode`).checked;n.updateEnergy(t,r,i),f()})};t(),n.subscribe(t)}function i(e){let t=`all`,r=``,i=()=>{let o=n.getState(),s=o.tasks;o.energy.level;let c=o.energy.restMode,l=s.filter(e=>{if(t!==`all`&&e.energy!==t||c&&t===`all`&&e.energy===`high`&&!e.completed)return!1;if(r.trim()!==``){let t=r.toLowerCase(),n=e.title.toLowerCase().includes(t),i=e.description.toLowerCase().includes(t);if(!n&&!i)return!1}return!0});Array.from(new Set(s.map(e=>e.category).filter(Boolean)));let u={high:{label:`⚡ High Focus`,color:`bg-emerald-500/10 text-emerald-400 border-emerald-500/30`},medium:{label:`⛅ Medium`,color:`bg-amber-500/10 text-amber-400 border-amber-500/30`},low:{label:`🍵 Cozy / Low`,color:`bg-rose-500/10 text-rose-400 border-rose-500/30`}};e.innerHTML=`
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
            <input type="text" id="task-search-input" value="${r}" placeholder="Cari tugas..." class="w-full sm:w-48 px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500">
            <button id="btn-add-task" class="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md shadow-indigo-900/30">
              <span>+</span> Tugas Baru
            </button>
          </div>
        </div>

        <!-- Energy Level Quick Filters -->
        <div class="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60">
          <span class="text-[11px] font-semibold uppercase text-slate-400 mr-1">Filter Energi:</span>
          <button data-filter="all" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===`all`?`bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
            Semua (${s.length})
          </button>
          <button data-filter="high" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===`high`?`bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
            ⚡ High Focus
          </button>
          <button data-filter="medium" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===`medium`?`bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
            ⛅ Medium
          </button>
          <button data-filter="low" class="btn-energy-filter px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===`low`?`bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
            🍵 Low / Cozy
          </button>
        </div>

        ${c&&t===`all`?`
          <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
            <span>🛑</span>
            <span><strong>Mode Istirahat Aktif:</strong> Tugas High Focus otomatis disembunyikan untuk menjaga pemulihan energi Anda.</span>
          </div>
        `:``}

        <!-- Task List Container -->
        <div class="space-y-2">
          ${l.length===0?`
            <div class="p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">🍃</div>
              <p class="text-sm font-medium text-slate-300">Tidak ada tugas pada kategori ini</p>
              <p class="text-xs text-slate-400 mt-1">Nikmati momen ini atau tambahkan tugas baru yang ringan.</p>
            </div>
          `:l.map(e=>{let t=u[e.energy]||u.medium;return`
              <div class="task-card p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${e.completed?`bg-slate-900/40 border-slate-800/60 opacity-60`:`bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-sm`}">
                <div class="flex items-start gap-3 flex-1 min-w-0">
                  <input type="checkbox" data-task-id="${e.id}" ${e.completed?`checked`:``} class="task-checkbox mt-1 w-4 h-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
                  <div class="flex-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-sm font-medium ${e.completed?`line-through text-slate-400`:`text-slate-100`}">
                        ${a(e.title)}
                      </span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-semibold border ${t.color}">
                        ${t.label}
                      </span>
                      ${e.category?`
                        <span class="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700/50">
                          ${a(e.category)}
                        </span>
                      `:``}
                    </div>
                    ${e.description?`
                      <p class="text-xs text-slate-400 mt-1 line-clamp-2">${a(e.description)}</p>
                    `:``}
                  </div>
                </div>

                <div class="flex items-center gap-1 shrink-0">
                  <button data-delete-id="${e.id}" class="btn-delete-task p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer text-xs" title="Hapus Tugas">
                    🗑️
                  </button>
                </div>
              </div>
            `}).join(``)}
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
    `;let d=e.querySelector(`#modal-add-task`),f=e.querySelector(`#btn-add-task`),p=e.querySelector(`#close-task-modal`),m=e.querySelector(`#btn-cancel-task`),h=e.querySelector(`#form-add-task`),g=e.querySelector(`#task-search-input`);f.addEventListener(`click`,()=>{typeof d.showModal==`function`?d.showModal():d.setAttribute(`open`,`true`)});let _=()=>{typeof d.close==`function`?d.close():d.removeAttribute(`open`),h.reset()};p.addEventListener(`click`,_),m.addEventListener(`click`,_),h.addEventListener(`submit`,e=>{e.preventDefault();let t=h.querySelector(`#input-task-title`).value.trim(),r=h.querySelector(`#select-task-energy`).value,i=h.querySelector(`#input-task-category`).value.trim()||`General`,a=h.querySelector(`#select-task-priority`).value,o=h.querySelector(`#input-task-desc`).value.trim();t&&(n.addTask({title:t,energy:r,category:i,priority:a,description:o}),_())}),g.addEventListener(`input`,e=>{r=e.target.value,i()}),e.querySelectorAll(`.btn-energy-filter`).forEach(e=>{e.addEventListener(`click`,e=>{t=e.currentTarget.getAttribute(`data-filter`),i()})}),e.querySelectorAll(`.task-checkbox`).forEach(e=>{e.addEventListener(`change`,e=>{let t=e.target.getAttribute(`data-task-id`);n.toggleTask(t)})}),e.querySelectorAll(`.btn-delete-task`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-delete-id`);confirm(`Hapus tugas ini?`)&&n.deleteTask(t)})})};i(),n.subscribe(i)}function a(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function o(e){let t=`all`,r=``,i=()=>{let a=n.getState().notes,o=[...a.filter(e=>{if(t!==`all`&&!e.tags.includes(t))return!1;if(r.trim()!==``){let t=r.toLowerCase();return e.title.toLowerCase().includes(t)||e.content.toLowerCase().includes(t)}return!0})].sort((e,t)=>!!t.pinned-+!!e.pinned),l=Array.from(new Set(a.flatMap(e=>e.tags||[])));e.innerHTML=`
      <div class="space-y-4">
        <!-- Control Header -->
        <div class="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-100 flex items-center gap-2">
              <span>🧠</span> Second Brain Notes
            </h2>
            <p class="text-xs text-slate-400 mt-0.5">Wadah mencatat ide, referensi, dan ingatan penting tanpa batas</p>
          </div>

          <div class="flex items-center gap-2 w-full sm:w-auto">
            <input type="text" id="note-search-input" value="${r}" placeholder="Cari catatan..." class="w-full sm:w-48 px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500">
            <button id="btn-add-note" class="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md shadow-indigo-900/30">
              <span>+</span> Catatan Baru
            </button>
          </div>
        </div>

        <!-- Tags Bar -->
        ${l.length>0?`
          <div class="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60">
            <span class="text-[11px] font-semibold uppercase text-slate-400 mr-1">Tag:</span>
            <button data-tag="all" class="btn-tag-filter px-2.5 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===`all`?`bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
              Semua
            </button>
            ${l.map(e=>`
              <button data-tag="${s(e)}" class="btn-tag-filter px-2.5 py-1 text-xs rounded-lg border transition-all cursor-pointer ${t===e?`bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold`:`bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800`}">
                #${s(e)}
              </button>
            `).join(``)}
          </div>
        `:``}

        <!-- Notes Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${o.length===0?`
            <div class="col-span-full p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">💡</div>
              <p class="text-sm font-medium text-slate-300">Belum ada catatan di sini</p>
              <p class="text-xs text-slate-400 mt-1">Buat catatan baru atau gunakan shortcut Ctrl/Cmd + K.</p>
            </div>
          `:o.map(e=>`
            <div class="note-card p-4 rounded-xl border bg-slate-900/90 border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between ${e.pinned?`ring-1 ring-amber-500/30 bg-slate-900/95`:``}">
              <div>
                <div class="flex items-start justify-between gap-2 mb-2">
                  <h3 class="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    ${e.pinned?`<span title="Sematkan">📌</span>`:``}
                    ${s(e.title)}
                  </h3>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-pin-id="${e.id}" class="btn-pin-note text-slate-500 hover:text-amber-400 p-1 text-xs cursor-pointer" title="Pin / Unpin">
                      ${e.pinned?`📌`:`📍`}
                    </button>
                    <button data-delete-note-id="${e.id}" class="btn-delete-note text-slate-500 hover:text-rose-400 p-1 text-xs cursor-pointer" title="Hapus">
                      🗑️
                    </button>
                  </div>
                </div>

                <div class="text-xs text-slate-300 space-y-1 whitespace-pre-wrap font-sans leading-relaxed">
                  ${c(e.content)}
                </div>
              </div>

              <div class="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1">
                  ${(e.tags||[]).map(e=>`
                    <span class="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700/60">
                      #${s(e)}
                    </span>
                  `).join(``)}
                </div>
                <span class="text-[10px] text-slate-500">
                  ${new Date(e.updatedAt).toLocaleDateString(`id-ID`,{month:`short`,day:`numeric`})}
                </span>
              </div>
            </div>
          `).join(``)}
        </div>
      </div>

      <!-- Add Note Modal -->
      <dialog id="modal-add-note" class="dialog-modal rounded-2xl p-6 bg-slate-900 border border-slate-800 text-slate-100 max-w-lg w-full shadow-2xl backdrop:backdrop-blur-sm">
        <form method="dialog" id="form-add-note">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>📝</span> Tulis Catatan Baru
            </h3>
            <button type="button" id="close-note-modal" class="text-slate-400 hover:text-slate-200 text-lg cursor-pointer">&times;</button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Judul Catatan *</label>
              <input type="text" id="input-note-title" required placeholder="mis. Draf Ide Fitur Produktif OS..." class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Isi Catatan (Mendukung Teks & List)</label>
              <textarea id="input-note-content" rows="6" placeholder="Tuliskan pemikiran Anda di sini..." class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 resize-none font-mono"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-1">Tag (Dipisahkan koma)</label>
              <input type="text" id="input-note-tags" placeholder="mis. Ide, Referensi, Mindset" class="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500">
            </div>

            <div class="flex items-center gap-2">
              <input type="checkbox" id="check-note-pin" class="rounded border-slate-700 text-amber-500 focus:ring-amber-500 cursor-pointer">
              <label for="check-note-pin" class="text-xs text-slate-300 cursor-pointer">Sematkan di Atas (Pin Note)</label>
            </div>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button type="button" id="btn-cancel-note" class="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all cursor-pointer shadow-lg shadow-indigo-900/30">Simpan Catatan</button>
          </div>
        </form>
      </dialog>
    `;let u=e.querySelector(`#modal-add-note`),d=e.querySelector(`#btn-add-note`),f=e.querySelector(`#close-note-modal`),p=e.querySelector(`#btn-cancel-note`),m=e.querySelector(`#form-add-note`),h=e.querySelector(`#note-search-input`);d.addEventListener(`click`,()=>{typeof u.showModal==`function`?u.showModal():u.setAttribute(`open`,`true`)});let g=()=>{typeof u.close==`function`?u.close():u.removeAttribute(`open`),m.reset()};f.addEventListener(`click`,g),p.addEventListener(`click`,g),m.addEventListener(`submit`,e=>{e.preventDefault();let t=m.querySelector(`#input-note-title`).value.trim(),r=m.querySelector(`#input-note-content`).value,i=m.querySelector(`#input-note-tags`).value,a=m.querySelector(`#check-note-pin`).checked,o=i.split(`,`).map(e=>e.trim()).filter(Boolean);t&&(n.addNote({title:t,content:r,tags:o,pinned:a}),g())}),h&&h.addEventListener(`input`,e=>{r=e.target.value,i()}),e.querySelectorAll(`.btn-tag-filter`).forEach(e=>{e.addEventListener(`click`,e=>{t=e.currentTarget.getAttribute(`data-tag`),i()})}),e.querySelectorAll(`.btn-pin-note`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-pin-id`),r=n.getState().notes.find(e=>e.id===t);r&&n.updateNote(t,{pinned:!r.pinned})})}),e.querySelectorAll(`.btn-delete-note`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-delete-note-id`);confirm(`Hapus catatan ini?`)&&n.deleteNote(t)})})};i(),n.subscribe(i)}function s(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function c(e){return e?s(e).replace(/\*\*(.*?)\*\*/g,`<strong class="text-slate-100 font-semibold">$1</strong>`):``}function l(e){let t=new Date().toISOString().split(`T`)[0],r=()=>{e.innerHTML=`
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
          ${n.getState().habits.map(e=>{let n=!!(e.history&&e.history[t]),r=u(e.history||{});return`
              <div class="p-4 rounded-xl border bg-slate-900/90 transition-all flex items-center justify-between gap-3 ${n?`border-emerald-500/40 bg-emerald-950/10`:`border-slate-800`}">
                <div class="flex items-center gap-3">
                  <button data-habit-id="${e.id}" class="btn-toggle-habit w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer ${n?`bg-emerald-500 text-white shadow-lg shadow-emerald-900/40 scale-105`:`bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700`}">
                    ${n?`✓`:e.icon||`✨`}
                  </button>
                  <div>
                    <h3 class="text-xs font-bold ${n?`text-emerald-300`:`text-slate-200`}">
                      ${d(e.name)}
                    </h3>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-[11px] text-amber-400 font-semibold flex items-center gap-0.5">
                        🔥 ${r} hari streak
                      </span>
                    </div>
                  </div>
                </div>

                <button data-delete-habit-id="${e.id}" class="btn-delete-habit text-slate-600 hover:text-rose-400 text-xs p-1 cursor-pointer" title="Hapus Kebiasaan">
                  🗑️
                </button>
              </div>
            `}).join(``)}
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
    `;let r=e.querySelector(`#modal-add-habit`),i=e.querySelector(`#btn-add-habit`),a=e.querySelector(`#close-habit-modal`),o=e.querySelector(`#btn-cancel-habit`),s=e.querySelector(`#form-add-habit`);i.addEventListener(`click`,()=>{typeof r.showModal==`function`?r.showModal():r.setAttribute(`open`,`true`)});let c=()=>{typeof r.close==`function`?r.close():r.removeAttribute(`open`),s.reset()};a.addEventListener(`click`,c),o.addEventListener(`click`,c),s.addEventListener(`submit`,e=>{e.preventDefault();let t=s.querySelector(`#input-habit-name`).value.trim(),r=s.querySelector(`#select-habit-icon`).value;t&&(n.addHabit(t,r),c())}),e.querySelectorAll(`.btn-toggle-habit`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-habit-id`);n.toggleHabitToday(t)})}),e.querySelectorAll(`.btn-delete-habit`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-delete-habit-id`);confirm(`Hapus kebiasaan ini?`)&&n.deleteHabit(t)})})};r(),n.subscribe(r)}function u(e){let t=0,n=new Date;for(;;){let r=n.toISOString().split(`T`)[0];if(e[r])t++,n.setDate(n.getDate()-1);else{if(t===0&&r===new Date().toISOString().split(`T`)[0]&&(n.setDate(n.getDate()-1),e[n.toISOString().split(`T`)[0]]))continue;break}}return t}function d(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var f=new class{constructor(){this.ctx=null,this.currentType=null,this.isPlaying=!1,this.masterGain=null,this.activeNodes=[]}init(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(.5,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination)}this.ctx.state===`suspended`&&this.ctx.resume()}setVolume(e){this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(Math.max(0,Math.min(1,e)),this.ctx.currentTime)}stop(){this.activeNodes.length>0&&(this.activeNodes.forEach(e=>{try{e.stop&&e.stop(),e.disconnect&&e.disconnect()}catch{}}),this.activeNodes=[]),this.isPlaying=!1,this.currentType=null}playRain(){this.init(),this.stop();let e=2*this.ctx.sampleRate,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0),r=0,i=0,a=0,o=0,s=0,c=0,l=0;for(let t=0;t<e;t++){let e=Math.random()*2-1;r=.99886*r+e*.0555179,i=.99332*i+e*.0750759,a=.969*a+e*.153852,o=.8665*o+e*.3104856,s=.55*s+e*.5329522,c=-.7616*c-e*.016898,n[t]=r+i+a+o+s+c+l+e*.5362,n[t]*=.11,l=e*.115926}let u=this.ctx.createBufferSource();u.buffer=t,u.loop=!0;let d=this.ctx.createBiquadFilter();d.type=`lowpass`,d.frequency.setValueAtTime(1200,this.ctx.currentTime);let f=this.ctx.createBiquadFilter();f.type=`highpass`,f.frequency.setValueAtTime(400,this.ctx.currentTime),u.connect(d),d.connect(f),f.connect(this.masterGain),u.start(),this.activeNodes.push(u,d,f),this.isPlaying=!0,this.currentType=`rain`}playOcean(){this.init(),this.stop();let e=2*this.ctx.sampleRate,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0),r=0;for(let t=0;t<e;t++){let e=Math.random()*2-1;n[t]=(r+.02*e)/1.02,r=n[t],n[t]*=3.5}let i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;let a=this.ctx.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(350,this.ctx.currentTime);let o=this.ctx.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(.1,this.ctx.currentTime);let s=this.ctx.createGain();s.gain.setValueAtTime(250,this.ctx.currentTime),o.connect(s),s.connect(a.frequency),i.connect(a),a.connect(this.masterGain),i.start(),o.start(),this.activeNodes.push(i,a,o,s),this.isPlaying=!0,this.currentType=`ocean`}playBrownNoise(){this.init(),this.stop();let e=2*this.ctx.sampleRate,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0),r=0;for(let t=0;t<e;t++){let e=Math.random()*2-1;n[t]=(r+.02*e)/1.02,r=n[t],n[t]*=3.5}let i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;let a=this.ctx.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(600,this.ctx.currentTime),i.connect(a),a.connect(this.masterGain),i.start(),this.activeNodes.push(i,a),this.isPlaying=!0,this.currentType=`brown`}toggle(e){return this.isPlaying&&this.currentType===e?this.stop():e===`rain`?this.playRain():e===`ocean`?this.playOcean():e===`brown`&&this.playBrownNoise(),this.isPlaying}};function p(e){let t=`work`,n=2700,r=2700,i=null,a=!1,o=e=>{let t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`},s=()=>{let l=f.isPlaying,u=f.currentType;e.innerHTML=`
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
            <button id="set-preset-25" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${r===1500?`bg-indigo-600 text-white font-semibold`:`text-slate-400 hover:text-slate-200`}">25m</button>
            <button id="set-preset-45" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${r===2700?`bg-indigo-600 text-white font-semibold`:`text-slate-400 hover:text-slate-200`}">45m</button>
            <button id="set-preset-60" class="px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer ${r===3600?`bg-indigo-600 text-white font-semibold`:`text-slate-400 hover:text-slate-200`}">60m</button>
          </div>
        </div>

        <!-- Timer Display -->
        <div class="text-center py-6 bg-slate-950/60 rounded-2xl border border-slate-800/80 relative overflow-hidden">
          <div class="text-xs uppercase tracking-widest font-semibold text-slate-400 mb-2">
            ${t===`work`?`⚡ Sesi Deep Work`:`🍵 Sesi Istirahat`}
          </div>

          <div class="text-6xl sm:text-7xl font-bold font-mono tracking-tight text-slate-100 my-2">
            ${o(n)}
          </div>

          <div class="mt-6 flex justify-center gap-3">
            <button id="btn-toggle-timer" class="px-6 py-2.5 text-sm font-semibold rounded-xl transition-all cursor-pointer shadow-lg ${a?`bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/30`:`bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30`} flex items-center gap-2">
              <span>${a?`⏸️ Jeda`:`▶️ Mulai Fokus`}</span>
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
            <button data-audio="rain" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${l&&u===`rain`?`bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950`:`bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200`}">
              <div class="text-xl mb-1">🌧️</div>
              <div class="text-xs font-bold">Hujan Lembut</div>
              <div class="text-[10px] text-slate-400">Soft Pink Noise</div>
            </button>

            <button data-audio="ocean" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${l&&u===`ocean`?`bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950`:`bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200`}">
              <div class="text-xl mb-1">🌊</div>
              <div class="text-xs font-bold">Ombak Laut</div>
              <div class="text-[10px] text-slate-400">LFO Ocean Waves</div>
            </button>

            <button data-audio="brown" class="btn-sound-toggle p-3 rounded-xl border transition-all text-left cursor-pointer ${l&&u===`brown`?`bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow-md shadow-indigo-950`:`bg-slate-800/50 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200`}">
              <div class="text-xl mb-1">☕</div>
              <div class="text-xs font-bold">Brown Noise</div>
              <div class="text-[10px] text-slate-400">Deep Relaxation</div>
            </button>
          </div>
        </div>
      </div>
    `;let d=e.querySelector(`#btn-toggle-timer`),p=e.querySelector(`#btn-reset-timer`);d.addEventListener(`click`,()=>{a?(clearInterval(i),a=!1):(a=!0,i=setInterval(()=>{n>0?(n--,c()):(clearInterval(i),a=!1,alert(t===`work`?`Sesi Fokus Selesai! Saatnya istirahat 15 menit.`:`Waktu istirahat selesai! Siap kembali fokus?`),t=t===`work`?`break`:`work`,n=t===`work`?r:900,s())},1e3)),s()}),p.addEventListener(`click`,()=>{clearInterval(i),a=!1,n=r,s()}),[`25`,`45`,`60`].forEach(t=>{let o=e.querySelector(`#set-preset-${t}`);o&&o.addEventListener(`click`,()=>{clearInterval(i),a=!1,r=Number(t)*60,n=r,s()})}),e.querySelectorAll(`.btn-sound-toggle`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.getAttribute(`data-audio`);f.toggle(t),s()})})},c=()=>{let t=e.querySelector(`.font-mono`);t&&(t.textContent=o(n))};s()}function m(e){let t=()=>{let r=n.getState().reflections||[];e.innerHTML=`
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
          ${r.length===0?`
            <div class="p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">🌿</div>
              <p class="text-sm font-medium text-slate-300">Belum ada catatan refleksi mingguan</p>
              <p class="text-xs text-slate-400 mt-1">Lakukan evaluasi singkat di akhir minggu untuk mengukur ritme produktivitas Anda.</p>
            </div>
          `:r.map(e=>`
            <div class="p-5 rounded-2xl border border-slate-800 bg-slate-900/90 space-y-3">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                  📅 ${e.date}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  Mood Rating: ${e.moodRating||8}/10
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                  <div class="font-bold text-emerald-400 mb-1 flex items-center gap-1">🏆 Pencapaian (Wins)</div>
                  <p class="text-slate-300 leading-relaxed">${h(e.wins)}</p>
                </div>

                <div class="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20">
                  <div class="font-bold text-amber-400 mb-1 flex items-center gap-1">🧱 Tantangan / Hambatan</div>
                  <p class="text-slate-300 leading-relaxed">${h(e.challenges)}</p>
                </div>

                <div class="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/20">
                  <div class="font-bold text-indigo-400 mb-1 flex items-center gap-1">🔧 Penyesuaian Strategi</div>
                  <p class="text-slate-300 leading-relaxed">${h(e.adjustments)}</p>
                </div>
              </div>
            </div>
          `).join(``)}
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
    `;let i=e.querySelector(`#modal-add-ref`),a=e.querySelector(`#btn-add-ref`),o=e.querySelector(`#close-ref-modal`),s=e.querySelector(`#btn-cancel-ref`),c=e.querySelector(`#form-add-ref`),l=e.querySelector(`#btn-export-json`),u=e.querySelector(`#input-import-json`);a.addEventListener(`click`,()=>{typeof i.showModal==`function`?i.showModal():i.setAttribute(`open`,`true`)});let d=()=>{typeof i.close==`function`?i.close():i.removeAttribute(`open`),c.reset()};o.addEventListener(`click`,d),s.addEventListener(`click`,d),c.addEventListener(`submit`,e=>{e.preventDefault();let t=c.querySelector(`#input-ref-wins`).value.trim(),r=c.querySelector(`#input-ref-challenges`).value.trim(),i=c.querySelector(`#input-ref-adjustments`).value.trim(),a=Number(c.querySelector(`#input-ref-mood`).value);t&&r&&(n.addReflection({wins:t,challenges:r,adjustments:i,moodRating:a}),d())}),l.addEventListener(`click`,()=>{n.exportJSON()}),u.addEventListener(`change`,e=>{let r=e.target.files[0];if(r){let e=new FileReader;e.onload=e=>{n.importJSON(e.target.result)?(alert(`Data berhasil diimpor!`),t()):alert(`Gagal mengimpor file: Format file JSON tidak valid.`)},e.readAsText(r)}})};t(),n.subscribe(t)}function h(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function g(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#modal-quick-capture`),r=e.querySelector(`#fab-quick-capture`),i=e.querySelector(`#close-qc-modal`),a=e.querySelector(`#btn-cancel-qc`),o=e.querySelector(`#form-quick-capture`),s=e.querySelector(`#input-qc-text`),c=()=>{typeof t.showModal==`function`?t.showModal():t.setAttribute(`open`,`true`),setTimeout(()=>s.focus(),50)},l=()=>{typeof t.close==`function`?t.close():t.removeAttribute(`open`),o.reset()};r.addEventListener(`click`,c),i.addEventListener(`click`,l),a.addEventListener(`click`,l),window.addEventListener(`keydown`,e=>{(e.metaKey||e.ctrlKey)&&(e.key===`k`||e.key===`K`)&&(e.preventDefault(),t.hasAttribute(`open`)||t.open?l():c())}),o.addEventListener(`submit`,e=>{e.preventDefault();let t=s.value.trim(),r=o.querySelector(`#select-qc-type`).value,i=o.querySelector(`#select-qc-energy`).value;t&&(r===`task`?n.addTask({title:t,energy:i,category:`Quick Capture`,priority:`medium`}):n.addNote({title:t.length>35?t.substring(0,35)+`...`:t,content:t,tags:[`QuickCapture`],pinned:!1}),l())})}document.addEventListener(`DOMContentLoaded`,()=>{let e=document.querySelector(`#date-display`);e&&(e.textContent=new Date().toLocaleDateString(`id-ID`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`})),r(document.querySelector(`#section-energy-tracker`)),i(document.querySelector(`#view-tasks`)),o(document.querySelector(`#view-notes`)),l(document.querySelector(`#view-habits`)),p(document.querySelector(`#view-focus`)),m(document.querySelector(`#view-reflection`)),g(document.querySelector(`#container-quick-capture`));let t=document.querySelectorAll(`.tab-btn`),n=document.querySelectorAll(`.mobile-tab-btn`),a={tasks:document.querySelector(`#view-tasks`),notes:document.querySelector(`#view-notes`),habits:document.querySelector(`#view-habits`),focus:document.querySelector(`#view-focus`),reflection:document.querySelector(`#view-reflection`)},s=e=>{Object.keys(a).forEach(t=>{a[t]&&(t===e?(a[t].classList.remove(`hidden`),a[t].classList.add(`block`)):(a[t].classList.add(`hidden`),a[t].classList.remove(`block`)))}),t.forEach(t=>{t.className=t.getAttribute(`data-tab`)===e?`tab-btn flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer bg-indigo-600 text-white shadow-md`:`tab-btn flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 hover:bg-slate-800/60`}),n.forEach(t=>{t.className=t.getAttribute(`data-tab`)===e?`mobile-tab-btn flex flex-col items-center gap-1 text-[10px] font-semibold text-indigo-400`:`mobile-tab-btn flex flex-col items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-slate-200`})};t.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-tab`);s(t)})}),n.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-tab`);s(t)})}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`/sw.js`).then(e=>{console.log(`Produktif OS ServiceWorker ready:`,e.scope)}).catch(e=>{console.error(`ServiceWorker error:`,e)})});let c,u=document.querySelector(`#btn-pwa-install`);window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),c=e,u&&u.classList.remove(`hidden`)}),u&&u.addEventListener(`click`,async()=>{if(c){c.prompt();let{outcome:e}=await c.userChoice;console.log(`User response to install prompt: ${e}`),c=null,u.classList.add(`hidden`)}})});