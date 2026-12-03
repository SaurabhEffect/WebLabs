document.addEventListener("DOMContentLoaded", () => {
  const controlButtons = document.querySelectorAll(".controls button");
  const mainGallery = document.getElementById("gallery-container-main");
  const polygonGallery = document.getElementById("gallery-container-polygon");
  const effectStatus = document.getElementById("effect-status");

  const allMainEffects = [...controlButtons]
    .map((button) => button.dataset.effect)
    .filter((effect) => effect !== "polygon")
    .map((effect) => `effect-${effect}`);

  function applyEffect(effectName) {
    if (effectName === "polygon") {
      mainGallery.classList.add("hidden");
      polygonGallery.classList.remove("hidden");
    } else {
      polygonGallery.classList.add("hidden");
      mainGallery.classList.remove("hidden");
      allMainEffects.forEach((effect) => mainGallery.classList.remove(effect));
      mainGallery.classList.add(`effect-${effectName}`);
    }
    controlButtons.forEach((button) => {
      const isActive = button.dataset.effect === effectName;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const activeButton = [...controlButtons].find(
      (button) => button.dataset.effect === effectName
    );
    effectStatus.textContent = `${activeButton.textContent.trim()} effect selected.`;
  }

  controlButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const effectName = button.dataset.effect;
      applyEffect(effectName);
    });
  });
  applyEffect("zoom");
});
