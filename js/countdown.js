/* Countdown to the Nikkah (IST) + Add to Calendar menu */
(function () {
  'use strict';

  var TARGET = new Date('2027-04-04T11:30:00+05:30').getTime();

  var d = document.getElementById('cdD'), h = document.getElementById('cdH'),
      m = document.getElementById('cdM'), s = document.getElementById('cdS');
  var clock = document.getElementById('cdClock'), done = document.getElementById('cdDone');

  if (d && !isNaN(TARGET)) {
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var timer = 0;
    var tick = function () {
      var left = TARGET - Date.now();
      if (left <= 0) {
        clearInterval(timer);
        if (clock) clock.hidden = true;
        if (done) done.hidden = false;
        return;
      }
      var sec = Math.floor(left / 1000);
      d.textContent = Math.floor(sec / 86400);
      h.textContent = pad(Math.floor(sec / 3600) % 24);
      m.textContent = pad(Math.floor(sec / 60) % 60);
      s.textContent = pad(sec % 60);
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  var btn = document.getElementById('calBtn'), menu = document.getElementById('calMenu');
  if (btn && menu) {
    var setOpen = function (open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    menu.addEventListener('click', function () { setTimeout(function () { setOpen(false); }, 150); });
  }
})();
