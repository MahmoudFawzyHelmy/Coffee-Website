const menuCloseButton = document.querySelector("#menuCloseButton");
const menuOpenButton = document.querySelector("#menuOpenButton");
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("showMobileMenu");
});

menuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("showMobileMenu");
});
