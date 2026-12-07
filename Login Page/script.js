document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("#container");
  const signUpPanel = document.querySelector(".sign-up-container");
  const signInPanel = document.querySelector(".sign-in-container");
  const overlayLeft = document.querySelector(".overlay-left");
  const overlayRight = document.querySelector(".overlay-right");
  const signUpForm = document.querySelector("#signUpForm");
  const signInForm = document.querySelector("#signInForm");

  function showPanel(showSignUp) {
    container.classList.toggle("right-panel-active", showSignUp);
    signUpPanel.inert = !showSignUp;
    signInPanel.inert = showSignUp;
    signUpPanel.setAttribute("aria-hidden", String(!showSignUp));
    signInPanel.setAttribute("aria-hidden", String(showSignUp));
    overlayLeft.inert = !showSignUp;
    overlayRight.inert = showSignUp;
    overlayLeft.setAttribute("aria-hidden", String(!showSignUp));
    overlayRight.setAttribute("aria-hidden", String(showSignUp));

    const activeForm = showSignUp ? signUpForm : signInForm;
    const firstInput = activeForm.querySelector("input");
    if (firstInput) firstInput.focus();
  }

  document.querySelector("#signUp").addEventListener("click", () => {
    showPanel(true);
  });
  document.querySelector("#signIn").addEventListener("click", () => {
    showPanel(false);
  });
  document.querySelector("#switchToSignUp").addEventListener("click", () => {
    showPanel(true);
  });
  document.querySelector("#switchToSignIn").addEventListener("click", () => {
    showPanel(false);
  });

  document.querySelectorAll(".password-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const passwordInput = toggle
        .closest(".password-field")
        .querySelector("input");
      const isVisible = passwordInput.type === "password";
      passwordInput.type = isVisible ? "text" : "password";
      toggle.textContent = isVisible ? "Hide" : "Show";
      toggle.setAttribute("aria-pressed", String(isVisible));
      toggle.setAttribute(
        "aria-label",
        `${isVisible ? "Hide" : "Show"} password`
      );
    });
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validators = [
    ["signUpName", "signUpNameError", (value) => value.trim() !== ""],
    ["signUpEmail", "signUpEmailError", (value) => emailRegex.test(value)],
    ["signUpPassword", "signUpPasswordError", (value) => value.length >= 8],
    ["signInEmail", "signInEmailError", (value) => emailRegex.test(value)],
    ["signInPassword", "signInPasswordError", (value) => value.trim() !== ""],
  ];

  function validateInput(input, errorId, isValid) {
    const errorMessage = document.getElementById(errorId);
    const value = input.type === "password" ? input.value : input.value.trim();
    const valid = isValid(value);
    input.setAttribute("aria-invalid", String(!valid));
    errorMessage.hidden = valid;
    return valid;
  }

  validators.forEach(([inputId, errorId, isValid]) => {
    const input = document.getElementById(inputId);
    input.addEventListener("input", () => {
      validateInput(input, errorId, isValid);
    });
  });

  signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = validators
      .slice(0, 3)
      .map(([inputId, errorId, validate]) =>
        validateInput(document.getElementById(inputId), errorId, validate)
      )
      .every(Boolean);
    document.querySelector("#signUpStatus").textContent = isValid
      ? "The form is valid. No account was created."
      : "Please review the highlighted fields.";
  });

  signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = validators
      .slice(3)
      .map(([inputId, errorId, validate]) =>
        validateInput(document.getElementById(inputId), errorId, validate)
      )
      .every(Boolean);
    document.querySelector("#signInStatus").textContent = isValid
      ? "The details are valid. Authentication is not connected."
      : "Please review the highlighted fields.";
  });
});
