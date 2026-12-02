/* Dados de contato usados por "Salvar contato" e "Compartilhar". */
var CFG = {
  nome: 'Dra. Vânia Almeida',
  shareText: 'Dra. Vânia Almeida · Estética avançada em João Pessoa',
  vcard: {
    nome: 'Dra. Vânia Almeida', tel: '558381825128', url: 'https://www.instagram.com/vaniaalmeida.esteta',
    endereco: 'Rua Emídio Marques do Vale, 149 - Ernesto Geisel', cidade: 'João Pessoa',
    nota: 'Enfermeira esteta • Estética avançada', arquivo: 'dra-vania-almeida'
  }
};

/* Comportamento da página. Cada bloco só roda se o elemento existir. */
(function () {
  'use strict';
  var D = document, B = D.body;
  B.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var editorial = B.classList.contains('motion-editorial');

  /* subtítulo palavra por palavra */
  if (editorial) D.querySelectorAll('[data-split]').forEach(function (el) {
    var t = el.textContent.trim(); el.setAttribute('aria-label', t);
    el.innerHTML = t.split(/\s+/).map(function (w, i) { return '<span class="w" aria-hidden="true" style="--wi:' + i + '"><span>' + w + '</span></span>'; }).join(' ');
  });
  D.querySelectorAll('.chips li').forEach(function (li, i) { li.style.setProperty('--i', i); });

  /* revelação ao rolar */
  var rvs = [].slice.call(D.querySelectorAll('.rv'));
  D.querySelectorAll('[data-stagger]').forEach(function (g) { [].forEach.call(g.querySelectorAll('.rv'), function (el, i) { el.style.setProperty('--i', i % 6); }); });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else rvs.forEach(function (el) { el.classList.add('in'); });

  /* botão flutuante: aparece depois do topo */
  var fab = D.getElementById('fab'), heroCta = D.querySelector('.ctas');
  if (fab) {
    var fabState = function () { fab.classList.toggle('in', !heroCta || heroCta.getBoundingClientRect().bottom < 0); };
    addEventListener('scroll', fabState, { passive: true }); fabState();
  }

  /* comparador antes/depois */
  function setPos(c, v) { c.style.setProperty('--pos', v + '%'); var r = c.querySelector('input'); if (r) r.value = Math.round(v); }
  function sweep(c) {
    if (reduce) { setPos(c, 50); return; }
    delete c.dataset.touched; setPos(c, 82);
    var t0 = null;
    function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
    function step(t) { if (c.dataset.touched) return; if (!t0) t0 = t; var p = Math.min((t - t0) / 2600, 1); setPos(c, 82 - 64 * ease(p)); if (p < 1) requestAnimationFrame(step); else back(); }
    function back() { var t1 = null; function st(t) { if (c.dataset.touched) return; if (!t1) t1 = t; var p = Math.min((t - t1) / 1100, 1); setPos(c, 18 + 32 * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(st); } requestAnimationFrame(st); }
    setTimeout(function () { requestAnimationFrame(step); }, 500);
  }
  D.querySelectorAll('.compare').forEach(function (c) {
    var r = c.querySelector('input');
    r.addEventListener('input', function () { c.dataset.touched = 1; c.style.setProperty('--pos', r.value + '%'); c.dispatchEvent(new CustomEvent('touched', { bubbles: true })); });
  });
  /* carrosséis */
  D.querySelectorAll('.show').forEach(function (show) {
    var stage = show.querySelector('.stage'), slides = [].slice.call(stage.querySelectorAll('.slide')), dotsBox = show.querySelector('.dots');
    var i = -1, timer = null, touched = false, started = false, T = Number(show.dataset.interval) || 6000;
    dotsBox.style.setProperty('--t', T + 'ms');
    if (slides.length < 2) show.querySelector('.ctrl').hidden = true;
    var dots = slides.map(function (s, n) {
      var b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Foto ' + (n + 1) + ' de ' + slides.length);
      b.addEventListener('click', function () { go(n, true); }); dotsBox.appendChild(b); return b;
    });
    function stop() { clearInterval(timer); timer = null; }
    function hold() { touched = true; stop(); dotsBox.classList.add('hold'); }
    function play() { stop(); if (touched || reduce || slides.length < 2) return; timer = setInterval(function () { go(i + 1); }, T); }
    function go(n, manual) {
      i = (n + slides.length) % slides.length;
      var d = dots[i]; d.classList.remove('on'); void d.offsetWidth;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); var r = s.querySelector('input'); if (r) r.tabIndex = k === i ? 0 : -1; });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      var c = slides[i].querySelector('.compare'); if (c) sweep(c);
      if (manual) hold(); else play();
    }
    stage.addEventListener('touched', hold);
    if (reduce) dotsBox.classList.add('hold');
    show.querySelectorAll('.arrow').forEach(function (b) { b.addEventListener('click', function () { go(i + Number(b.dataset.dir), true); }); });
    var sx = null;
    stage.addEventListener('touchstart', function (e) { if (e.target.tagName !== 'INPUT') sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1), true); });
    function start() { if (!started) { started = true; go(0); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) start(); }); }, { threshold: .3 }).observe(stage);
    else start();
    D.addEventListener('visibilitychange', function () { if (D.hidden) stop(); else if (started) play(); });
  });

  /* salvar contato e compartilhar */
  var toast = D.getElementById('toast'), tt;
  function say(t) { if (!toast) return; toast.textContent = t; toast.classList.add('in'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('in'); }, 2600); }
  D.querySelectorAll('[data-vcard]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = CFG.vcard || {};
      var lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + v.nome, 'ORG:' + v.nome];
      if (v.tel) lines.push('TEL;TYPE=CELL:+' + v.tel);
      if (v.email) lines.push('EMAIL:' + v.email);
      if (v.url) lines.push('URL:' + v.url);
      if (v.cidade) lines.push('ADR;TYPE=WORK:;;' + (v.endereco || '') + ';' + v.cidade + ';;;Brasil');
      if (v.nota) lines.push('NOTE:' + v.nota);
      lines.push('END:VCARD');
      var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/vcard' })); a.download = (v.arquivo || 'contato') + '.vcf';
      D.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      say('Contato pronto para salvar');
    });
  });
  D.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = { title: CFG.nome || D.title, text: CFG.shareText || '', url: location.href };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { say('Link copiado'); }, function () { say(location.href); });
      else say(location.href);
    });
  });
})();

