const themeToggle = document.querySelector("#theme-toggle");
const toggleHint = document.querySelector("#toggle-hint");
const themeStatus = document.querySelector("#theme-status");
const root = document.documentElement;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

let hasSavedPreference = false;

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem("theme");
    hasSavedPreference = savedTheme === "light" || savedTheme === "dark";
    return hasSavedPreference ? savedTheme : null;
  } catch {
    themeStatus.textContent = "Your browser does not allow saving this preference.";
    return null;
  }
}

function setTheme(isDark, savePreference) {
  root.classList.toggle("dark", isDark);
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    `Use ${isDark ? "light" : "dark"} theme`
  );
  toggleHint.textContent = `Switch to ${isDark ? "light" : "dark"}`;

  if (savePreference) {
    hasSavedPreference = true;
    try {
      window.localStorage.setItem("theme", isDark ? "dark" : "light");
      themeStatus.textContent = `${isDark ? "Dark" : "Light"} theme selected.`;
    } catch {
      themeStatus.textContent =
        "Theme changed for this visit, but your browser blocked saving the preference.";
    }
  }
}

const savedTheme = readSavedTheme();
setTheme(savedTheme ? savedTheme === "dark" : systemTheme.matches, false);

themeToggle.addEventListener("click", () => {
  setTheme(!root.classList.contains("dark"), true);
});

const handleSystemThemeChange = (event) => {
  if (!hasSavedPreference) {
    setTheme(event.matches, false);
  }
};

if (typeof systemTheme.addEventListener === "function") {
  systemTheme.addEventListener("change", handleSystemThemeChange);
} else {
  systemTheme.addListener(handleSystemThemeChange);
}
