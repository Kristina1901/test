const steps = document.querySelectorAll(".about__list-item");

steps.forEach((step) => {
  step.addEventListener("click", () => {
    steps.forEach((s) => s.classList.remove("is-active"));
    step.classList.add("is-active");
  });
});
