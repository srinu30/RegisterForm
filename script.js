const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 
  let isValid = true;

  // Clear old errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMsg").textContent = "";

  // Username validation
  const username = document.getElementById("username").value.trim();
  if (username.length < 3) {
    document.getElementById("usernameError").textContent =
      "Username must be at least 3 characters";
    isValid = false;
  }

  // Email validation
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent =
      "Enter a valid email";
    isValid = false;
  }

  // Password validation
  const password = document.getElementById("password").value.trim();
  if (password.length < 6) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters";
    isValid = false;
  }

  // Success message
  if (isValid) {
    document.getElementById("successMsg").textContent =
      "🎉 Registration successful!";
    form.reset();
  }
});
