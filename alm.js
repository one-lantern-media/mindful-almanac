/* Mindful Almanac page tools: today's page, the home page, the journal's weekday, today's date on the month pages, one prompt at a time, breathe with it, the clearing pictures.
   GL drops data- labels, buttons and form fields, so every hook is a class on a plain span and build() makes the real controls. Safe to run again after each in-app page change. Saved lines stay on the reader's device. */
(function () {
  if (window.ALMTOOLS) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/alm\.js.*$/, ''), PROMPTS = ["Describe the first ten minutes of a day you'd be glad to repeat.", "What's a promise you've kept for years without noticing?", "Write down what you can see from where you're sitting, without fixing any of it.", "Who saves you a seat? When did you first notice?", "What's the smallest thing you own that you'd hate to lose?", "Describe yourself the way your favorite neighbor might.", "What animal, place or song has been good to you for years?", "Describe a friend's kitchen, car or bedroom floor in detail.", "What skill did you learn slowly? What were the early days like?", "What are you looking forward to that costs nothing?", "Describe a color you saw today so that someone who missed it could see it.", "Write a short, polite goodbye to something. Sign it.", "Describe someone you think of as steady. What do they refuse to do?", "Describe the air today as if it were a person who'd come to visit.", "Write down five tiny firsts you could have this week.", "What does rain sound like from your bed? Describe it without the word \"rain.\"", "Choose an object near you. Who made it, and what might their day have been like?", "What are you slowly getting better at? How would you know?", "Describe a window you loved. What was on the other side?", "Which chore do you find oddly satisfying? Why that one?", "Who celebrates you well? What do they do?", "Name five things within reach that make your life easier.", "What game did you make up as a kid? Explain the rules.", "Describe the view from a window where you used to live.", "Describe a meal, a room or a day with nothing missing.", "Where does the last light land in your home?", "What do people ask you for help with?", "What's the simplest meal that makes you happy?", "Who makes you braver just by asking?", "What's been the best ordinary day so far?", "Describe a day that ran like water.", "What body of water do you know best? Describe it to someone who's never been.", "Describe your laugh as if it were an animal.", "Write a list of things you won't do this week. Enjoy it.", "What was the best minute of today? Give it three sentences.", "Describe the slowest good day you can remember.", "What's the best thing you ever found by accident?", "Whose courage do you think of when you need some?", "What do your hands know how to do without your help?", "What sound, smell or taste would you put in a jar for winter?", "Describe your ideal ordinary Tuesday, hour by hour, with laundry in it.", "What could you teach a ten-year-old this afternoon?", "Describe your ideal place to work or think, down to the cup.", "What came up that you never planted?", "What could you do every day for ten years?", "Describe one tree you know. How is it doing this week?", "What has stayed the same through every move, job and haircut?", "Describe the sound of one particular door.", "Who listens to you best? How do you know they're listening?", "If you were packing one small bag for a month away, what would surprise people?", "Which place deserves your thanks? What did it see you through?", "Describe a lit window you've walked past. Who lives there?", "What's your job at a big dinner? Do you like it?", "Describe the best nap of your life.", "What do you have plenty of?", "Describe a room by candlelight that you remember.", "What do you admire that's plain?", "Describe snow, the sea or an elephant to someone who has never heard of it.", "Where in your home is it quietest? How often do you go there?", "What ordinary day would you live again exactly as it was?"];
  var WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var $ = function (s, r) { return (r || document).querySelector(s) }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)) };
  var hide = function (n, on) { n.classList.toggle('is-hidden', !!on) };
  function once(n) { if (!n || n.almDone) return false; n.almDone = 1; return true }

  /* Spans marked mk-button and mk-label become real buttons and checkboxes. */
  function build() {
    $$('.alm .mk-button').forEach(function (n) {
      var b = document.createElement('button'); b.type = 'button'; b.className = n.className.replace(/\bmk-button\s*/, '');
      while (n.firstChild) b.appendChild(n.firstChild); n.parentNode.replaceChild(b, n);
    });
    $$('.alm .ticks').forEach(function (u) {
      $$('li', u).forEach(function (li, i) {
        if ($('input', li)) return; var t = $('.mk-label', li) || li, l = document.createElement('label'), x = document.createElement('input');
        x.type = 'checkbox'; x.className = 't' + (i + 1); x.autocomplete = 'off'; l.appendChild(x);
        while (t.firstChild) l.appendChild(t.firstChild); if (t === li) li.appendChild(l); else li.replaceChild(l, t);
      });
    });
  }

  /* A still drawing becomes a live one, so its parts can move. If the file doesn't come, the still one stays. */
  function live(img, then) {
    if (!img || img.tagName !== 'IMG' || !once(img)) return;
    fetch(img.src.replace(/\/art\d+\//, '/live/')).then(function (r) { if (!r.ok) throw 0; return r.text() }).then(function (t) {
      var s = document.importNode(new DOMParser().parseFromString(t, 'image/svg+xml').documentElement, true); if (s.nodeName !== 'svg' || !img.parentNode) return;
      s.setAttribute('class', img.className); if (img.alt) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', img.alt) } else s.setAttribute('aria-hidden', 'true');
      img.parentNode.replaceChild(s, img); if (then) then(s);
    }).catch(function () {});
  }

  function journal() {
    if (!$('.js-now')) return; var id = WD[new Date().getDay()].toLowerCase();
    $$('.alm .day-' + id).forEach(function (el) { if (!once(el)) return; el.classList.add('now'); var t = $('.js-now', el); if (t) hide(t, 0) });
  }

  function monthDays() {
    if (!$('.js-md')) return; var d = new Date(), k = '.md-' + (d.getMonth() + 1) + '-' + d.getDate();
    $$('.mcal a').forEach(function (a) { var t = document.getElementById(a.getAttribute('href').split('#')[1]), l = t && $('.d', t); if (l && once(a)) a.setAttribute('aria-label', l.textContent) });
    $$('.alm ' + k).forEach(function (el) { if (!once(el)) return; el.classList.add('now'); var a = $('a', el), l = $('.d', el); if (a) a.setAttribute('aria-current', 'date'); if (l) l.textContent += ', today' });
  }

  function writing() {
    var box = $('.js-prompts'); if (!once(box)) return; var q = $('.js-q', box), b = $('.js-next', box), left = []; if (!q || !b) return;
    hide(b, 0); b.addEventListener('click', function () {
      if (!left.length) { left = PROMPTS.filter(function (p) { return p !== q.textContent }); for (var i = left.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = left[i]; left[i] = left[j]; left[j] = t } }
      q.textContent = left.pop();
    });
  }

  function breath() {
    $$('.js-breath').forEach(function (box) {
      if (!once(box)) return; var b = $('.js-breathe', box), cue = $('.js-cue', box), n = 0, on = false, timer; if (!b || !cue) return; live($('.bring', box));
      function look(c) { box.classList.remove('in', 'out'); if (c) box.classList.add(c) }
      function stop(msg) { clearTimeout(timer); on = false; n = 0; look(); cue.textContent = msg; b.textContent = 'Breathe with it' }
      function step(inn) {
        if (!box.isConnected) return; if (inn && n === 5) return stop("That's five rounds."); if (inn) n++;
        look(inn ? 'in' : 'out'); cue.textContent = inn ? 'Breathe in' : 'Let it go slowly'; timer = setTimeout(function () { step(!inn) }, inn ? 4000 : 6000);
      }
      b.addEventListener('click', function () { if (on) return stop('Four in, six out'); on = true; b.textContent = 'Stop'; step(true) });
    });
  }

  function clearing() {
    $$('.alm.p-minimalism .pcard').forEach(function (c) {
      if (!$('.ticks', c) || !once(c)) return; live($('.pplan img', c));
    });
  }

  var months = {};
  function month(m) { return months[m] || (months[m] = fetch(BASE + 'today/' + (m < 9 ? '0' : '') + (m + 1) + '.json').then(function (r) { if (!r.ok) throw 0; return r.json() }).catch(function (e) { months[m] = null; throw e })) }
  var put = function (k, v) { $$('.js-' + k).forEach(function (n) { n.textContent = v }) };
  function fill(d, t, i) {     /* one day's words, on Today and on the home page */
    put('num', d.getDate()); put('mon', MO[d.getMonth()]); put('wd', WD[d.getDay()]); put('theme', t.title); put('line', t.lines[i]); put('line2', t.lines[i + 7]); put('prompt', t.prompts[i]);
    put('ptitle', t.practice.title); put('pmin', t.practice.minutes + ' minutes'); put('pafter', t.practice.after);
    var ol = $('.js-steps'); if (ol) ol.textContent = ''; if (ol) t.practice.steps.forEach(function (s) { var li = document.createElement('li'), b = document.createElement('b'); b.textContent = s.minutes + ' min'; li.append(b, ' ' + s.text); ol.append(li) });
    put('ctitle', t.center.title); put('cstart', t.center.start); put('cagain', t.center.again); put('cdeeper', t.center.deeper); put('rtitle', t.room.title); put('rtext', t.room.text); put('rnote', t.room.note); put('off', t.offline);
    $$('.js-seal').forEach(function (x) { hide(x, !t.room.seal) }); $$('.js-rsrc').forEach(function (x) { hide(x, !t.source); if (t.source) x.href = t.source });
  }
  /* GL turns pop-ups and open-close lists into plain boxes; this makes them real again. */
  function swap(n, tag) { if (n.tagName === tag.toUpperCase()) return n; var g = document.createElement(tag); g.className = n.className; while (n.firstChild) g.appendChild(n.firstChild); n.parentNode.replaceChild(g, n); return g }
  function today() {
    var page = $('.js-today'); if (!once(page)) return;
    var KEY = 'alm-saved-lines', now = new Date(), day = new Date(now.getFullYear(), now.getMonth(), now.getDate()), line = '', want = 0;
    var get = function () { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch (e) { return [] } };
    var move = function (n) { return new Date(day.getFullYear(), day.getMonth(), day.getDate() + n) }, name = function (d) { return MO[d.getMonth()] + ' ' + d.getDate() };
    var el = function (s) { return $(s) || document.createElement('button') };     /* a stand-in, so one missing part can't stop the page */
    var status = el('.js-status'), save = el('.js-save'), prev = el('.js-prev'), next = el('.js-next');
    var ready = function () { $$('.js-today').forEach(function (n) { n.classList.add('ready') }) }, label = function () { save.textContent = get().indexOf(line) < 0 ? 'Save this line' : 'Remove saved line' };
    function show(d, speak) {
      var mine = ++want;
      return month(d.getMonth()).then(function (T) {
        if (mine !== want) return; var n = d.getDate(), t = T.filter(function (x) { return n >= x.days[0] && n <= x.days[1] })[0], i = n - t.days[0]; day = d; line = t.lines[i];
        fill(d, t, i);
        prev.disabled = next.disabled = false; prev.textContent = name(move(-1)); next.textContent = name(move(1)); status.textContent = ''; label(); ready();
        if (speak) el('.js-live').textContent = name(d) + '. ' + t.title + '. ' + line;
      });
    }
    function go(n) { return function () { show(move(n), 1).catch(function () { status.textContent = "That day didn't load. Check your connection and try again." }) } }
    prev.addEventListener('click', go(-1)); next.addEventListener('click', go(1)); el('.js-print').addEventListener('click', function () { window.print() });
    save.addEventListener('click', function () {
      var a = get(), i = a.indexOf(line), msg; if (i < 0) { a.push(line); msg = 'Saved on this device only. Clearing your browser erases it.' } else { a.splice(i, 1); msg = 'Removed.' }
      try { localStorage.setItem(KEY, JSON.stringify(a)) } catch (e) { msg = 'This browser blocks saving. You can print the page instead.' } label(); status.textContent = msg;
    });
    var n = $('.js-night'); if (n) {
      var g = swap(n, 'dialog'); var h = $('h2', g); if (h) { h.id = h.id || 'nt'; g.setAttribute('aria-labelledby', h.id) }
      el('.js-finish').addEventListener('click', function () { g.showModal() }); var w = $('.js-wake', g); if (w) w.addEventListener('click', function () { g.close() });
    }
    var status0 = "Today's page didn't load, so this is January 1. Reload the page to try again.";
    $$('.js-live').forEach(function (x) { x.setAttribute('aria-live', 'polite') }); status.setAttribute('role', 'status'); prev.disabled = true;
    show(day).catch(function () { status.textContent = status0; ready() });
  }
  /* Home: today's line, this month's themes, five leaves to pick and the year wheel. The page as served is January 1. */
  var yr;
  function year() { return yr || (yr = fetch(BASE + 'today/year.json').then(function (r) { if (!r.ok) throw 0; return r.json() }).catch(function (e) { yr = null; throw e })) }
  function link(t) { var a = document.createElement('a'); a.href = '/themes/' + t.slug; return a }
  function tag(n, c, v) { var x = document.createElement(n); if (c) x.className = c; x.textContent = v; return x }
  function keys(g, f) { g.addEventListener('click', f); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f() } }) }
  function home() {
    var page = $('.js-home'); if (!once(page)) return; var d = new Date(), m = d.getMonth(), n = d.getDate();
    var ready = function () { $$('.js-home').forEach(function (x) { x.classList.add('ready') }) };
    $$('.p-home .x-details').forEach(function (x) { var s = $('.x-summary', x); swap(x, 'details'); if (s) swap(s, 'summary') });
    Promise.all([month(m), year()]).then(function (r) {
      var Y = r[1].themes, T = Y[m], k = T.findIndex(function (x) { return n >= x.days[0] && n <= x.days[1] }), i = n - T[k].days[0]; fill(d, r[0][k], i);
      var five = $('.js-five'); five.textContent = ''; T.forEach(function (t, j) {
        var li = tag('li', j === k ? 'now' : '', ''), a = link(t); a.append(tag('span', 'd', t.days[0] + ' to ' + t.days[1]), tag('span', 't', t.title)); li.append(a, tag('p', '', t.lines[j === k && i === 0 ? 1 : 0])); five.append(li);
      });
      var ul = $('.js-leaves'); ul.textContent = ''; T.forEach(function (t) { var li = tag('li', '', t.leaf + ' '); li.append(tag('span', 'small', t.title)); ul.append(li) });
      $$('.js-band > li').forEach(function (li, j) { li.classList.toggle('now', j === m); var g = $('img', li); if (g) g.src = BASE + r[1][j === m ? 'acc' : 'ink'][j] });
      tree(T); wheel(Y, m, k); ready();
    }).catch(function () { $$('.js-home .date').forEach(function (x) { hide(x, 1) }); ready() });     /* the words still work on any day; the date wouldn't */
  }
  function tree(T) {
    var out = $('.js-leaf-out'); if (!out) return; out.setAttribute('aria-live', 'polite');
    live($('.p-home .hero .scene'), function (s) {
      s.setAttribute('role', 'group'); s.setAttribute('aria-label', (s.getAttribute('aria-label') || '').replace(/ still on it$/, ' to pick')); var L = $$('.leaf', s);
      L.forEach(function (g, j) {
        g.setAttribute('aria-label', 'Leaf ' + (j + 1) + ': ' + T[j].title);
        keys(g, function () {
          L.forEach(function (l) { l.setAttribute('aria-pressed', l === g) }); $('.js-leaf-text').textContent = T[j].leaf;
          var f = $('.js-leaf-theme'), a = link(T[j]); a.textContent = T[j].title; f.textContent = 'From '; f.append(a); out.classList.add('picked');
          out.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        });
      });
    });
  }
  function wheel(Y, m, k) {
    var b = $('.js-openwheel'), box = $('.js-wheelbox'); if (!b || !box) return; box = swap(box, 'dialog'); box.setAttribute('aria-label', 'The year wheel');
    var turn = 0, at = 0, out = $('.js-wheel-out', box); out.setAttribute('aria-live', 'polite');
    function show(j, s) {
      if (s) {
        var q = ((j - at) % 12 + 18) % 12 - 6; turn -= q * 30; at = j; $('.spin', s).style.transform = 'rotate(' + turn + 'deg)';
        $$('.mon', s).forEach(function (o, x) { o.setAttribute('aria-pressed', x === j) });
      }
      $('.js-w-name', out).textContent = MO[j]; $('.js-w-note', out).textContent = j === m ? 'This month' : ''; var ul = $('.js-w-list', out); ul.textContent = '';
      Y[j].forEach(function (t) { var li = document.createElement('li'), a = link(t); a.textContent = t.title; li.append(a); ul.append(li) });
    }
    show(m);
    /* A Spin button, for anyone who wouldn't guess that the months are buttons: a full turn, then a month other than the one showing. The words wait until the wheel stops. */
    var busy = 0;
    function spinner(s) {
      var g = $('.spin', s), p = document.createElement('button'), h = tag('p', 'small', 'Or click any month.');
      p.type = 'button'; p.className = 'shut js-spin'; p.textContent = 'Spin'; p.setAttribute('aria-label', 'Spin the wheel'); p.style.cssText = 'left:16px;right:auto'; h.style.cssText = 'position:absolute;left:18px;bottom:12px;margin:0;width:90px;line-height:1.3';
      box.insertBefore(p, box.firstChild); box.appendChild(h);
      function stop() { clearTimeout(busy); busy = 0; g.style.transition = '' }
      p.addEventListener('click', function () {
        if (busy) return; var j = (at + 1 + Math.floor(Math.random() * 11)) % 12;
        if (matchMedia('(prefers-reduced-motion:reduce)').matches) return show(j, s);
        turn -= 360 + (j - at + 12) % 12 * 30; at = j; g.style.transition = 'transform 2.4s cubic-bezier(.2,.7,.2,1)'; g.style.transform = 'rotate(' + turn + 'deg)';
        $$('.mon', s).forEach(function (o) { o.setAttribute('aria-pressed', false) }); busy = setTimeout(function () { stop(); show(j, s) }, 2400);
      });
      return stop;
    }
    b.addEventListener('click', function () {
      box.showModal();
      live($('.wheelsvg', box), function (s) { var stop = spinner(s); s.setAttribute('role', 'group'); $$('.mon', s).forEach(function (g, j) { keys(g, function () { stop(); show(j, s) }); $$('.slot', g).forEach(function (o, x) { o.classList.toggle('on', j === m && x === k) }) }); show(m, s) });
    });
    $('.js-shut', box).addEventListener('click', function () { box.close() }); box.addEventListener('click', function (e) { if (e.target === box) box.close() });
    matchMedia('(max-width:999px)').addEventListener('change', function (q) { if (q.matches && box.open) box.close() });
  }
  var ALL = [build, journal, monthDays, writing, breath, clearing, today, home];
  window.ALMTOOLS = function () { ALL.forEach(function (f) { try { f() } catch (e) { if (window.console) console.error('almanac', e) } }) };
  window.ALMTOOLS();
})();
