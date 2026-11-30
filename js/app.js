/* =====================================================================
   Marco Andrade — Portfólio
   JS mínimo, sem dependências: menu, scroll-spy, revelação,
   animação dos gráficos, glifos do método e contagem dos números.
   ===================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    var btn = document.getElementById('nav-toggle');
    var menu = document.getElementById('menu');
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    }

    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && !menu.hidden) setOpen(false);
    });
  }

  /* ---------- Scroll-spy na navegação ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var link = map[entry.target.id];
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- Revelação + gráficos ---------- */
  function initReveal() {
    var revealTargets = document.querySelectorAll('.section__head, .frag, .about__text, .facts, .skills__col, .job, .posts li, .contact__lede, .contact__mail');
    var animTargets = document.querySelectorAll('.chart, .flow, .venn, .gantt');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      animTargets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    revealTargets.forEach(function (el) { el.classList.add('reveal'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(function (el) { io.observe(el); });
    animTargets.forEach(function (el) { io.observe(el); });

    // Ao abrir um case, os gráficos internos ficam visíveis e passam a ser observados normalmente.
    document.querySelectorAll('details.case').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        d.querySelectorAll('.chart').forEach(function (c) {
          c.classList.remove('is-in');
          io.observe(c);
        });
      });
    });
  }

  /* ---------- Abrir case pelo link (#case-churn etc.) ---------- */
  function initCaseHash() {
    function openFromHash() {
      var id = location.hash.slice(1);
      if (!id) return;
      var el = document.getElementById(id);
      if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }

  /* ---------- Contagem dos números do ticker ---------- */
  function initCounters() {
    var nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length || reduceMotion || !('IntersectionObserver' in window)) return;
    var fmt = new Intl.NumberFormat('pt-BR');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var start = performance.now();
        var dur = 1400;
        (function tick(now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 4);
          el.textContent = fmt.format(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        })(start);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });

    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Glifos do método: do ruído à decisão ---------- */
  function initGlyphs() {
    var NS = 'http://www.w3.org/2000/svg';
    function el(name, attrs) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }
    // Pseudoaleatório determinístico: o desenho é sempre o mesmo.
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }

    var draw = {
      dados: function (svg) {            // nuvem desordenada
        for (var i = 0; i < 22; i++) svg.appendChild(el('circle', { cx: 6 + rnd() * 52, cy: 6 + rnd() * 52, r: 1.8, class: 'glyph-dot' }));
      },
      padroes: function (svg) {          // pontos se alinhando em tendência
        for (var i = 0; i < 12; i++) {
          var x = 6 + i * 4.6;
          svg.appendChild(el('circle', { cx: x, cy: 54 - i * 3.6 + (rnd() - .5) * 8, r: 1.8, class: 'glyph-dot' }));
        }
        svg.appendChild(el('line', { x1: 4, y1: 58, x2: 60, y2: 12, class: 'glyph-line' }));
      },
      comportamento: function (svg) {    // dois grupos (segmentos)
        for (var i = 0; i < 10; i++) svg.appendChild(el('circle', { cx: 18 + (rnd() - .5) * 18, cy: 22 + (rnd() - .5) * 18, r: 1.8, class: 'glyph-dot' }));
        for (var j = 0; j < 10; j++) svg.appendChild(el('circle', { cx: 44 + (rnd() - .5) * 18, cy: 44 + (rnd() - .5) * 18, r: 1.8, class: 'glyph-dot glyph-dot--hi' }));
        svg.appendChild(el('circle', { cx: 18, cy: 22, r: 14, class: 'glyph-line' }));
        svg.appendChild(el('circle', { cx: 44, cy: 44, r: 14, class: 'glyph-line' }));
      },
      hipoteses: function (svg) {        // caminhos possíveis
        svg.appendChild(el('path', { d: 'M6 32 C 24 32, 30 10, 58 10', class: 'glyph-line' }));
        svg.appendChild(el('path', { d: 'M6 32 L 58 32', class: 'glyph-line glyph-line--hi' }));
        svg.appendChild(el('path', { d: 'M6 32 C 24 32, 30 54, 58 54', class: 'glyph-line' }));
        svg.appendChild(el('circle', { cx: 6, cy: 32, r: 3.5, class: 'glyph-dot' }));
      },
      insights: function (svg) {         // um ponto que se destaca
        for (var x = 0; x < 5; x++) for (var y = 0; y < 5; y++) {
          var hi = x === 3 && y === 1;
          svg.appendChild(el('circle', { cx: 8 + x * 12, cy: 8 + y * 12, r: hi ? 5 : 1.8, class: hi ? 'glyph-dot glyph-dot--hi' : 'glyph-dot' }));
        }
      },
      decisoes: function (svg) {         // direção
        svg.appendChild(el('line', { x1: 6, y1: 32, x2: 54, y2: 32, class: 'glyph-line glyph-line--hi' }));
        svg.appendChild(el('path', { d: 'M40 18 L 56 32 L 40 46', class: 'glyph-line glyph-line--hi' }));
      }
    };

    document.querySelectorAll('[data-glyph]').forEach(function (svg) {
      var fn = draw[svg.getAttribute('data-glyph')];
      if (fn) fn(svg);
    });
  }

  /* ---------- Mural: alternar mural/lista ---------- */
  function initMural() {
    var board = document.getElementById('mural-board');
    var btns = document.querySelectorAll('.mural-bar__btn');
    if (!board || !btns.length) return;

    // Masonry: cada fragmento ocupa tantas linhas de 4px quanto sua altura.
    function layout() {
      if (board.getAttribute('data-view') !== 'mural') return;
      var gap = parseFloat(getComputedStyle(board.querySelector('.frag')).marginBottom) || 0;
      board.querySelectorAll('.frag').forEach(function (f) {
        f.style.gridRow = '';
        f.style.gridRow = 'span ' + Math.ceil((f.offsetHeight + gap) / 4);
      });
    }
    layout();
    window.addEventListener('load', layout);
    window.addEventListener('resize', function () { clearTimeout(board._t); board._t = setTimeout(layout, 120); });
    board.querySelectorAll('img').forEach(function (img) { if (!img.complete) img.addEventListener('load', layout); });

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        board.setAttribute('data-view', b.getAttribute('data-view'));
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        layout();
      });
    });
  }

  function init() {
    initMural();
    initMenu();
    initGlyphs();
    initScrollSpy();
    initReveal();
    initCounters();
    initCaseHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
