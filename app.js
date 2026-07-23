const hamburgerBtn = document.querySelector(".hamburger-btn");
const mobileNav = document.querySelector(".mobile-nav");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");
hamburgerBtn.addEventListener("click", (e) => {
  mobileNav.classList.toggle("hidden");
  iconClose.classList.toggle("hidden");
  iconOpen.classList.toggle("hidden");
});
