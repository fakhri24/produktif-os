import { store } from './storage.js';

export function setupNotesManager(container) {
  let activeTag = 'all';
  let searchQuery = '';

  const render = () => {
    const state = store.getState();
    const notes = state.notes;

    // Filter notes
    const filteredNotes = notes.filter(note => {
      if (activeTag !== 'all' && !note.tags.includes(activeTag)) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return note.title.toLowerCase().includes(q) || note.content.toLowerCase().includes(q);
      }
      return true;
    });

    // Pinned notes first
    const sortedNotes = [...filteredNotes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    // Extract all unique tags
    const allTags = Array.from(new Set(notes.flatMap(n => n.tags || [])));

    container.innerHTML = `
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
            <input type="text" id="note-search-input" value="${searchQuery}" placeholder="Cari catatan..." class="w-full sm:w-48 px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500">
            <button id="btn-add-note" class="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md shadow-indigo-900/30">
              <span>+</span> Catatan Baru
            </button>
          </div>
        </div>

        <!-- Tags Bar -->
        ${allTags.length > 0 ? `
          <div class="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60">
            <span class="text-[11px] font-semibold uppercase text-slate-400 mr-1">Tag:</span>
            <button data-tag="all" class="btn-tag-filter px-2.5 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeTag === 'all' ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
              Semua
            </button>
            ${allTags.map(tag => `
              <button data-tag="${escapeHtml(tag)}" class="btn-tag-filter px-2.5 py-1 text-xs rounded-lg border transition-all cursor-pointer ${activeTag === tag ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/40 font-semibold' : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'}">
                #${escapeHtml(tag)}
              </button>
            `).join('')}
          </div>
        ` : ''}

        <!-- Notes Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${sortedNotes.length === 0 ? `
            <div class="col-span-full p-8 text-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
              <div class="text-3xl mb-2">💡</div>
              <p class="text-sm font-medium text-slate-300">Belum ada catatan di sini</p>
              <p class="text-xs text-slate-400 mt-1">Buat catatan baru atau gunakan shortcut Ctrl/Cmd + K.</p>
            </div>
          ` : sortedNotes.map(note => `
            <div class="note-card p-4 rounded-xl border bg-slate-900/90 border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between ${note.pinned ? 'ring-1 ring-amber-500/30 bg-slate-900/95' : ''}">
              <div>
                <div class="flex items-start justify-between gap-2 mb-2">
                  <h3 class="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    ${note.pinned ? '<span title="Sematkan">📌</span>' : ''}
                    ${escapeHtml(note.title)}
                  </h3>
                  <div class="flex items-center gap-1 shrink-0">
                    <button data-pin-id="${note.id}" class="btn-pin-note text-slate-500 hover:text-amber-400 p-1 text-xs cursor-pointer" title="Pin / Unpin">
                      ${note.pinned ? '📌' : '📍'}
                    </button>
                    <button data-delete-note-id="${note.id}" class="btn-delete-note text-slate-500 hover:text-rose-400 p-1 text-xs cursor-pointer" title="Hapus">
                      🗑️
                    </button>
                  </div>
                </div>

                <div class="text-xs text-slate-300 space-y-1 whitespace-pre-wrap font-sans leading-relaxed">
                  ${formatSimpleMarkdown(note.content)}
                </div>
              </div>

              <div class="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1">
                  ${(note.tags || []).map(t => `
                    <span class="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700/60">
                      #${escapeHtml(t)}
                    </span>
                  `).join('')}
                </div>
                <span class="text-[10px] text-slate-500">
                  ${new Date(note.updatedAt).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
          `).join('')}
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
    `;

    // Event Listeners
    const modal = container.querySelector('#modal-add-note');
    const btnAdd = container.querySelector('#btn-add-note');
    const btnClose = container.querySelector('#close-note-modal');
    const btnCancel = container.querySelector('#btn-cancel-note');
    const form = container.querySelector('#form-add-note');
    const searchInput = container.querySelector('#note-search-input');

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
      const title = form.querySelector('#input-note-title').value.trim();
      const content = form.querySelector('#input-note-content').value;
      const rawTags = form.querySelector('#input-note-tags').value;
      const pinned = form.querySelector('#check-note-pin').checked;

      const tags = rawTags.split(',').map(t => t.trim()).filter(Boolean);

      if (title) {
        store.addNote({ title, content, tags, pinned });
        closeModal();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
      });
    }

    container.querySelectorAll('.btn-tag-filter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeTag = e.currentTarget.getAttribute('data-tag');
        render();
      });
    });

    container.querySelectorAll('.btn-pin-note').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-pin-id');
        const note = store.getState().notes.find(n => n.id === id);
        if (note) {
          store.updateNote(id, { pinned: !note.pinned });
        }
      });
    });

    container.querySelectorAll('.btn-delete-note').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-delete-note-id');
        if (confirm('Hapus catatan ini?')) {
          store.deleteNote(id);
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

function formatSimpleMarkdown(text) {
  if (!text) return '';
  const escaped = escapeHtml(text);
  // Bold **text**
  const bold = escaped.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-100 font-semibold">$1</strong>');
  // Lists lines starting with 1. or -
  return bold;
}
