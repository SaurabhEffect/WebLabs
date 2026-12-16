const emojiDisplay = document.querySelector("#emoji");
const modeToggle = document.querySelector("#modeToggle");
const themeToggle = document.querySelector("#themeToggle");
const newEmojiButton = document.querySelector("#newEmoji");
const notification = document.querySelector("#notification");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

let emojis = [];
let currentEmoji = null;
let currentMode = "copy";
let activeCategory = "all";
let hasSavedTheme = false;

function showNotification(message) {
  notification.textContent = message;
}

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`Could not read preference "${key}":`, error);
    showNotification("Your browser blocked access to saved preferences.");
    return null;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Could not save preference "${key}":`, error);
    showNotification("Your browser blocked saving this preference.");
    return false;
  }
}

function removePreference(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error(`Could not remove preference "${key}":`, error);
    showNotification("Your browser blocked access to saved preferences.");
  }
}

function setTheme(isDark, save = false) {
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";

  if (save) {
    hasSavedTheme = true;
    savePreference("random-emojis-theme", isDark ? "dark" : "light");
  }
}

function setMode(mode, save = false) {
  currentMode = mode;
  modeToggle.textContent = `Mode: ${mode === "copy" ? "Copy" : "Explosion"}`;
  modeToggle.setAttribute("aria-pressed", String(mode === "explosion"));

  if (save) {
    savePreference("random-emojis-mode", mode);
  }
}

function loadSavedEmoji() {
  const savedEmoji = readPreference("lastEmoji");
  if (!savedEmoji) return false;

  try {
    const parsedEmoji = JSON.parse(savedEmoji);
    const matchingEmoji = emojis.find(
      (item) => item.char === parsedEmoji.char && item.name === parsedEmoji.name
    );
    if (!matchingEmoji) {
      removePreference("lastEmoji");
      return false;
    }

    displayEmoji(matchingEmoji);
    return true;
  } catch (error) {
    console.error("Could not parse the saved emoji:", error);
    removePreference("lastEmoji");
    return false;
  }
}

function displayEmoji(item) {
  currentEmoji = item;
  emojiDisplay.textContent = item.char;
  emojiDisplay.setAttribute(
    "aria-label",
    `${item.name}. Click to ${currentMode === "copy" ? "copy" : "trigger the particle effect"}.`
  );
  savePreference("lastEmoji", JSON.stringify(item));
}

function setNewEmoji() {
  const availableEmojis =
    activeCategory === "all"
      ? emojis
      : emojis.filter((item) => item.category === activeCategory);

  if (availableEmojis.length === 0) {
    showNotification("There are no emojis in this category.");
    return;
  }

  const item = availableEmojis[Math.floor(Math.random() * availableEmojis.length)];
  displayEmoji(item);
  showNotification(`${item.name} selected.`);
}

async function loadEmojis() {
  try {
    const response = await fetch("emojis.json");
    if (!response.ok) {
      throw new Error(`Emoji data request failed with status ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new TypeError("Emoji data must be a list.");
    }

    emojis = data.filter(
      (item) =>
        item &&
        typeof item.char === "string" &&
        typeof item.name === "string" &&
        typeof item.category === "string"
    );
    if (emojis.length === 0) {
      throw new TypeError("Emoji data did not contain usable entries.");
    }

    newEmojiButton.disabled = false;
    const hasLastEmoji = loadSavedEmoji();
    if (!hasLastEmoji) setNewEmoji();
  } catch (error) {
    console.error("Failed to load emoji data:", error);
    emojiDisplay.textContent = "!";
    emojiDisplay.setAttribute("aria-label", "Emoji data failed to load");
    newEmojiButton.disabled = true;
    showNotification("Could not load emoji data. Open this page through a local web server.");
  }
}

async function copyEmoji() {
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    showNotification("Clipboard access is unavailable in this browser.");
    return;
  }

  try {
    await navigator.clipboard.writeText(currentEmoji.char);
    showNotification(`${currentEmoji.name} copied.`);
  } catch (error) {
    console.error("Could not copy the emoji:", error);
    showNotification("Could not copy. Check your browser's clipboard permission.");
  }
}

function createParticle(character, x, y) {
  const particle = document.createElement("span");
  const angle = Math.random() * Math.PI * 2;
  const distance = 90 + Math.random() * 110;
  particle.className = "particle";
  particle.textContent = character;
  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;
  particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
  particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
  document.body.appendChild(particle);
  window.setTimeout(() => particle.remove(), 750);
}

function explodeEmoji() {
  const bounds = emojiDisplay.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;

  for (let index = 0; index < 12; index += 1) {
    createParticle(currentEmoji.char, centerX, centerY);
  }
  setNewEmoji();
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      setNewEmoji();
    });
  });
}

function initializeApp() {
  const savedMode =
    readPreference("random-emojis-mode") || readPreference("emojiMode");
  setMode(savedMode === "explosion" ? "explosion" : "copy");

  const savedTheme = readPreference("random-emojis-theme");
  hasSavedTheme = savedTheme === "light" || savedTheme === "dark";
  setTheme(hasSavedTheme ? savedTheme === "dark" : systemTheme.matches);

  const handleSystemThemeChange = (event) => {
    if (!hasSavedTheme) setTheme(event.matches);
  };
  if (typeof systemTheme.addEventListener === "function") {
    systemTheme.addEventListener("change", handleSystemThemeChange);
  } else {
    systemTheme.addListener(handleSystemThemeChange);
  }
  themeToggle.addEventListener("click", () => {
    setTheme(!document.body.classList.contains("dark-mode"), true);
  });
  modeToggle.addEventListener("click", () => {
    setMode(currentMode === "copy" ? "explosion" : "copy", true);
  });
  newEmojiButton.addEventListener("click", setNewEmoji);
  emojiDisplay.addEventListener("click", () => {
    if (!currentEmoji) return;
    if (currentMode === "copy") {
      copyEmoji();
    } else {
      explodeEmoji();
    }
  });
  setupFilters();
  loadEmojis();
}

document.addEventListener("DOMContentLoaded", initializeApp);
