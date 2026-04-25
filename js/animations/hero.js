export function heroAnimation() {
  gsap.timeline({ delay: 0.5 })
    .from('.hero-eyebrow', { y: 30, opacity: 0, duration: .7, ease: 'power3.out' })
    .from('.hero-title', { y: 50, opacity: 0, duration: .8, ease: 'power3.out' }, '-=.4')
    .from('.hero-desc', { y: 30, opacity: 0, duration: .6, ease: 'power3.out' }, '-=.4')
    .from('.btn-hero, .btn-hero-outline', { y: 20, opacity: 0, duration: .5, stagger: .1, ease: 'power2.out' }, '-=.3')
    .from('.hero-yellow-block', { scaleX: 0, transformOrigin: 'right', duration: .9, ease: 'power4.out' }, '-=1.2');
}