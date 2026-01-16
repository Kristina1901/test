// import Swiper from "./swiper-bundle.esm.browser.min.js";
// import { Navigation, Pagination } from "./modules";
var swiper = new Swiper(".mySwiper", {
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
  loop: true,
  slidesPerView: 3,
  spaceBetween: 21,
  allowTouchMove: true,
  scrollbar: {
    el: ".swiper-scrollbar",
    hide: true,
  },
});
