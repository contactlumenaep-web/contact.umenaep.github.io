var LINKS = { p72: "https://mwddeqcm.mychariow.shop/prd_mr8k81zz?draft=true", pm: "https://mwddeqcm.mychariow.shop/prd_jtk0dhif?draft=true", pc: "https://mwddeqcm.mychariow.shop/prd_t2kl9229?draft=true" };
var MAIL = "contact.lumenaep@gmail.com";
var SUBJECT = { p72: "Pack 72 h", pm: "Pack Mensuel", pc: "Pack Complet" };
var buttons = document.querySelectorAll("[data-pack]");
for (var i = 0; i < buttons.length; i++) {
  var key = buttons[i].getAttribute("data-pack");
  if (LINKS[key]) {
    buttons[i].href = LINKS[key];
    buttons[i].target = "_blank";
    buttons[i].rel = "noopener";
  } else {
    buttons[i].href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("LUMENA — " + SUBJECT[key]);
  }
}

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var header = document.querySelector('header');
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);
  var links = document.querySelectorAll('nav a');
  var ids = ['guide', 'packs', 'etapes', 'faq', 'rdv', 'contact'];
  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var max = root.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    header.classList.toggle('scrolled', y > 8);
    if (!reduce) { root.style.setProperty('--p', y); }
    var current = '';
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.getBoundingClientRect().top <= 140) { current = ids[i]; }
    }
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle('active', links[j].getAttribute('href') === '#' + current);
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  function countUp(el) {
    if (!el) { return; }
    var node = el.firstChild;
    if (!node || node.nodeType !== 3) { return; }
    var original = node.nodeValue;
    var target = parseInt(original.replace(/[^0-9]/g, ''), 10);
    if (!target) { return; }
    var start = null;
    function step(t) {
      if (start === null) { start = t; }
      var k = Math.min(1, (t - start) / 1000);
      var eased = 1 - Math.pow(1 - k, 3);
      node.nodeValue = Math.round(target * eased).toLocaleString('fr-FR') + ' ';
      if (k < 1) { window.requestAnimationFrame(step); } else { node.nodeValue = original; }
    }
    window.requestAnimationFrame(step);
  }

  if (!reduce && 'IntersectionObserver' in window) {
    var items = document.querySelectorAll('.card, .steps li, details, section h2, section .lead, .contact .wrap > *');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        var el = en.target;
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(function () {
          el.classList.remove('reveal', 'in');
          el.style.transitionDelay = '';
        }, 1100);
        if (el.classList.contains('card')) { countUp(el.querySelector('.price')); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    for (var n = 0; n < items.length; n++) {
      var item = items[n];
      var idx = Array.prototype.indexOf.call(item.parentNode.children, item);
      item.classList.add('reveal');
      item.style.transitionDelay = (Math.min(idx, 4) * 90) + 'ms';
      io.observe(item);
    }
  }
})();
