const hamburgerBtn = document.querySelector(".hamburger-btn");
const mobileNav = document.querySelector(".mobile-nav");
hamburgerBtn.addEventListener("click", (e) => {
  mobileNav.classList.toggle("invisible");
  mobileNav.classList.toggle("opacity-0");
  mobileNav.classList.toggle("h-0");
  mobileNav.classList.toggle("h-[19.25rem]");
  hamburgerBtn.classList.toggle("is-open");
});
