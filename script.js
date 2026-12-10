// Galería de imágenes con Swiper
const galeria = new Swiper(document.querySelector(".swiper"), {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 16,
  navigation: {
    nextEl: document.querySelector(".swiper-button-next"),
    prevEl: document.querySelector(".swiper-button-prev"),
  },
  pagination: {
    el: document.querySelector(".swiper-pagination"),
    clickable: true,
  },
});