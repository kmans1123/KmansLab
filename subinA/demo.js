document.querySelectorAll(".demo").forEach((demo) => {
  const preview = demo.querySelector(".screen-open:not(.secondary-screen) img");
  const secondary = demo.querySelector(".secondary-screen");
  const controls = [...demo.querySelectorAll("[data-src]")];

  function showScreen(image, control) {
    image.src = control.dataset.src;
    image.alt = control.dataset.alt;
    image.parentElement.setAttribute("aria-label", image.alt + " 확대");
  }

  controls.forEach((button) => {
    button.addEventListener("click", () => {
      controls.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      showScreen(preview, button);
      if (secondary) {
        const other = controls.find((item) => item !== button);
        showScreen(secondary.querySelector("img"), other);
      }
    });
  });
});

const viewer = document.querySelector("#screen-viewer");
const enlarged = viewer.querySelector("img");
document.querySelectorAll(".screen-open").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    viewer.classList.toggle("camera-screen", button.classList.contains("camera-screen"));
    viewer.showModal();
  });
});
viewer.addEventListener("click", (event) => {
  if (event.target === viewer || event.target.closest("button")) viewer.close();
});
