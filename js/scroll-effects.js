/* Pixel Labs: scroll effects for secondary pages
   Same system as the home page: Lenis smooth scroll + GSAP ScrollTrigger reveals.
   If the libraries fail to load, content simply stays visible. */
(function () {
  if (!window.gsap || !window.ScrollTrigger || !window.Lenis) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.5,
    syncTouch: true
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* Header gains a soft shadow once the page scrolls */
  const header = document.querySelector("header");
  if (header) {
    lenis.on("scroll", ({ scroll }) => {
      header.classList.toggle("is-scrolled", scroll > 40);
    });
  }

  /* Smooth in-page anchor links */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) {
        e.preventDefault();
        lenis.scrollTo(t, { offset: -80, duration: 1.2 });
      }
    });
  });

  /* Hero block: reveal on load */
  gsap.from("main > .crumbs, main > h1, main > .lead", {
    opacity: 0,
    y: 40,
    duration: 1.2,
    ease: "power4.out",
    stagger: 0.12
  });

  /* Everything else: reveal when it scrolls into view */
  const blocks = gsap.utils.toArray(
    "main > h2, main > h3, main > p:not(.crumbs):not(.lead), main > ul, main > ol, main > table, main > details, main > .cta"
  );
  blocks.forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
