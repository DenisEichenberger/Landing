export function fadeAnimations() {
  const fadeConfigs = [
    { selector: '.fade-up', x: 0, y: 40 },
    { selector: '.fade-left', x: -50, y: 0 },
    { selector: '.fade-right', x: 50, y: 0 }
  ];

  fadeConfigs.forEach(cfg => {
    document.querySelectorAll(cfg.selector).forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el },
        x: cfg.x,
        y: cfg.y,
        opacity: 0,
        duration: .7,
        ease: 'power3.out'
      });
    });
  });
}