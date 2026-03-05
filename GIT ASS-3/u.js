const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const usernameMsg = document.getElementById("usernameMsg");
const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");

// Live validation for username - shows red/green while typing
usernameInput.addEventListener("input", function() {
  const username = usernameInput.value.trim();
  const userRegex = /^[a-zA-Z0-9]{3,10}$/;
  
  if (username === "") {
    clearMessage(usernameMsg);
  } else if (!userRegex.test(username)) {
    showError(usernameMsg, "Invalid username! (3–10 letters/numbers only)");
  } else {
    showSuccess(usernameMsg, "Username accepted.");
  }
});

// Live validation for email - shows red/green while typing
emailInput.addEventListener("input", function() {
  const email = emailInput.value.trim();
  const emailRegex = /^([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/;
  
  if (email === "") {
    clearMessage(emailMsg);
  } else if (!emailRegex.test(email)) {
    showError(emailMsg, "Invalid email format!");
  } else {
    showSuccess(emailMsg, "Email accepted.");
  }
});

// Live validation for password - shows red/green while typing
passwordInput.addEventListener("input", function() {
  const password = passwordInput.value.trim();
  
  if (password === "") {
    clearMessage(passwordMsg);
  } else if (password.length < 6) {
    showError(passwordMsg, "Password must be at least 6 characters.");
  } else {
    showSuccess(passwordMsg, "Password accepted.");
  }
});

function clearMessage(element) {
  element.textContent = "";
  element.className = "message";
  element.style.display = "none";
}

function showError(element, message) {
  element.textContent = message;
  element.className = "message error";
  element.style.display = "inline";
}

function showSuccess(element, message) {
  element.textContent = message;
  element.className = "message success";
  element.style.display = "inline";
}