/* ==========================================================================
   MASCOCO — interacciones del sitio
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ NAV */
  var nav = document.getElementById('nav');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');

  function onScroll() {
    nav.classList.toggle('is-stuck', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });

  /* ------------------------------------------------------------ SCROLLSPY */
  var spyLinks = Array.prototype.slice.call(
    navLinks.querySelectorAll('a[href^="#"]:not(.nav__cta)')
  );
  var spyTargets = spyLinks
    .map(function (a) {
      var el = document.querySelector(a.getAttribute('href'));
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  if (spyTargets.length) {
    // La sección activa es la última cuyo tope ya pasó la línea media de la
    // pantalla. Si todavía estamos arriba de la primera, no se marca ninguna.
    var spyTicking = false;

    function updateSpy() {
      spyTicking = false;
      var linea = window.scrollY + window.innerHeight * 0.4;
      var activo = null;

      spyTargets.forEach(function (t) {
        if (t.el.offsetTop <= linea) activo = t.link;
      });

      // Al final de la página, la última sección manda
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        activo = spyTargets[spyTargets.length - 1].link;
      }

      spyLinks.forEach(function (l) { l.classList.toggle('is-active', l === activo); });
    }

    window.addEventListener('scroll', function () {
      if (spyTicking) return;
      spyTicking = true;
      window.requestAnimationFrame(updateSpy);
    }, { passive: true });

    window.addEventListener('resize', updateSpy);
    updateSpy();
  }

  /* ------------------------------------------------------------ REVEAL */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    // Escalona la aparición de los hermanos de una misma grilla
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.filter.call(
            el.parentElement.children,
            function (c) { return c.classList.contains('reveal'); }
          );
          var i = siblings.indexOf(el);
          el.style.setProperty('--d', Math.min(i, 8) * 70 + 'ms');
          el.classList.add('is-in');
          obs.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------ PASOS (acordeón) */
  var pasos = document.getElementById('pasos');
  if (pasos) {
    pasos.addEventListener('click', function (e) {
      var head = e.target.closest('.paso__head');
      if (!head) return;

      var isOpen = head.getAttribute('aria-expanded') === 'true';

      // Un solo paso abierto por vez
      pasos.querySelectorAll('.paso__head[aria-expanded="true"]').forEach(function (h) {
        h.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) head.setAttribute('aria-expanded', 'true');
    });
  }

  /* ------------------------------------------------------------ TRABAJOS */
  // Cada tarjeta con data-video (ID de YouTube) inserta el reproductor al hacer clic.
  var grid = document.getElementById('trabajos-grid');
  if (grid) {
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.trabajo');
      if (!card) return;

      var id = card.getAttribute('data-video');
      if (!id) return; // placeholder sin video cargado todavía

      // YouTube rechaza el reproductor incrustado (error 153) cuando la página
      // se abre como archivo (file://) porque no hay dirección web de origen.
      // En ese caso se abre el video en YouTube. Publicado en https funciona normal.
      if (location.protocol === 'file:') {
        window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(id), '_blank', 'noopener');
        return;
      }

      var media = card.querySelector('.trabajo__media');
      if (!media || media.querySelector('iframe')) return;

      var titulo = card.querySelector('.trabajo__tit');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.title = titulo ? titulo.textContent : 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.style.cssText = 'width:100%;height:100%;border:0;';
      media.innerHTML = '';
      media.appendChild(iframe);
    });
  }

  /* ------------------------------------------------------------ FORMULARIO */
  // Envío POST a FormSubmit. Requiere activar el destinatario por email.
  // Conserva la validación nativa cuando JavaScript no está disponible.
  var form = document.getElementById('formContacto');
  var estado = document.getElementById('formEstado');

  if (form) {
    form.noValidate = true;
    form.addEventListener('submit', function (e) {
      estado.classList.remove('is-error');

      var campos = form.querySelectorAll('input, textarea');
      var primerError = null;

      campos.forEach(function (campo) {
        var invalido = !campo.checkValidity();
        campo.setAttribute('aria-invalid', String(invalido));
        if (invalido && !primerError) primerError = campo;
      });

      if (primerError) {
        e.preventDefault();
        estado.textContent = 'Revisá los campos marcados antes de enviar.';
        estado.classList.add('is-error');
        primerError.focus();
        return;
      }

      // El navegador envía los datos y FormSubmit muestra la verificación y
      // el resultado. No se anuncia éxito antes de recibirlo del servicio.
      estado.textContent = 'Continuando al envío seguro…';
    });
  }

  /* ------------------------------------------------------------ AÑO */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
