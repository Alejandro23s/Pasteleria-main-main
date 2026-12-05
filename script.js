// ── AÑO EN EL FOOTER ──
document.getElementById('footer-year').textContent =
  '© ' + new Date().getFullYear() + ' DulceMom. Todos los derechos reservados.';

// ── HEADER STICKY ──
window.addEventListener('scroll', function () {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
});

// ── MENÚ MÓVIL ──
function toggleMenu() {
  var nav      = document.getElementById('nav-mobile');
  var iconMenu  = document.getElementById('icon-menu');
  var iconClose = document.getElementById('icon-close');
  var isOpen   = nav.classList.toggle('open');

  iconMenu.style.display  = isOpen ? 'none'  : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
}

// ── SCROLL SUAVE ──
function scrollTo(id) {
  // Cerrar menú móvil si está abierto
  document.getElementById('nav-mobile').classList.remove('open');
  document.getElementById('icon-menu').style.display  = 'block';
  document.getElementById('icon-close').style.display = 'none';

  if (id === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  var el = document.getElementById(id);
  if (!el) return;

  var offset = 80;
  var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top: top, behavior: 'smooth' });
}

// ── ANIMACIÓN AL HACER SCROLL (REVEAL) ──
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function (el) {
  observer.observe(el);
});


/* ==========================================
   DULCEMOM - SCROLL PRODUCT SHOWCASE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const section = document.querySelector(".cake-experience");

  if (!section) return;

  const combos = document.querySelectorAll(".cake-combo");
  const information = document.querySelectorAll(".cake-info");

  const progressFill = document.querySelector(".cake-track-fill");
  const currentNumber = document.querySelector(".cake-current");

  const total = combos.length;

  if (!total) return;

  let ticking = false;
  let activeIndex = -1;

  function updateShowcase() {

    const rect = section.getBoundingClientRect();

    const maxScroll =
      section.offsetHeight - window.innerHeight;

    const distance = Math.max(
      0,
      Math.min(-rect.top, maxScroll)
    );

    const percentage = maxScroll > 0
      ? distance / maxScroll
      : 0;

    // Recorrido entre los tres productos: 0, 1 y 2
    const progress = percentage * (total - 1);

    // Mover cada conjunto completo
    combos.forEach((combo, index) => {

      
    
    const offset = index - progress;

    const distanceFromCenter = Math.abs(offset);

    // Escala más discreta
    const scale = 1 - Math.min(
      distanceFromCenter * 0.08,
      0.12
    );

    // Desvanecimiento progresivo
    const opacity = Math.max(
      0,
      Math.min(1, 1.15 - distanceFromCenter * 1.15)
    );

    combo.style.transform =
      `translate3d(${offset * 105}%, 0, 0) scale(${scale})`;

    combo.style.opacity = opacity;

    combo.style.zIndex =
      Math.round(100 - distanceFromCenter);


      combo.style.transform =
        `translate3d(${offset * 110}%, 0, 0) scale(${scale})`;

      combo.style.opacity = opacity;

      combo.style.zIndex =
        Math.round(100 - distanceFromCenter);

    });

    // Cambiar información al llegar al siguiente producto
    const index = Math.min(
      total - 1,
      Math.round(progress)
    );

    if (index !== activeIndex) {

      activeIndex = index;

      information.forEach((item, i) => {
        item.classList.toggle("active", i === index);
      });

      if (currentNumber) {
        currentNumber.textContent =
          `0${index + 1}`;
      }

    }

    // Barra de progreso
    if (progressFill) {
      progressFill.style.width =
        `${((progress + 1) / total) * 100}%`;
    }

    ticking = false;
  }

  function requestUpdate() {

    if (!ticking) {
      requestAnimationFrame(updateShowcase);
      ticking = true;
    }

  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestUpdate);

  updateShowcase();

});
