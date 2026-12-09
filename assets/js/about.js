export function initAboutCarousel() {
    const slides = [...document.querySelectorAll(".about-image-slide")];
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeIndex = slides.findIndex(slide => slide.classList.contains("is-active"));
    if (activeIndex < 0) activeIndex = 0;

    window.setInterval(() => {
        slides[activeIndex].classList.remove("is-active");
        slides[activeIndex].setAttribute("aria-hidden", "true");
        activeIndex = (activeIndex + 1) % slides.length;
        slides[activeIndex].classList.add("is-active");
        slides[activeIndex].removeAttribute("aria-hidden");
    }, 2500);
}
