export function initCounters() {
  const counters = document.querySelectorAll('.counter-num');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const dur = 1800;
    const start = performance.now();

    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(t * target).toLocaleString('es-AR');
      if (t < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: .5 });

  counters.forEach(c => observer.observe(c));
}