async function hashPassword(password) {

  var encoder = new TextEncoder();
  var data = encoder.encode(password);

  var hashBuffer = await crypto.subtle.digest('SHA-256', data);

  // Convert result to a hex string
  var hashArray = Array.from(new Uint8Array(hashBuffer));
  var hashHex = hashArray.map(function(b) {
    return b.toString(16).padStart(2, '0');
  }).join('');

  return hashHex;
}


function getCurrentDateTime() {
  var now = new Date();
  var options = {
    day   : '2-digit',
    month : 'short',
    year  : 'numeric',
    hour  : '2-digit',
    minute: '2-digit',
    hour12: true
  };
  return now.toLocaleString('en-IN', options);
}


function getUsers() {
  var stored = localStorage.getItem('authapp_users');
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}


function saveUsers(users) {
  localStorage.setItem('authapp_users', JSON.stringify(users));
}


function showAlert(elementId, message, type) {
  var alertBox = document.getElementById(elementId);
  alertBox.textContent   = message;
  alertBox.className     = 'alert ' + type;
  alertBox.style.display = 'block';

  setTimeout(function() {
    alertBox.style.display = 'none';
  }, 5000);
}


function showFieldError(elementId, message) {
  var el = document.getElementById(elementId);
  if (el) { el.textContent = message; }
}

function clearAllErrors(errorIds) {
  for (var i = 0; i < errorIds.length; i++) {
    var el = document.getElementById(errorIds[i]);
    if (el) { el.textContent = ''; }
  }
}


function togglePassword(inputId, btn) {
  var input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type      = 'text';
    btn.textContent = '🙈';
  } else {
    input.type      = 'password';
    btn.textContent = '👁️';
  }
}


function checkPasswordStrength(password) {

  var bar   = document.getElementById('strengthBar');
  var label = document.getElementById('strengthLabel');

  if (!bar || !label) { return; }

  var score = 0;

  if (password.length >= 6)              { score++; }
  if (password.length >= 10)             { score++; }
  if (/[A-Z]/.test(password))            { score++; }
  if (/[0-9]/.test(password))            { score++; }
  if (/[^A-Za-z0-9]/.test(password))     { score++; }

  if (password.length === 0) {
    bar.style.width   = '0%';
    label.textContent = '';

  } else if (score <= 1) {
    bar.style.width           = '25%';
    bar.style.backgroundColor = '#ef4444';
    label.style.color         = '#ef4444';
    label.textContent         = 'Weak password';

  } else if (score === 2) {
    bar.style.width           = '50%';
    bar.style.backgroundColor = '#f59e0b';
    label.style.color         = '#f59e0b';
    label.textContent         = 'Fair password';

  } else if (score === 3) {
    bar.style.width           = '75%';
    bar.style.backgroundColor = '#3b82f6';
    label.style.color         = '#3b82f6';
    label.textContent         = 'Good password';

  } else {
    bar.style.width           = '100%';
    bar.style.backgroundColor = '#22c55e';
    label.style.color         = '#22c55e';
    label.textContent         = 'Strong password';
  }
}


