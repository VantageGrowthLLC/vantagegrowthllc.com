// Package finder. This is the one place its prices live: change them here when the package cards change.
(function () {
  var PACKS = {
    foundation: { name: 'The Formation Lap', price: '$225 one-time launch price', fee: '$50' },
    partnership: { name: 'The Racing Line', price: '$150/mo for your first 6 months, then $400/mo', fee: '$40' },
    full: { name: 'Pole Vantage', price: '$200/mo for your first 6 months, then $550/mo', fee: '$25' }
  };
  var ASK = [
    ['need', 'What do you need?', [['site', 'Website'], ['monthly', 'Website + monthly help']]],
    ['track', 'Where do you want the help?', [['marketing', 'Marketing'], ['finance', 'Finance'], ['both', 'Both']]],
    ['often', 'Will your website change often?', [['no', 'Rarely'], ['yes', 'Most months']]]
  ];
  var calm = matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.finder').forEach(function (box) {
    var section = box.closest('section'), pick = {}, timer = 0;
    box.innerHTML = '<div class="fq">' + ASK.map(function (q) {
      return '<fieldset data-q="' + q[0] + '"><legend>' + q[1] + '</legend><div class="opts">' + q[2].map(function (o) {
        return '<button type="button" data-v="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>';
      }).join('') + '</div></fieldset>';
    }).join('') + '</div><div class="fr"><div class="lamps" role="img" aria-label="Start lights: 0 of 3 on">' +
      '<span class="lamp"><i class="red"></i><i class="go"></i></span>'.repeat(3) + '</div><p class="say" aria-live="polite">Answer all three and the lights go green.</p></div>';
    var lamps = box.querySelectorAll('.lamp'), say = box.querySelector('.say'), panel = box.querySelector('.lamps');
    var cards = section.querySelectorAll('[data-pack]');

    // The full cards already have a "feat" look, so the match borrows it. The small phone rows only use "lit".
    function light(pack) {
      cards.forEach(function (c) {
        var mine = c.dataset.pack === pack, big = c.classList.contains('pkg');
        c.classList.toggle('lit', mine);
        if (!big) return;
        var hot = pack ? mine : c.dataset.pack === 'full', btn = c.querySelector('.btn'), flag = c.querySelector('.flag');
        c.classList.toggle('feat', hot);
        btn.classList.toggle('btn-primary', hot); btn.classList.toggle('btn-dark', !hot);
        if (mine && !flag) { flag = document.createElement('div'); flag.className = 'flag'; c.prepend(flag); }
        if (flag) { if (mine) flag.textContent = 'Your fit'; else if (c.dataset.pack === 'full') flag.textContent = 'Best value'; else flag.remove(); }
      });
    }

    function update() {
      var site = pick.need === 'site';
      var n = (pick.need ? 1 : 0) + (pick.track || site ? 1 : 0) + (pick.often ? 1 : 0);
      box.querySelector('[data-q=track]').disabled = site;
      box.querySelectorAll('.opts button').forEach(function (b) { b.setAttribute('aria-pressed', pick[b.closest('fieldset').dataset.q] === b.dataset.v); });
      clearTimeout(timer);
      lamps.forEach(function (l, i) { l.classList.toggle('on', i < n); });
      if (n < 3) {
        panel.classList.remove('green'); light(null);
        panel.setAttribute('aria-label', 'Start lights: ' + n + ' of 3 on');
        say.textContent = ['Answer all three and the lights go green.', 'One light on, two to go.', 'Two lights on, one to go.'][n];
        return;
      }
      var id = site ? 'foundation' : pick.track === 'both' ? 'full' : 'partnership', p = PACKS[id];
      timer = setTimeout(function () {
        panel.classList.add('green'); lamps.forEach(function (l) { l.classList.remove('on'); });
        panel.setAttribute('aria-label', 'Start lights: all green');
        light(id);
        say.textContent = 'Your fit: ' + p.name + (id === 'partnership' ? ', ' + pick.track + ' track' : '') + '. ' + p.price + '. ' +
          (pick.often === 'yes' ? 'Plus ' + p.fee + ' in each month we update your site. ' : 'No update fee in months nothing changes. ');
        var a = document.createElement('a'); a.href = 'checkout.html?package=' + id; a.textContent = 'Get started'; say.append(a);
      }, calm.matches || panel.classList.contains('green') ? 0 : 650);
    }

    box.addEventListener('click', function (e) {
      var b = e.target.closest('.opts button'); if (!b) return;
      pick[b.closest('fieldset').dataset.q] = b.dataset.v; update();
    });
  });
})();
