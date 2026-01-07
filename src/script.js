// Tab switching
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

loginTab.addEventListener('click', () => {
  loginForm.classList.add('active');
  signupForm.classList.remove('active');
  loginTab.classList.add('active');
  signupTab.classList.remove('active');
});

signupTab.addEventListener('click', () => {
  signupForm.classList.add('active');
  loginForm.classList.remove('active');
  signupTab.classList.add('active');
  loginTab.classList.remove('active');
});

// Validation helper
function showError(input, message) {
  const errorElement = input.nextElementSibling;
  errorElement.textContent = message;
}

function clearError(input) {
  const errorElement = input.nextElementSibling;
  errorElement.textContent = '';
}

// Login validation
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');

  if (!email.value.includes('@')) {
    showError(email, 'Enter a valid email');
    valid = false;
  } else clearError(email);

  if (password.value.length < 6) {
    showError(password, 'Password must be at least 6 characters');
    valid = false;
  } else clearError(password);

  if (valid) alert('Login successful!');
});

// Signup validation
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('signupEmail');
  const password = document.getElementById('signupPassword');
  const confirmPassword = document.getElementById('confirmPassword');

  if (!email.value.includes('@')) {
    showError(email, 'Enter a valid email');
    valid = false;
  } else clearError(email);

  if (password.value.length < 6) {
    showError(password, 'Password must be at least 6 characters');
    valid = false;
  } else clearError(password);

  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, 'Passwords do not match');
    valid = false;
  } else clearError(confirmPassword);

  if (valid) alert('Signup successful!');
});