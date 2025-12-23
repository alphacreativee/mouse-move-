document.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const hoverItems = gsap.utils.toArray(".hover-item");
  const thumbnails = gsap.utils.toArray(".thumnail-item");
  const hoverThumbnail = document.querySelector(".hover-thumbnail");
  const hoverContainer = document.querySelector(".hover-list");

  gsap.set(hoverThumbnail, { xPercent: -50, yPercent: -50, scale: 0 });
  const xTo = gsap.quickTo(hoverThumbnail, "x", {
    duration: 0.4,
    ease: "power3.out",
  });
  const yTo = gsap.quickTo(hoverThumbnail, "y", {
    duration: 0.4,
    ease: "power3.out",
  });

  hoverContainer.addEventListener("mousemove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  });
  hoverContainer.addEventListener("mouseleave", () => {
    gsap.to(hoverThumbnail, {
      scale: 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
  hoverItems.forEach((project, index) => {
    project.addEventListener("mouseenter", () => {
      gsap.to(hoverThumbnail, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(thumbnails, {
        yPercent: -100 * index,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  });
});
