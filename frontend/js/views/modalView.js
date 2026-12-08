import { esc } from '../utils/helpers.js';
import { findProject, getActiveSubjects } from '../state.js';

export function renderModal(state, confirmProjectId) {
  const modalEl = document.getElementById('modal');
  if (!modalEl) return;

  const p = confirmProjectId ? findProject(confirmProjectId) : null;
  if (!confirmProjectId || !p) {
    modalEl.innerHTML = '';
    return;
  }

  const count = getActiveSubjects().filter(s => String(s.project_id) === String(p.id)).length;

  modalEl.innerHTML = `
    <div class="scrim">
      <div class="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dt">
        <h2 id="dt" style="margin:0 0 8px">Delete project?</h2>
        <p>“${esc(p.name) || 'Untitled'}”, its ${count} subject(s) and all their assignments will be permanently deleted.</p>
        <div class="row" style="justify-content:flex-end">
          <button id="cx" data-act="cancelmodal">Cancel</button>
          <button class="danger" data-act="delprojok" data-id="${p.id}">Delete project</button>
        </div>
      </div>
    </div>
  `;

  const cancelBtn = document.getElementById('cx');
  if (cancelBtn) cancelBtn.focus();
}
