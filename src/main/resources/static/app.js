const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const registerResult = document.getElementById("registerResult");
const loginResult = document.getElementById("loginResult");
const tokenOutput = document.getElementById("tokenOutput");

function showMessage(element, message, isError) {
  element.textContent = message;
  element.classList.remove("success", "error");
  element.classList.add(isError ? "error" : "success");
}

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  registerResult.textContent = "";

  const payload = {
    name: registerForm.name.value.trim(),
    username: registerForm.username.value.trim(),
    password: registerForm.password.value
  };

  try {
    const response = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      showMessage(registerResult, data.message || "Registration failed", true);
      return;
    }

    showMessage(registerResult, data.message || "Registered successfully", false);
    registerForm.reset();
  } catch (error) {
    showMessage(registerResult, "Server error during registration", true);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginResult.textContent = "";

  const payload = {
    username: loginForm.username.value.trim(),
    password: loginForm.password.value
  };

  try {
    const response = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      showMessage(loginResult, data.message || "Login failed", true);
      tokenOutput.value = "";
      return;
    }

    showMessage(loginResult, "Login successful", false);
    tokenOutput.value = JSON.stringify(data, null, 2);
    loginForm.reset();
  } catch (error) {
    showMessage(loginResult, "Server error during login", true);
    tokenOutput.value = "";
  }
});
