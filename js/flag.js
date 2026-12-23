// After the inquiry form is sent: a checkered flag crosses the screen and leaves the thank-you message behind it.
window.vgFlag = function (done) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  var cv = document.createElement('canvas'); cv.className = 'flag-wave'; cv.setAttribute('aria-hidden', 'true');
  var W = innerWidth, H = innerHeight, q = Math.min(1.5, devicePixelRatio || 1), g = cv.getContext('2d');
  if (!g) { done(); return; }
  cv.width = Math.round(W * q); cv.height = Math.round(H * q); document.body.append(cv);
  var C = W < 700 ? 46 : 74, F = Math.ceil(W * 1.7 / C) * C, T = 2200, start = 0, swapped = false;
  // One strip of cloth, two squares wide, that each column copies from.
  var cloth = document.createElement('canvas'), c = cloth.getContext('2d'), rows = Math.ceil(H / C) + 4;
  cloth.width = 2 * C; cloth.height = rows * C;
  for (var k = 0; k < rows; k++) for (var j = 0; j < 2; j++) { c.fillStyle = (j + k) & 1 ? '#F4EEE1' : '#13281D'; c.fillRect(j * C, k * C, C, C); }
  function step(now) {
    start = start || now;
    var p = Math.min(1, (now - start) / T), x0 = -F + (F + W) * p, t = (now - start) / 1000;
    if (!swapped && p >= .5) { swapped = true; done(); }
    if (p >= 1) { cv.remove(); return; }
    g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
    for (var x = Math.max(0, Math.ceil(x0)); x < Math.min(W, x0 + F); x += 3) {
      var u = x - x0, a = u * .0125 - t * 8, y = Math.sin(a) * 22 + Math.sin(a * .47 + 1) * 12, s = Math.cos(a);
      g.drawImage(cloth, Math.min(2 * C - 3, u % (2 * C)), 0, 3, rows * C, x, y - 1.5 * C, 3.4, rows * C);
      g.fillStyle = s < 0 ? 'rgba(5,12,8,' + (-s * .42).toFixed(3) + ')' : 'rgba(255,250,236,' + (s * .16).toFixed(3) + ')';
      g.fillRect(x, 0, 3.4, H);
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
};
