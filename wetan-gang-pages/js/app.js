// WETAN GANG - App Interactions (navigation, chips, toggles, estimasi batch, dsb)

/* ---- Campaign builder: qty stepper + interval + estimasi dinamis ---- */
var TOTAL_KONTAK = 1248;
var batchQty = 20;
var intervalMin = 10;

function changeQty(delta) {
  batchQty = Math.max(5, Math.min(200, batchQty + delta));
  document.getElementById('batchQty').textContent = batchQty;
  updateEstimate();
}

function selectInterval(el) {
  document.querySelectorAll('.int-grid .int-btn').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  intervalMin = parseInt(el.getAttribute('data-min'), 10);
  updateEstimate();
}

function updateEstimate() {
  var batches = Math.ceil(TOTAL_KONTAK / batchQty);
  var totalMinutes = (batches - 1) * intervalMin;
  var jam = Math.floor(totalMinutes / 60);
  var menit = totalMinutes % 60;
  var txt = jam > 0 ? ('±' + jam + ' jam' + (menit > 0 ? ' ' + menit + ' menit' : '')) : ('±' + menit + ' menit');
  var ev = document.getElementById('estVal');
  var eb = document.getElementById('estBatch');
  if (ev) ev.textContent = txt;
  if (eb) eb.textContent = batches + ' batch';
}

/* ---- Chips: pilih salah satu dalam grup yang sama ---- */
document.addEventListener('click', function (e) {
  var chip = e.target.closest('.chip');
  if (chip) {
    var group = chip.parentElement;
    group.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
    chip.classList.add('on');
  }
});

/* ---- Sender accounts: Test / Reauth dengan feedback simulasi ---- */
document.addEventListener('click', function (e) {
  var act = e.target.closest('.gm-act');
  if (!act || act.dataset.busy === '1') return;
  act.dataset.busy = '1';
  var original = act.textContent;
  var isReauth = act.classList.contains('w');
  act.textContent = isReauth ? 'Menghubungkan…' : 'Mengetes…';
  setTimeout(function () {
    if (isReauth) {
      act.textContent = 'Terhubung ✓';
      act.classList.remove('w');
      act.classList.add('b');
      var row = act.closest('.gm-row');
      if (row) {
        var dot = row.querySelector('.sdot');
        if (dot) { dot.classList.remove('sd-w'); dot.classList.add('sd-g'); }
        var st = row.querySelector('.gm-st');
        if (st) st.textContent = 'Aktif · siap digunakan';
      }
    } else {
      act.textContent = 'Berhasil ✓';
    }
    setTimeout(function () {
      act.textContent = isReauth ? 'Test' : original;
      act.dataset.busy = '0';
    }, 1400);
  }, 900);
});

/* ---- Monitor: pause / lanjutkan campaign ---- */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.pause-btn');
  if (!btn) return;
  var icon = btn.querySelector('i');
  var pulse = document.querySelector('.live-pulse, .mon-hero .live-pulse');
  var paused = icon.classList.contains('ti-player-play');
  if (paused) {
    icon.classList.remove('ti-player-play');
    icon.classList.add('ti-player-pause');
  } else {
    icon.classList.remove('ti-player-pause');
    icon.classList.add('ti-player-play');
  }
  document.querySelectorAll('.mon-hero .live-pulse, #screen-monitor .live-pulse').forEach(function (p) {
    p.style.animationPlayState = paused ? 'running' : 'paused';
    p.style.opacity = paused ? '1' : '0.3';
  });
});

document.addEventListener('DOMContentLoaded', updateEstimate);
updateEstimate();
