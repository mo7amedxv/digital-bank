const hamburgerBtn = document.querySelector(".hamburger-btn");
const mobileNav = document.querySelector(".mobile-nav");
hamburgerBtn.addEventListener("click", (e) => {
  mobileNav.classList.toggle("invisible");
  mobileNav.classList.toggle("opacity-0");
  mobileNav.classList.toggle("h-0");
  mobileNav.classList.toggle("h-[19.25rem]");
  hamburgerBtn.classList.toggle("is-open");
});
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("is-visible");
        observer.unobserve(target);
        target.addEventListener("transitionend", function done(e) {
          if (e.target !== target || e.propertyName !== "opacity") return;
          target.classList.remove("reveal", "is-visible");
          target.removeEventListener("transitionend", done);
        });
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll(
      ".heading-container, .features .grid > div, .latest-articles h2, .card"
    )
    .forEach((el) => {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--delay", `${index * 100}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });
}
