const searchShell = document.querySelector("#search-shell");
const searchToggle = document.querySelector("#search-toggle");
const searchInput = document.querySelector("#search-input");
const voiceButton = document.querySelector("#voice-search");
const clearButton = document.querySelector("#clear-search");
const fruitList = document.querySelector("#fruit-list");
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");
const fruits = [...fruitList.querySelectorAll("li")];
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let isExpanded = false;
let recognition = null;

function updateResults() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  fruits.forEach((fruit) => {
    const matches = fruit.textContent.toLocaleLowerCase().includes(query);
    fruit.hidden = !matches;
    visibleCount += Number(matches);
  });

  noResults.hidden = visibleCount !== 0;
  clearButton.hidden = query.length === 0;
  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "match" : "matches"} for “${searchInput.value.trim()}”.`
    : `${visibleCount} fruits to explore.`;
}

function expandSearch() {
  isExpanded = true;
  searchShell.classList.add("is-expanded");
  searchToggle.setAttribute("aria-expanded", "true");
  searchToggle.setAttribute("aria-label", "Close search");
  searchInput.tabIndex = 0;
  window.setTimeout(() => searchInput.focus(), 220);
}

function collapseSearch(restoreFocus = true) {
  isExpanded = false;
  searchShell.classList.remove("is-expanded");
  searchToggle.setAttribute("aria-expanded", "false");
  searchToggle.setAttribute("aria-label", "Open search");
  searchInput.tabIndex = -1;
  if (restoreFocus) {
    searchToggle.focus();
  }
}

searchToggle.addEventListener("click", () => {
  if (isExpanded) {
    collapseSearch();
  } else {
    expandSearch();
  }
});

searchInput.addEventListener("input", updateResults);

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  updateResults();
});

clearButton.addEventListener("click", () => {
  searchInput.value = "";
  updateResults();
  searchInput.focus();
});

document.addEventListener("click", (event) => {
  if (isExpanded && !searchShell.contains(event.target)) {
    collapseSearch(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isExpanded) {
    collapseSearch();
  }
});

if (SpeechRecognition) {
  voiceButton.hidden = false;
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  voiceButton.addEventListener("click", () => {
    try {
      recognition.start();
    } catch (error) {
      searchStatus.textContent = `Voice search could not start: ${error.message}`;
    }
  });

  recognition.addEventListener("start", () => {
    voiceButton.disabled = true;
    voiceButton.classList.add("is-listening");
    searchStatus.textContent = "Listening. Say a fruit name.";
  });

  recognition.addEventListener("result", (event) => {
    searchInput.value = event.results[0][0].transcript;
    updateResults();
    searchInput.focus();
  });

  recognition.addEventListener("error", (event) => {
    const message =
      event.error === "not-allowed"
        ? "Microphone access was denied. You can still type a search."
        : `Voice search stopped (${event.error}). You can still type a search.`;
    searchStatus.textContent = message;
  });

  recognition.addEventListener("end", () => {
    voiceButton.disabled = false;
    voiceButton.classList.remove("is-listening");
  });
} else {
  searchStatus.textContent =
    "Voice search is not available in this browser. You can still type a search.";
}

updateResults();
