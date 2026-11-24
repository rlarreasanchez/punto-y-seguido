import Swiper from "swiper";
import { A11y, Navigation, Pagination } from "swiper/modules";

/**
 * Galería de la portada con Swiper. Sin autoplay (WCAG 2.2.2): avanza solo
 * cuando la persona usa los botones, los puntos, el teclado o el gesto táctil.
 */
export function initGallery() {
  const gallery = document.querySelector(".gallery");
  if (!gallery) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  new Swiper(gallery.querySelector(".gallery__viewport"), {
    modules: [A11y, Navigation, Pagination],
    slidesPerView: 1.12,
    spaceBetween: 16,
    speed: reducedMotion ? 0 : 500,
    breakpoints: {
      768: { slidesPerView: 2.1, spaceBetween: 24 },
      1024: { slidesPerView: 2.6, spaceBetween: 32 },
    },
    navigation: {
      prevEl: gallery.querySelector(".gallery__button--prev"),
      nextEl: gallery.querySelector(".gallery__button--next"),
      disabledClass: "gallery__button--disabled",
    },
    pagination: {
      el: gallery.querySelector(".gallery__pagination"),
      clickable: true,
      bulletElement: "button",
      bulletClass: "gallery__bullet",
      bulletActiveClass: "gallery__bullet--active",
    },
    a11y: {
      containerMessage: "Galería de imágenes",
      containerRoleDescriptionMessage: "carrusel",
      itemRoleDescriptionMessage: "imagen",
      slideLabelMessage: "Imagen {{index}} de {{slidesLength}}",
      prevSlideMessage: "Imagen anterior",
      nextSlideMessage: "Imagen siguiente",
      firstSlideMessage: "Esta es la primera imagen",
      lastSlideMessage: "Esta es la última imagen",
      paginationBulletMessage: "Ir a la imagen {{index}}",
    },
  });
}
