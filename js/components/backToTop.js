export function initBackToTop() {
  const backBtn = document.querySelector('.back-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backBtn.classList.add('active');
    else backBtn.classList.remove('active');
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}