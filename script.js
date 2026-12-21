// CutRate Wheels & Tires — preview interactions
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  // Hours as listed on the shop's Facebook page: Mon–Sat 8am–7pm, Sun 8am–5pm
  var hours = { 0: [8, 17], 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [8, 19] };
  function phoenixNow() {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Phoenix', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    var dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: dayMap[get('weekday')], mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
  }
  function fmt(h) { var ap = h >= 12 ? 'PM' : 'AM'; var hh = h % 12 === 0 ? 12 : h % 12; return hh + ':00 ' + ap; }
  try {
    var now = phoenixNow();
    var row = document.querySelector('.hours tr[data-day="' + now.day + '"]');
    if (row) row.classList.add('today');
    var h = hours[now.day];
    var isOpen = now.mins >= h[0] * 60 && now.mins < h[1] * 60;
    var msg = isOpen ? 'Open now · closes at ' + fmt(h[1]) : (now.mins < h[0] * 60 ? 'Closed now · opens today at ' + fmt(h[0]) : 'Closed now · opens tomorrow at ' + fmt(hours[(now.day + 1) % 7][0]));
    var line = document.getElementById('statusLine');
    if (line) { line.textContent = msg; line.classList.add(isOpen ? 'open' : 'closed'); }
    var badge = document.getElementById('openText');
    if (badge) badge.textContent = (isOpen ? 'Open now' : 'Closed now') + ' · Mon–Sat 8am–7pm · Sun 8am–5pm';
  } catch (e) { /* keep static hours text */ }

  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');
  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      if (!name || !phone) { note.textContent = 'Please add your name and phone number, or call (623) 247-9964.'; return; }
      note.textContent = 'Thanks, ' + name + '. This preview form does not send requests yet — please call (623) 247-9964 and the shop can help right away.';
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
