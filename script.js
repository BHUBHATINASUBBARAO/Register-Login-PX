 // Save input values to localStorage
function saveInput(id) {
  const input = document.getElementById(id);
  input.addEventListener('input', () => {
    const value = input.type === 'checkbox' ? input.checked : input.value;
    localStorage.setItem(id, value);
  });
}

// Load saved values from localStorage
function loadSavedInputs(ids) {
  ids.forEach(id => {
    const input = document.getElementById(id);
    const saved = localStorage.getItem(id);
    if (saved !== null) {
      if (input.type === 'checkbox') {
        input.checked = saved === 'true';
      } else {
        input.value = saved;
      }
    }
  });
}

// Toggle between forms
function toggleForms() {
  document.getElementById('registerForm').classList.toggle('hidden');
  document.getElementById('loginForm').classList.toggle('hidden');
}

// Apply to registration and login fields
const regFields = ['regName', 'regEmail', 'regCountry', 'regPhone', 'regPassword', 'regPolicy'];
const loginFields = ['loginUser', 'loginPassword'];

regFields.forEach(saveInput);
loginFields.forEach(saveInput);

window.addEventListener('DOMContentLoaded', () => {
  loadSavedInputs(regFields);
  loadSavedInputs(loginFields);
});
// ...existing code...

function toggleForms() {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const isRegisterVisible = !registerForm.classList.contains('hidden');

  registerForm.classList.toggle('hidden');
  loginForm.classList.toggle('hidden');

  // If switching from registration to login, auto-fill login fields
  if (isRegisterVisible) {
    const regEmail = document.getElementById('regEmail').value;
    const regPassword = document.getElementById('regPassword').value;
    document.getElementById('loginUser').value = regEmail;
    document.getElementById('loginPassword').value = regPassword;
  }
}

// ...existing code...
// ...existing code...

function toggleForms() {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const isRegisterVisible = !registerForm.classList.contains('hidden');

  registerForm.classList.toggle('hidden');
  loginForm.classList.toggle('hidden');

  // If switching from registration to login, auto-fill login fields
  if (isRegisterVisible) {
    const regName = document.getElementById('regName').value;
    const regEmail = document.getElementById('regEmail').value;
    const regPassword = document.getElementById('regPassword').value;

    // Fill login username/email field with registration name and email
    if (regName && regEmail) {
      document.getElementById('loginUser').value = `${regName} (${regEmail})`;
    } else if (regEmail) {
      document.getElementById('loginUser').value = regEmail;
    } else if (regName) {
      document.getElementById('loginUser').value = regName;
    } else {
      document.getElementById('loginUser').value = '';
    }
    document.getElementById('loginPassword').value = regPassword;
  }
}

// ...existing code...