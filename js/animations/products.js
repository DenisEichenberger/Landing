export function productAnimations() {
  gsap.utils.toArray('.product-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 92%' },
      y: 50,
      opacity: 0,
      duration: .6,
      delay: (i % 4) * .1,
      ease: 'power3.out'
    });
  });
}