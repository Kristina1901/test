async function loadHTML(id, file) {
  const res = await fetch(file);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

loadHTML("header", "/components/header/header.html")
  .then(initHeader)
  .catch(console.error);

function initHeader() {
  const burgers = document.querySelectorAll(".burger");
  const menus = document.querySelectorAll(".header-list");
  if (!burgers.length || !menus.length) return;
  burgers.forEach((burger, index) => {
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      menus[index].classList.toggle("active");
    });
  });
  document.addEventListener("click", () => {
    menus.forEach((menu) => menu.classList.remove("active"));
  });
  menus.forEach((menu) => {
    menu.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });
}
