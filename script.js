/* ============================================================
   1. CONSTANTS & STATE
   ============================================================ */

const STORAGE_KEY = 'srs_students'; // localStorage key

let students    = [];   // in-memory array of all student objects
let editingIndex = -1;  // index of record being edited (-1 = none)

/* ============================================================
   2. DOM REFERENCES
   ============================================================ */

// -- index.html elements (registration page) --
const nameInput    = document.getElementById('student-name');
const idInput      = document.getElementById('student-id');
const emailInput   = document.getElementById('student-email');
const contactInput = document.getElementById('student-contact');

const errName    = document.getElementById('err-name');
const errId      = document.getElementById('err-id');
const errEmail   = document.getElementById('err-email');
const errContact = document.getElementById('err-contact');

const submitBtn  = document.getElementById('submit-btn');
const cancelBtn  = document.getElementById('cancel-btn');
const formBox    = document.querySelector('.form-box');

// -- records.html elements (display page) --
const tbody        = document.getElementById('records-tbody');
const emptyState   = document.getElementById('empty-state');
const recordsCount = document.getElementById('records-count');
const tableWrapper = document.getElementById('table-wrapper');
const cardsWrapper = document.getElementById('cards-wrapper');
const searchInput  = document.getElementById('search-input');

// -- shared --
const navToggle  = document.getElementById('nav-toggle');
const navLinks   = document.getElementById('nav-links');

/* ============================================================
   3. LOCAL STORAGE HELPERS
   ============================================================ */

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('LocalStorage read failed. Resetting data.', e);
    return [];
  }
}
/**
 * Saves the current in-memory students array to localStorage.
 * Called every time records are added, edited, or deleted.
 */
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

/* ============================================================
   4. VALIDATION
   ============================================================ */

