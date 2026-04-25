export function initGSAP() {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.defaults({
    toggleActions: "play none none reverse",
    start: "top 88%"
  });
}