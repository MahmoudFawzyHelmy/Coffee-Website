const navLink = document.querySelectorAll(".navMenu .navLink");
const menuCloseButton = document.querySelector("#menuCloseButton");
const menuOpenButton = document.querySelector("#menuOpenButton");
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("showMobileMenu");
});

navLink.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("showMobileMenu");
  });
});

menuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("showMobileMenu");
});

// Initialize Swiper

const swiper = new Swiper(".sliderWrapper", {
  // Optional parameters
  grabCursor: true,
  loop: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