function validateForm() {
  let isValid = true;

  /* ── Student Name: letters, spaces, hyphens and apostrophes only ── */
  const nameVal = nameInput ? nameInput.value.trim() : '';
  if (!nameVal) {
    showError(nameInput, errName, 'Student name is required.');
    isValid = false;
  } else if (!/^[A-Za-z\s'\-]+$/.test(nameVal)) {
    showError(nameInput, errName, 'Name must contain letters only.');
    isValid = false;
  } else {
    clearError(nameInput, errName);
  }

  /* ── Student ID: digits only ── */
  const idVal = idInput ? idInput.value.trim() : '';
  if (!idVal) {
    showError(idInput, errId, 'Student ID is required.');
    isValid = false;
  } else if (!/^\d+$/.test(idVal)) {
    showError(idInput, errId, 'Student ID must contain numbers only.');
    isValid = false;
  } else {
    clearError(idInput, errId);
  }

  /* ── Email: standard email pattern ── */
  const emailVal = emailInput ? emailInput.value.trim() : '';
  if (!emailVal) {
    showError(emailInput, errEmail, 'Email ID is required.');
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    showError(emailInput, errEmail, 'Enter a valid email address.');
    isValid = false;
  } else {
    clearError(emailInput, errEmail);
  }

  /* ── Contact Number: digits only, minimum 10 digits ── */
  const contactVal = contactInput ? contactInput.value.trim() : '';
  if (!contactVal) {
    showError(contactInput, errContact, 'Contact number is required.');
    isValid = false;
  } else if (!/^\d+$/.test(contactVal)) {
    showError(contactInput, errContact, 'Contact number must contain digits only.');
    isValid = false;
  } else if (contactVal.length < 10) {
    showError(contactInput, errContact, 'Contact number must be at least 10 digits.');
    isValid = false;
  } else {
    clearError(contactInput, errContact);
  }

  return isValid;
}

/** Marks input as invalid and displays the error message */
function showError(input, errEl, message) {
  if (input)  input.classList.add('is-invalid');
  if (errEl)  errEl.textContent = message;
}

/** Removes invalid state and clears the error message */
function clearError(input, errEl) {
  if (input)  input.classList.remove('is-invalid');
  if (errEl)  errEl.textContent = '';
}

/* ============================================================
   5. ADD / EDIT — FORM SUBMIT HANDLER
   ============================================================ */

function handleSubmit() {

  // Block submission if any field is empty or invalid
  if (!validateForm()) return;

  // Build student object from form values
  const student = {
    name:    nameInput.value.trim(),
    id:      idInput.value.trim(),
    email:   emailInput.value.trim(),
    contact: contactInput.value.trim(),
  };

  if (editingIndex === -1) {
    /* ── ADD new record ── */
    students.push(student);
    showToast('✓ Student added successfully!', 'success');
  } else {
    /* ── UPDATE existing record ── */
    students[editingIndex] = student;
    showToast('✓ Record updated successfully!', 'success');
    exitEditMode();
  }

  saveToStorage();  // persist to localStorage
  resetForm();      // clear all fields
}

/** Clears all form inputs and removes validation states */
function resetForm() {
  if (nameInput)    nameInput.value    = '';
  if (idInput)      idInput.value      = '';
  if (emailInput)   emailInput.value   = '';
  if (contactInput) contactInput.value = '';

  [nameInput, idInput, emailInput, contactInput].forEach(inp => {
    if (inp) inp.classList.remove('is-invalid');
  });

  [errName, errId, errEmail, errContact].forEach(el => {
    if (el) el.textContent = '';
  });
}

/* ============================================================
   6. EDIT MODE
   ============================================================ */
function enterEditMode(index) {
  const student = students[index];
  editingIndex  = index;

  // Pre-fill form fields with current values
  if (nameInput)    nameInput.value    = student.name;
  if (idInput)      idInput.value      = student.id;
  if (emailInput)   emailInput.value   = student.email;
  if (contactInput) contactInput.value = student.contact;

  // Update button label and show cancel button
  if (submitBtn) submitBtn.innerHTML = '&#9998; &nbsp; Save Changes';
  if (cancelBtn) cancelBtn.style.display = 'block';

  // Add visual highlight to form box
  if (formBox) formBox.classList.add('editing');

  // Scroll back to form smoothly
  if (formBox) formBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (nameInput) nameInput.focus();

  // Navigate to index.html if on records page
  if (!nameInput) {
    window.location.href = 'index.html';
  }
}

/** Exits edit mode and resets form to "Add" state */
function exitEditMode() {
  editingIndex = -1;

  if (submitBtn) submitBtn.innerHTML = '&#10003; &nbsp; Add Student';
  if (cancelBtn) cancelBtn.style.display = 'none';
  if (formBox)   formBox.classList.remove('editing');

  resetForm();
}

/* ============================================================
   7. DELETE RECORD
   ============================================================ */

function deleteStudent(index) {
  const name = students[index].name;

  // Confirm before deleting
  if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

  students.splice(index, 1); // remove from array
  saveToStorage();            // update localStorage
  renderRecords();            // re-render table & cards
  showToast(`"${name}" has been deleted.`, 'error');

  // If the deleted record was being edited, exit edit mode
  if (editingIndex === index) exitEditMode();
}

/* ============================================================
   8. RENDER RECORDS  (records.html)
   ============================================================ */

function renderRecords(filter = '') {
  // Only run on records.html where tbody exists
  if (!tbody) return;

  /* ── Filter students by name, ID or email ── */
  const term     = filter.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(term)    ||
    s.id.toLowerCase().includes(term)      ||
    s.email.toLowerCase().includes(term)
  );

  /* ── Clear previous content ── */
  tbody.innerHTML = '';
  if (cardsWrapper) cardsWrapper.innerHTML = '';

  if (filtered.length === 0) {
    /* Show empty state */
    if (emptyState)   emptyState.classList.add('visible');
    if (tableWrapper) tableWrapper.querySelector('.records-table').style.display = 'none';
    if (cardsWrapper) cardsWrapper.style.display = 'none';
  } else {
    /* Hide empty state, show table & cards */
    if (emptyState)   emptyState.classList.remove('visible');
    if (tableWrapper) tableWrapper.querySelector('.records-table').style.display = '';
    if (cardsWrapper) cardsWrapper.style.display = '';

    filtered.forEach((student, displayIdx) => {
      // Find real index in the full students array (needed for edit/delete)
      const realIdx = students.indexOf(student);

      /* ── Build table row ── */
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${displayIdx + 1}</td>
        <td>${escapeHtml(student.name)}</td>
        <td>${escapeHtml(student.id)}</td>
        <td>${escapeHtml(student.email)}</td>
        <td>${escapeHtml(student.contact)}</td>
        <td>
          <div class="action-btns">
            <button
              class="btn-action btn-edit"
              onclick="enterEditMode(${realIdx})"
              title="Edit record"
              aria-label="Edit ${escapeHtml(student.name)}"
            >&#9998; Edit</button>
            <button
              class="btn-action btn-delete"
              onclick="deleteStudent(${realIdx})"
              title="Delete record"
              aria-label="Delete ${escapeHtml(student.name)}"
            >&#128465; Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);

      /* ── Build mobile card ── */
      if (cardsWrapper) {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
          <span class="student-card__num">Student #${displayIdx + 1}</span>
          <div class="student-card__row">
            <span class="student-card__label">Name</span>
            <span class="student-card__value">${escapeHtml(student.name)}</span>
          </div>
          <div class="student-card__row">
            <span class="student-card__label">Student ID</span>
            <span class="student-card__value">${escapeHtml(student.id)}</span>
          </div>
          <div class="student-card__row">
            <span class="student-card__label">Email ID</span>
            <span class="student-card__value">${escapeHtml(student.email)}</span>
          </div>
          <div class="student-card__row">
            <span class="student-card__label">Contact</span>
            <span class="student-card__value">${escapeHtml(student.contact)}</span>
          </div>
          <div class="card-action-btns">
            <button
              class="btn-action btn-edit"
              onclick="enterEditMode(${realIdx})"
            >&#9998; Edit</button>
            <button
              class="btn-action btn-delete"
              onclick="deleteStudent(${realIdx})"
            >&#128465; Delete</button>
          </div>
        `;
        cardsWrapper.appendChild(card);
      }
    });
  }

  /* ── Update count badge ── */
  if (recordsCount) {
    const total = students.length;
    recordsCount.textContent = `${total} Student${total !== 1 ? 's' : ''}`;
  }

  /* ── Dynamic Vertical Scrollbar ── */
  addDynamicScrollbar();
}

/* ============================================================
   9. DYNAMIC VERTICAL SCROLLBAR  (Task 6 requirement)
   ============================================================ */

function addDynamicScrollbar() {
  if (!tableWrapper) return;

  const SCROLL_THRESHOLD = 5; // show scrollbar after this many rows

  if (students.length > SCROLL_THRESHOLD) {
    // Dynamically apply scrollbar via JS
    tableWrapper.style.overflowY = 'auto';
    tableWrapper.style.maxHeight = '360px';
  } else {
    // Remove scrollbar when records are few
    tableWrapper.style.overflowY = 'visible';
    tableWrapper.style.maxHeight = 'none';
  }
}

/* ============================================================
   10. TOAST NOTIFICATION
   ============================================================ */

let toastTimer = null;

/**
 * Displays a temporary toast notification at the bottom of
 * the form box, then auto-hides after 3 seconds.
 * @param {string} message       - Text to display.
 * @param {'success'|'error'} type - Visual style.
 */
function showToast(message, type = 'success') {
  // Find or create the toast element
  let toast = document.getElementById('toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-msg';
    document.body.appendChild(toast);
  }

  // Reset previous timer
  if (toastTimer) clearTimeout(toastTimer);

  toast.textContent = message;
  toast.className   = `toast toast--${type} toast--show`;

  // Auto-hide after 3 seconds
  toastTimer = setTimeout(() => {
    toast.classList.remove('toast--show');
  }, 3000);
}

/* ============================================================
   11. XSS PROTECTION — HTML ESCAPING
   ============================================================ */

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

/* ============================================================
   12. HAMBURGER MENU TOGGLE  (mobile nav)
   ============================================================ */


if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ============================================================
   13. EVENT LISTENERS — index.html (registration page)
   ============================================================ */

// Add / Save button
if (submitBtn) {
  submitBtn.addEventListener('click', handleSubmit);
}

// Cancel Edit button
if (cancelBtn) {
  cancelBtn.addEventListener('click', () => {
    exitEditMode();
    showToast('Edit cancelled.', 'error');
  });
}

// Clear field errors as the user types (instant feedback)
if (nameInput) {
  nameInput.addEventListener('input', () => clearError(nameInput, errName));
}
if (idInput) {
  idInput.addEventListener('input', () => clearError(idInput, errId));
}
if (emailInput) {
  emailInput.addEventListener('input', () => clearError(emailInput, errEmail));
}
if (contactInput) {
  contactInput.addEventListener('input', () => clearError(contactInput, errContact));
}

/* ============================================================
   14. EVENT LISTENERS — records.html (display page)
   ============================================================ */

// Live search — re-render filtered records as user types
if (searchInput) {
  searchInput.addEventListener('input', () => {
    renderRecords(searchInput.value.trim());
  });
}

/* ============================================================
   15. INITIALISATION — runs on every page load
   ============================================================ */
function init() {
  // Load persisted student data
  students = loadFromStorage();

  // If on records.html, render the table
  renderRecords();
}

// Bootstrap the app
init();