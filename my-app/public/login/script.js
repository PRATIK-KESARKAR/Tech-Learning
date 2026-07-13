// Handle real-time validation (optional, to keep client-side validation)
document.getElementById("loginForm").addEventListener("submit", function(event) {
  if (!validateForm()) {
    event.preventDefault(); // Prevent submission if form is invalid
  }
});

function validateForm() {
  let isValid = true;

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Simple email validation
  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    showError("emailError", "Invalid email format.");
    isValid = false;
  } else {
    hideError("emailError");
  }

  // Password and confirm password match check
  if (password !== confirmPassword) {
    showError("confirmPasswordError", "Passwords do not match.");
    isValid = false;
  } else {
    hideError("confirmPasswordError");
  }

  return isValid;
}

function showError(errorId, message) {
  const errorElement = document.getElementById(errorId);
  errorElement.style.display = "block";
  errorElement.textContent = message;
}

function hideError(errorId) {
  const errorElement = document.getElementById(errorId);
  errorElement.style.display = "none";
}