async function handleRegister(event) {

  event.preventDefault();

  clearAllErrors([
    'regNameErr', 'regUsernameErr', 'regEmailErr',
    'regPasswordErr', 'regConfirmErr', 'agreeTermsErr'
  ]);

  var name     = document.getElementById('regName').value.trim();
  var username = document.getElementById('regUsername').value.trim();
  var email    = document.getElementById('regEmail').value.trim();
  var password = document.getElementById('regPassword').value.trim();
  var confirm  = document.getElementById('regConfirm').value.trim();
  var agreed   = document.getElementById('agreeTerms').checked;

  var hasError = false;

  if (name === '') {
    showFieldError('regNameErr', '⚠️ Full name is required');
    hasError = true;
  }

  if (username === '') {
    showFieldError('regUsernameErr', '⚠️ Username is required');
    hasError = true;
  } else if (username.includes(' ')) {
    showFieldError('regUsernameErr', '⚠️ Username cannot contain spaces');
    hasError = true;
  } else if (username.length < 3) {
    showFieldError('regUsernameErr',
      '⚠️ Username must be at least 3 characters');
    hasError = true;
  }

  if (email === '') {
    showFieldError('regEmailErr', '⚠️ Email is required');
    hasError = true;
  } else if (!email.includes('@') || !email.includes('.')) {
    showFieldError('regEmailErr', '⚠️ Enter a valid email address');
    hasError = true;
  }

  if (password === '') {
    showFieldError('regPasswordErr', '⚠️ Password is required');
    hasError = true;
  } else if (password.length < 6) {
    showFieldError('regPasswordErr',
      '⚠️ Password must be at least 6 characters');
    hasError = true;
  }

  if (confirm !== password) {
    showFieldError('regConfirmErr', '⚠️ Passwords do not match');
    hasError = true;
  }

  if (!agreed) {
    showFieldError('agreeTermsErr',
      '⚠️ You must agree to the Terms and Conditions');
    hasError = true;
  }

  if (hasError) { return; }

  var users = getUsers();

  var usernameTaken = users.some(function(u) {
    return u.username.toLowerCase() === username.toLowerCase();
  });

  if (usernameTaken) {
    showFieldError('regUsernameErr',
      '⚠️ Username "' + username + '" is already taken');
    return;
  }

  var emailTaken = users.some(function(u) {
    return u.email.toLowerCase() === email.toLowerCase();
  });

  if (emailTaken) {
    showFieldError('regEmailErr', '⚠️ Email is already registered');
    return;
  }

  var hashedPassword = await hashPassword(password);

  var newUser = {
    name        : name,
    username    : username,
    email       : email,
    password    : hashedPassword,
    registeredAt: getCurrentDateTime()
  };

  users.push(newUser);
  saveUsers(users);

  showAlert('registerAlert',
    '✅ Account created successfully! Redirecting to login...', 'success');

  document.getElementById('registerBtn').disabled = true;

  setTimeout(function() {
    window.location.href = 'index.html';
  }, 2000);
}


async function handleLogin(event) {

  event.preventDefault();

  clearAllErrors(['loginUsernameErr', 'loginPasswordErr']);

  var username = document.getElementById('loginUsername').value.trim();
  var password = document.getElementById('loginPassword').value.trim();
  var remember = document.getElementById('rememberMe').checked;

  var hasError = false;

  if (username === '') {
    showFieldError('loginUsernameErr', '⚠️ Username is required');
    hasError = true;
  }

  if (password === '') {
    showFieldError('loginPasswordErr', '⚠️ Password is required');
    hasError = true;
  }

  if (hasError) { return; }

  var users    = getUsers();
  var foundUser = null;

  for (var i = 0; i < users.length; i++) {
    if (users[i].username.toLowerCase() === username.toLowerCase()) {
      foundUser = users[i];
      break;
    }
  }

  if (!foundUser) {
    showAlert('loginAlert',
      '❌ Username not found. Please register first.', 'error');
    return;
  }

  // ── Hash input and compare ──
  var hashedInput = await hashPassword(password);

  if (hashedInput !== foundUser.password) {
    showAlert('loginAlert',
      '❌ Incorrect password. Please try again.', 'error');
    return;
  }

  // ── Login successful — save session ──
  var sessionData = {
    username    : foundUser.username,
    name        : foundUser.name,
    email       : foundUser.email,
    registeredAt: foundUser.registeredAt,
    loginTime   : getCurrentDateTime()
  };

  // Remember Me = localStorage (persists)
  // No Remember Me = sessionStorage (clears on tab close)
  if (remember) {
    localStorage.setItem('authapp_session',
                         JSON.stringify(sessionData));
  } else {
    sessionStorage.setItem('authapp_session',
                           JSON.stringify(sessionData));
  }

  showAlert('loginAlert',
    '✅ Login successful! Redirecting to home page...', 'success');

  document.getElementById('loginBtn').disabled = true;

  setTimeout(function() {
    window.location.href = 'dashboard.html';
  }, 1500);
}


function handleLogout() {
  var confirmed = confirm('Are you sure you want to logout?');
  if (confirmed) {
    sessionStorage.removeItem('authapp_session');
    localStorage.removeItem('authapp_session');
    window.location.href = 'index.html';
  }
}


function protectPage() {
  var session =
    sessionStorage.getItem('authapp_session') ||
    localStorage.getItem('authapp_session');

  if (!session) {
    window.location.href = 'index.html';
  }
}


var regPassInput = document.getElementById('regPassword');
if (regPassInput) {
  regPassInput.addEventListener('input', function() {
    checkPasswordStrength(this.value);
  });
}


(function redirectIfLoggedIn() {
  var path = window.location.pathname;

  var isAuthPage =
    path.includes('index.html')    ||
    path.includes('register.html') ||
    path.endsWith('/')             ||
    path === '';

  if (isAuthPage) {
    var session =
      sessionStorage.getItem('authapp_session') ||
      localStorage.getItem('authapp_session');

    if (session) {
      window.location.href = 'dashboard.html';
    }
  }
})();