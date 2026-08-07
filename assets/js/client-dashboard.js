/**
 * Client Portal & Client Dashboard Interactive UI Handler
 * Manages task completion, progress bars, guest list counters, payment tracker, and tab views
 */
document.addEventListener('DOMContentLoaded', () => {
  // Vendor Checklist Checkboxes
  const checklistItems = document.querySelectorAll('.dashboard-task-checkbox');
  const progressBar = document.getElementById('portal-task-progress-bar');
  const progressText = document.getElementById('portal-task-progress-text');

  function updateChecklistProgress() {
    if (checklistItems.length === 0) return;

    let checkedCount = 0;
    checklistItems.forEach(item => {
      if (item.checked) {
        checkedCount++;
        item.closest('.task-item')?.classList.add('completed');
      } else {
        item.closest('.task-item')?.classList.remove('completed');
      }
    });

    const percent = Math.round((checkedCount / checklistItems.length) * 100);
    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }
    if (progressText) {
      progressText.innerText = `${percent}% Completed (${checkedCount}/${checklistItems.length} Tasks)`;
    }
  }

  checklistItems.forEach(item => {
    item.addEventListener('change', updateChecklistProgress);
  });
  updateChecklistProgress();

  // Guest List Quick Add Interactive Counter (UI Demo)
  const addGuestForm = document.getElementById('add-guest-form');
  const guestTableBody = document.getElementById('guest-table-body');
  const confirmedCountEl = document.getElementById('guest-confirmed-count');
  const totalGuestCountEl = document.getElementById('guest-total-count');

  if (addGuestForm && guestTableBody) {
    addGuestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('guest-name');
      const tableInput = document.getElementById('guest-table');
      const statusInput = document.getElementById('guest-status');

      if (nameInput.value.trim() === '') return;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${nameInput.value}</strong></td>
        <td><span class="badge bg-secondary">${tableInput.value || 'Table 1'}</span></td>
        <td><span class="badge ${statusInput.value === 'Confirmed' ? 'bg-success' : 'bg-warning'}">${statusInput.value}</span></td>
        <td><button class="btn btn-sm btn-outline-danger remove-guest-btn"><i class="fas fa-trash"></i></button></td>
      `;

      guestTableBody.appendChild(tr);

      // Reset form
      nameInput.value = '';
      
      // Update totals
      if (totalGuestCountEl) {
        let currentTotal = parseInt(totalGuestCountEl.innerText || 140);
        totalGuestCountEl.innerText = currentTotal + 1;
      }
      if (statusInput.value === 'Confirmed' && confirmedCountEl) {
        let currentConfirmed = parseInt(confirmedCountEl.innerText || 110);
        confirmedCountEl.innerText = currentConfirmed + 1;
      }
    });

    // Remove Guest
    guestTableBody.addEventListener('click', (e) => {
      if (e.target.closest('.remove-guest-btn')) {
        e.target.closest('tr').remove();
      }
    });
  }

  // Simulated Document Upload Dropzone
  const dropzone = document.getElementById('document-dropzone');
  const fileInput = document.getElementById('document-file-input');
  const uploadList = document.getElementById('uploaded-docs-list');

  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center bg-transparent text-primary';
        li.innerHTML = `
          <div><i class="fas fa-file-pdf text-accent me-2"></i> ${file.name}</div>
          <span class="badge bg-success">Uploaded Just Now</span>
        `;
        if (uploadList) uploadList.appendChild(li);
      }
    });
  }
});
