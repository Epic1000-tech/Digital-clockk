(function () {
  'use strict';

  var timeEl = document.getElementById('time');
  var ampmEl = document.getElementById('ampm');
  var dateEl = document.getElementById('date');
  var zoneLabelEl = document.getElementById('zone-label');
  var zoneSelect = document.getElementById('timezone');
  var formatBtn = document.getElementById('format-toggle');

  var ZONES = [
    { label: 'Local time (this device)', value: 'local' },
    { label: 'India (Asia/Kolkata)', value: 'Asia/Kolkata' },
    { label: 'Singapore (Asia/Singapore)', value: 'Asia/Singapore' },
    { label: 'Dubai (Asia/Dubai)', value: 'Asia/Dubai' },
    { label: 'Tokyo (Asia/Tokyo)', value: 'Asia/Tokyo' },
    { label: 'London (Europe/London)', value: 'Europe/London' },
    { label: 'Paris (Europe/Paris)', value: 'Europe/Paris' },
    { label: 'New York (America/New_York)', value: 'America/New_York' },
    { label: 'Los Angeles (America/Los_Angeles)', value: 'America/Los_Angeles' },
    { label: 'Sydney (Australia/Sydney)', value: 'Australia/Sydney' },
    { label: 'UTC', value: 'UTC' }
  ];

  var state = { hour12: true, zone: 'local' };

  // Restore saved preferences (ignore storage errors, e.g. private mode).
  try {
    var saved = JSON.parse(localStorage.getItem('digital-clock-prefs') || 'null');
    if (saved) {
      state.hour12 = saved.hour12 !== false;
      if (ZONES.some(function (z) { return z.value === saved.zone; })) state.zone = saved.zone;
    }
  } catch (e) { /* ignore */ }

  function save() {
    try { localStorage.setItem('digital-clock-prefs', JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  ZONES.forEach(function (z) {
    var opt = document.createElement('option');
    opt.value = z.value;
    opt.textContent = z.label;
    zoneSelect.appendChild(opt);
  });
  zoneSelect.value = state.zone;

  function zoneOption() {
    return state.zone === 'local' ? {} : { timeZone: state.zone };
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    var now = new Date();
    var tz = zoneOption();

    var parts = new Intl.DateTimeFormat('en-GB', Object.assign({
      hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23'
    }, tz)).formatToParts(now);

    var h = 0, m = 0, s = 0;
    parts.forEach(function (p) {
      if (p.type === 'hour') h = parseInt(p.value, 10);
      if (p.type === 'minute') m = parseInt(p.value, 10);
      if (p.type === 'second') s = parseInt(p.value, 10);
    });

    if (state.hour12) {
      var suffix = h >= 12 ? 'PM' : 'AM';
      var h12 = h % 12 || 12;
      timeEl.textContent = pad(h12) + ':' + pad(m) + ':' + pad(s);
      ampmEl.textContent = suffix;
    } else {
      timeEl.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
      ampmEl.textContent = '';
    }

    dateEl.textContent = new Intl.DateTimeFormat('en-US', Object.assign({
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }, tz)).format(now);

    var zoneName = state.zone === 'local'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : state.zone;
    zoneLabelEl.textContent = zoneName;
  }

  function updateButton() {
    formatBtn.textContent = state.hour12 ? 'Switch to 24-hour' : 'Switch to 12-hour';
    formatBtn.setAttribute('aria-pressed', String(!state.hour12));
  }

  formatBtn.addEventListener('click', function () {
    state.hour12 = !state.hour12;
    updateButton();
    save();
    tick();
  });

  zoneSelect.addEventListener('change', function () {
    state.zone = zoneSelect.value;
    save();
    tick();
  });

  updateButton();
  tick();
  setInterval(tick, 1000);
})();
