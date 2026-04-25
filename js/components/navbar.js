export function initNavbar() {
  document.querySelectorAll('.dropdown-toggle').forEach(el => {
    el.addEventListener('click', function(e) {
      if (window.innerWidth < 992) {
        e.preventDefault();
        this.nextElementSibling.classList.toggle('show');
      }
    });
  });
}