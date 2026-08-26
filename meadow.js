/* Palette-knife meadow, painted stroke by stroke onto a canvas.
   The colour field is a low-res guide extracted from the source painting;
   every visible mark here is drawn at runtime. Sky stays transparent. */
(function () {
  var D = {"gw":128,"gh":63,"aspect":2.0439,"palette":["#506c90","#dba388","#b91b13","#409e98","#ec6b1d","#768a7a","#da2e09","#bbdbd1","#beaabf","#e9925d","#b5775b","#ea8c2e","#e26446","#8fc4ca","#518c55","#6eacb6","#77bb8d","#e7450b","#921c21","#96c790","#8eb967","#b3d086","#65aa74","#8f9b3f","#9c512c","#d5d46b","#eac2a2","#2f6c56","#e1e7c9","#e94e23","#a784a4","#c9b631","#c83820","#9ea780","#e2ece3","#a4ccab","#474235","#b6bf59","#c5dfa9","#6a6051"],"idx":"IiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIjIyYjISEBJiYmJiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIcHBwcHBwiIgcHByIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjJhUjJgElAQEBASIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIgoKCgkaGhoiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIhwcHBwcHBwcGhoaBwcHIiIiByIiIgccHBwJCQEBARoaDAEBAQEhISEhISYBJSUBAQEBASIiIiIiIiIiIiIiIiIiIiIiIiIiIgoKCgoKCRoaGhoaHgEBAQkBAQEJCQkJIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIhocHBwcHBwcHBwaGhoHBwcHBwcHIiIiBxwcHAkJAQEBGhoMAQEBAQETEyEhFSUlIQgICAgIAQEiIiIiIiIiIiIiIiIiIiIiIiIKCgoKCgoJGhoaGgEeAQEBCQEBAQkJCRoaGhoiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiGhoaGhocHBwcHBwcGhoaGiYmBwcHBwciIiIHHBwJCQkBGgEaGgwBAQEBAQchISEhFSEhIQgICAEBAQgiIiIiIiIiIiIiIgcHBwcHCgoKCgoKCgkaGhoBAR4eAQEJAQEMCQkJGhoaGhoaIiIiIiIiIiIiIiIiIiIiIiIiIiIiIhoaGhoaGhocHBoaGhoaGhoaJiYHBwcHByIiBwcHHBoJCQEaDAwdHR0MDAkBByEhISEjIyMhIQgIAQEBCCIiIiIiIiIiIiIHBwcHBwcHCgoKDAwMHQwMAQEJHh4BAQkBAQwJCRoaGhoaGhoaIiIiIiIiIiIiIiIiIiIiIiIiIiIaGhoaGhoaGhoaGhoaGgEBGhoaIyMmHBwaDAcHBwcaGgsEHQwdDB0RHR0dDAwKFRMjIyMjIwkJCQEBAQEICCIiIiIiIiIiIgcHBwcHBwcKCgoKCgwdHQkBAQkMHgEMHR0BDAkJGhoaGhoaGhoaCSIiIiIiIiIiIiIiIiIiIiIiGhoaGhoaGhoaGhoBAQEaAQEBGhojByMjBxoMCQkJCRoBCwQRER0dBB0dHR0dDAgTIyMjIhoJCQkJAQEBAQgIIiIiIiIiIiIHBwcHBwcHBwoKCgoKHR0dBAsLCQwdHR0dHQwdDAwaGhoaGhoJCQkJIiIiIiIiIiIiIiIiIiIiIiIaGhoaGhoaGhoaGgEBAQEBARoaHBwHIyMjBwwdHR0MGhoLBB0dHR0dHREdHR0dASMjGgEiGgkJCQkNAQEBGhoiIiIiIiIiIgcHBwcHBwcHBwwMDAwdHR0ECQEdERERBh0dHR0dHQwMDAkJCQkJCSIiIiIiIiIiIiIiIiIiIiIiIiIcHBwcHBwcHBoaGgEaGhwcGhoaHAcHIyMHCQwdEREdHR0EHSAGHQICBgYRHQkBAQEaAQkMCQEBDQ0BARoaGiIiIiIiIiIiBwcHBwcHBwcHDAwMDB0dHR0dAR0REREGAgIgHR0dAQEJCQkJCQkiIiIiIiIiIiIiIiIiIiIiIiIiIiIaGhoaGhoaGhoaGhoiIhwcHBoICAccIwEEBBEREREREQYgICAgAgIgIAIgCQEcAQkMBAkJHg0NDQEBAQEBASIiIiIiIhwHBwcHBwcHBwceAQEBDAQEBBoaDBEGAgICAgIgHR0MCQkJCQkJCSIiIiIiIiIiIiIiIiIiIiIiIiIiIhoaGhoaGhoaGhoaHCIiHCYHBwgICBwjDAQEBBEdER0RAiAdICAGIAYCAgIMGgkLCwsLCQcPDQ0NAQEBAQEBIiIiIiIcHBwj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","alpha":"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ARNPZR8BAAECCjeg6v3+/v7+/v7+/v7+/v788bxYEQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIOZrc7OTj5unv6Ktni3MjBSCG4/z+/v7///////////////7++/Dn9Pz+/OKUdal6HgMSVrrtwklGMQ0AAAAAAAAIN31UEgEHFiZAbafk/P7+/v7+/v7+/v778uK3ZiEFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALOYCbhoGJk6jKyo5lMQsBD1O65/n+/v///////////////v7+/v3+/vjjs2l3p3oxHypSidzOdYwxDQADCAMAAh93mz8LDzVtlr3X5vb+/v7//////v777di1h0sbBQAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAIHSYfHSAkM2OgqGo1FwUFI2227v7+///////////////+/v7+/v785JxYP1l9i4GDkqma3OrP3zENBh86GgcSR7C8WyhPntTq9vz9/v7+/v/////+/vTPnnBQNB4IAQEBAQEBAQECAgIDBwsTGB0WBwICAwcHAwEAAAAAAAAAAAACAwMDAgIFFUCGq6JnIg0qc8n1/v7////////////////////+/vzZcUqHvtPe4ePo59Dt+/j8MQ8aaZ9jPViR1tqTerTo+v7+/v7+/v7+//////7+++zSsZh1USMaHBwfJikpKy4xNTpFUGV0gm1ENjE1Q0MxGgcBAAABAQICBRMoLicaCAIEEkKe3MBkSH7I8f3+/v////////////////////7+/dqDjdX3/P39/f379fv+/v43JECt48m3zOP16sPT8Pz+/v7+/v7//////////v7+++nAmWNIWXZ/f4eco6SnsrnEyc3R2d7j28zEurvJybB1OBYLDhskMTU+ZaGvnXlHMy08VpLi5Kux2/b+/v7+/////////////////////v7+78/e9/7+/v7+/v7+/v7+/kxri9n69/T6/f758Pj+/v7+/v/////////////+/v7527HGtJi92+Li5ezv7/D09/v8/Pz9/f39/Pv39/v789mobFBZfZa5w8nY7vPt4M29p7bA0PL04e37/v7+/v7//////////////////////v789/v+/v7+//7+/v7+/v7/YrTb9f7+/v7+/v7+/v7+/v7////////////////+/vzv3/Hz6vT8/f39/v7+/v7+/v7+/v7+/v7+/v7+/v7+++/b0dTh6vf6/P3+/v79/Pjw9Pb3/P35/P7+/v7+///////////////////////+/v7+/v7+/v////////////+By/T9/v7+/v7+/v7+/v7///////////////////7+/vz6/f7+/v7+/v7+/v7+/v7+/v7//////v7+/v7+/v7+/v38/f3+/v7+/v7+/v7+/v7+/v7+/v7+/v7+//////////////////////////7+/v7+/v7//////////////9Xt+/7+/v///////////////////////////////v7+/v7+/v7+/v7+///////////////////////////+/v7+/v7+/v7+/v7+/v///v7+/v7+/v7+/v7+/v//////////////////////////////////////////////////+v3+/v7+///////////////////////////////+/v7+/v7+/v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+/v7+/v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7+/v7+////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////"};

  var GW = D.gw, GH = D.gh, ASPECT = D.aspect;
  // Guide row fraction where the flower mass begins; everything above is sky.
  var GY0 = 0.17;
  // Fraction of the canvas kept clear above the mass, so the meadow can
  // dissolve into the page instead of stopping at a hard line.
  var HEAD_FRAC = 0.26;
  // hard limit on vertical compression of the flower band
  var MAX_SQUASH = 2.1;

  function unb64(s) {
    var bin = atob(s), n = bin.length, out = new Uint8Array(n), i;
    for (i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  var gidx = unb64(D.idx), galpha = unb64(D.alpha);
  var pal = D.palette.map(function (h) {
    return [
      parseInt(h.substr(1, 2), 16),
      parseInt(h.substr(3, 2), 16),
      parseInt(h.substr(5, 2), 16)
    ];
  });

  var N = GW * GH;
  var RGB = new Float32Array(N * 3);
  var LUM = new Float32Array(N);
  var i, x, y;
  for (i = 0; i < N; i++) {
    var c = pal[gidx[i]];
    RGB[i * 3] = c[0]; RGB[i * 3 + 1] = c[1]; RGB[i * 3 + 2] = c[2];
    LUM[i] = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
  }

  // stroke orientation: follow iso-luminance lines (i.e. along edges)
  var ANG = new Float32Array(N), MAG = new Float32Array(N);
  for (y = 0; y < GH; y++) {
    for (x = 0; x < GW; x++) {
      var xm = x > 0 ? x - 1 : 0, xp = x < GW - 1 ? x + 1 : GW - 1;
      var ym = y > 0 ? y - 1 : 0, yp = y < GH - 1 ? y + 1 : GH - 1;
      var gx = LUM[y * GW + xp] - LUM[y * GW + xm];
      var gy = LUM[yp * GW + x] - LUM[ym * GW + x];
      ANG[y * GW + x] = Math.atan2(gy, gx) + Math.PI / 2;
      MAG[y * GW + x] = Math.sqrt(gx * gx + gy * gy);
    }
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sampleRGB(gx, gy, out) {
    var x0 = Math.floor(gx), y0 = Math.floor(gy);
    var fx = gx - x0, fy = gy - y0;
    if (x0 < 0) { x0 = 0; fx = 0; } if (x0 > GW - 2) { x0 = GW - 2; fx = 1; }
    if (y0 < 0) { y0 = 0; fy = 0; } if (y0 > GH - 2) { y0 = GH - 2; fy = 1; }
    var i00 = (y0 * GW + x0) * 3, i10 = i00 + 3;
    var i01 = ((y0 + 1) * GW + x0) * 3, i11 = i01 + 3;
    var w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy);
    var w01 = (1 - fx) * fy, w11 = fx * fy;
    out[0] = RGB[i00] * w00 + RGB[i10] * w10 + RGB[i01] * w01 + RGB[i11] * w11;
    out[1] = RGB[i00 + 1] * w00 + RGB[i10 + 1] * w10 + RGB[i01 + 1] * w01 + RGB[i11 + 1] * w11;
    out[2] = RGB[i00 + 2] * w00 + RGB[i10 + 2] * w10 + RGB[i01 + 2] * w01 + RGB[i11 + 2] * w11;
  }

  function sampleA(gx, gy) {
    var x0 = Math.floor(gx), y0 = Math.floor(gy);
    var fx = gx - x0, fy = gy - y0;
    if (x0 < 0) { x0 = 0; fx = 0; } if (x0 > GW - 2) { x0 = GW - 2; fx = 1; }
    if (y0 < 0) { y0 = 0; fy = 0; } if (y0 > GH - 2) { y0 = GH - 2; fy = 1; }
    var a00 = galpha[y0 * GW + x0], a10 = galpha[y0 * GW + x0 + 1];
    var a01 = galpha[(y0 + 1) * GW + x0], a11 = galpha[(y0 + 1) * GW + x0 + 1];
    return (a00 * (1 - fx) * (1 - fy) + a10 * fx * (1 - fy) +
            a01 * (1 - fx) * fy + a11 * fx * fy) / 255;
  }

  function nearest(gx, gy, arr) {
    var xi = Math.round(gx), yi = Math.round(gy);
    if (xi < 0) xi = 0; if (xi > GW - 1) xi = GW - 1;
    if (yi < 0) yi = 0; if (yi > GH - 1) yi = GH - 1;
    return arr[yi * GW + xi];
  }

  function clamp255(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }

  /* one palette-knife mark: a tapered slab plus an impasto ridge */
  function knife(ctx, px, py, len, wid, ang, r, g, b, rnd) {
    var ca = Math.cos(ang), sa = Math.sin(ang);
    var hl = len / 2, hw = wid / 2;
    var j = function (m) { return (rnd() - 0.5) * m; };

    var pts = [
      [-hl + j(len * 0.16), -hw * (0.62 + rnd() * 0.4)],
      [hl + j(len * 0.16), -hw * (0.86 + rnd() * 0.4)],
      [hl + j(len * 0.12), hw * (0.88 + rnd() * 0.36)],
      [-hl + j(len * 0.12), hw * (0.6 + rnd() * 0.42)]
    ];
    ctx.beginPath();
    for (var k = 0; k < 4; k++) {
      var dx = pts[k][0], dy = pts[k][1];
      var X = px + dx * ca - dy * sa, Y = py + dx * sa + dy * ca;
      if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
    ctx.fill();

    // ridge of thicker paint catching the light along one edge
    if (wid > 3.5 && rnd() < 0.42) {
      var lift = 16 + rnd() * 34;
      ctx.beginPath();
      var e = [pts[0], pts[1]];
      var inset = hw * (0.3 + rnd() * 0.3);
      var quad = [
        [e[0][0], e[0][1]], [e[1][0], e[1][1]],
        [e[1][0] - len * 0.06, e[1][1] + inset], [e[0][0] + len * 0.06, e[0][1] + inset]
      ];
      for (k = 0; k < 4; k++) {
        var dx2 = quad[k][0], dy2 = quad[k][1];
        var X2 = px + dx2 * ca - dy2 * sa, Y2 = py + dx2 * sa + dy2 * ca;
        if (k === 0) ctx.moveTo(X2, Y2); else ctx.lineTo(X2, Y2);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(' + clamp255(r + lift) + ',' + clamp255(g + lift) +
        ',' + clamp255(b + lift) + ',0.5)';
      ctx.fill();
    }
  }
  function makeWave(rnd, Wc) {
    var p1 = rnd() * 6.283, p2 = rnd() * 6.283, p3 = rnd() * 6.283;
    var k1 = 2 * Math.PI / (Wc * (0.95 + rnd() * 0.5));
    var k2 = 2 * Math.PI / (Wc * (0.42 + rnd() * 0.18));
    var k3 = 2 * Math.PI / (Wc * (0.21 + rnd() * 0.09));
    var amp = GH * 0.125;
    return function (x) {
      return amp * (0.66 * Math.sin(k1 * x + p1) +
                    0.26 * Math.sin(k2 * x + p2) +
                    0.14 * Math.sin(k3 * x + p3));
    };
  }

  /* ---- structural flowers, placed where the guide says they belong ---- */

  function collect(test, minSepCells, cap, rnd, yOf, wave, Wc, Hc) {
    var cand = [], i;
    for (var gy = 0; gy < GH; gy++) {
      for (var gx = 0; gx < GW; gx++) {
        i = gy * GW + gx;
        if (galpha[i] < 170) continue;
        if (test(RGB[i * 3], RGB[i * 3 + 1], RGB[i * 3 + 2], LUM[i])) cand.push(i);
      }
    }
    for (i = cand.length - 1; i > 0; i--) {
      var j = (rnd() * (i + 1)) | 0, t = cand[i]; cand[i] = cand[j]; cand[j] = t;
    }
    var out = [], sep2 = minSepCells * minSepCells;
    for (i = 0; i < cand.length && out.length < cap; i++) {
      var cx = cand[i] % GW, cy = (cand[i] / GW) | 0;
      var ok = true;
      for (var k = 0; k < out.length; k++) {
        var dx = out[k].gx - cx, dy = out[k].gy - cy;
        if (dx * dx + dy * dy < sep2) { ok = false; break; }
      }
      if (!ok) continue;
      var px = (cx / (GW - 1)) * Wc;
      var py = yOf(cy - wave(px));
      if (py < -Hc * 0.1 || py > Hc * 1.05) continue;
      out.push({ gx: cx, gy: cy, x: px, y: py, i: cand[i] });
    }
    return out;
  }

  function petalRing(ctx, x, y, n, R, spread, lf, wf, tint, rnd) {
    var base = rnd() * Math.PI * 2;
    for (var p = 0; p < n; p++) {
      var ang = base + (p / n) * Math.PI * 2 + (rnd() - 0.5) * spread;
      var d = R * (0.34 + rnd() * 0.32);
      var c = tint(rnd);
      knife(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d,
        R * lf * (0.75 + rnd() * 0.5), R * wf * (0.72 + rnd() * 0.56),
        ang + Math.PI / 2 + (rnd() - 0.5) * 0.5, c[0], c[1], c[2], rnd);
    }
  }

  function vivid(r, g, b, k) {
    var l = 0.299 * r + 0.587 * g + 0.114 * b;
    return [clamp255(l + (r - l) * k), clamp255(l + (g - l) * k),
            clamp255(l + (b - l) * k)];
  }

  function poppyAt(ctx, x, y, R, r, g, b, rnd) {
    var v = vivid(r, g, b, 1.22);
    r = v[0]; g = v[1]; b = v[2];

    ctx.globalAlpha = 0.97;
    petalRing(ctx, x, y, 6 + ((rnd() * 4) | 0), R, 0.55, 1.15, 0.8, function (rn) {
      var k = rn();
      if (k < 0.24) return [clamp255(r * 0.62), clamp255(g * 0.45), clamp255(b * 0.5)];
      if (k > 0.80) return [clamp255(r * 1.05 + 26), clamp255(g + 52), clamp255(b + 10)];
      return [clamp255(r + (rn() - 0.5) * 30), clamp255(g + (rn() - 0.5) * 22),
              clamp255(b + (rn() - 0.5) * 22)];
    }, rnd);

    // inner ring — a bloom with nothing painted behind it still has to read as
    // a flower, not a flat patch
    petalRing(ctx, x, y, 3 + ((rnd() * 3) | 0), R * 0.56, 0.9, 1.05, 0.85, function (rn) {
      if (rn() < 0.5) return [clamp255(r * 0.7), clamp255(g * 0.48), clamp255(b * 0.54)];
      return [clamp255(r * 1.02 + 16), clamp255(g + 28), clamp255(b + 6)];
    }, rnd);

    ctx.globalAlpha = 0.9;
    if (rnd() < 0.78) {
      knife(ctx, x + (rnd() - 0.5) * R * 0.25, y + (rnd() - 0.5) * R * 0.25,
        R * 0.46, R * 0.4, rnd() * Math.PI, 70, 24, 30, rnd);
    }
    var seeds = 1 + ((rnd() * 3) | 0);
    for (var s = 0; s < seeds; s++) {
      var sa = rnd() * Math.PI * 2, sd = R * (0.18 + rnd() * 0.26);
      knife(ctx, x + Math.cos(sa) * sd, y + Math.sin(sa) * sd,
        R * 0.22, R * 0.17, rnd() * Math.PI, 94, 36, 38, rnd);
    }
    ctx.globalAlpha = 1;
  }

  function drawPoppy(ctx, f, Hc, rnd) {
    var i = f.i;
    poppyAt(ctx, f.x, f.y, Hc * (0.046 + rnd() * 0.034),
      RGB[i * 3], RGB[i * 3 + 1], RGB[i * 3 + 2], rnd);
  }

  function drawDaisy(ctx, f, Hc, rnd) {
    var R = Hc * (0.017 + rnd() * 0.017);
    ctx.globalAlpha = 0.95;
    petalRing(ctx, f.x, f.y, 7 + ((rnd() * 3) | 0), R, 0.35, 1.35, 0.36, function (rn) {
      var v = 232 + rn() * 23;
      return [v, v, clamp255(v - 6 + rn() * 10)];
    }, rnd);
    knife(ctx, f.x, f.y, R * 0.62, R * 0.55, rnd() * Math.PI,
      246, 196 + rnd() * 40, 40 + rnd() * 40, rnd);
    ctx.globalAlpha = 1;
  }

  function stemPath(ctx, x0, y0, x1, y1, w, style) {
    ctx.strokeStyle = style;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(x0 + (x1 - x0) * 0.35, (y0 + y1) / 2, x1, y1);
    ctx.stroke();
  }

  function drawStem(ctx, f, Hc, rnd) {
    var y0 = f.y + Hc * (0.035 + rnd() * 0.03);
    var len = Hc * (0.16 + rnd() * 0.36);
    var y1 = Math.min(Hc + 4, y0 + len);
    if (y1 - y0 < Hc * 0.06) return;
    var drift = (rnd() - 0.5) * Hc * 0.1;
    var shade = rnd();
    stemPath(ctx, f.x, y0, f.x + drift, y1,
      Math.max(1.1, Hc * (0.0026 + rnd() * 0.0034)),
      shade < 0.45 ? 'rgba(52,82,42,0.6)'
        : (shade < 0.8 ? 'rgba(82,116,56,0.55)' : 'rgba(34,60,50,0.58)'));
  }

  var ctx, raf = null, resizeT = null, bands = [];

  /* Paint one band. The bands share a seed, so the header and the footer are
     the same meadow at different heights; the header is flipped in CSS. */
  function renderInto(cv, next) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var Wc = cv.clientWidth, Hc = cv.clientHeight;
    if (!Wc || !Hc) { if (next) next(); return; }

    cv.width = Math.round(Wc * dpr);
    cv.height = Math.round(Hc * dpr);
    ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, Wc, Hc);

    var rnd = mulberry32(20260825);
    var col = [0, 0, 0];
    var area = Wc * Hc;

    // The flower band fills the canvas below HEAD; the sky rows of the guide
    // map above it, giving the meadow room to dissolve into the page.
    var HEAD = Hc * HEAD_FRAC;
    var span = Hc - HEAD;
    var g0 = GY0 * (GH - 1);

    // At its own proportions the flower band would be this tall for our width.
    // A short band would have to squash it hard, which smears the flowers into
    // horizontal streaks, so past a limit we show fewer guide rows instead of
    // compressing more. The footer is under the limit and is unaffected; the
    // header crops to the upper part of the meadow and keeps its proportions.
    var rows = (GH - 1) - g0;
    var squash = (Wc * ((1 - GY0) / ASPECT)) / span;
    if (squash > MAX_SQUASH) rows *= MAX_SQUASH / squash;
    var gEnd = g0 + rows;

    function yOf(gr) { return HEAD + ((gr - g0) / rows) * span; }
    function grOf(py) { return g0 + ((py - HEAD) / span) * rows; }

    var wave = makeWave(rnd, Wc);

    var passes = [
      { s: Hc * 0.150, d: 1.25 },
      { s: Hc * 0.092, d: 1.35 },
      { s: Hc * 0.058, d: 1.25 },
      { s: Hc * 0.036, d: 0.95 },
      { s: Hc * 0.022, d: 0.5 }
    ];

    var fit = { HEAD: HEAD, grOf: grOf, wave: wave,
                pxPerRow: span / rows };

    var jobs = [], p, s;
    for (p = 0; p < passes.length - 1; p++) {
      s = passes[p].s;
      jobs.push({ kind: 'field', s: s, n: Math.round((area / (s * s)) * passes[p].d), p: p });
    }

    var poppies = collect(function (r, g, b) {
      return r > 138 && r > g + 62 && r > b + 62;
    }, 5.5, 46, rnd, yOf, wave, Wc, Hc);

    var daisies = collect(function (r, g, b, l) {
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      return l > 206 && (mx > 0 ? (mx - mn) / mx : 0) < 0.17;
    }, 3.2, 84, rnd, yOf, wave, Wc, Hc);

    jobs.push({ kind: 'stem', list: poppies, n: poppies.length });
    jobs.push({ kind: 'daisy', list: daisies, n: daisies.length });
    jobs.push({ kind: 'poppy', list: poppies, n: poppies.length });

    p = passes.length - 1; s = passes[p].s;
    jobs.push({ kind: 'field', s: s, n: Math.round((area / (s * s)) * passes[p].d), p: p });

    var ji = 0, done = 0;

    function chunk() {
      var budget = 2600;
      while (budget > 0 && ji < jobs.length) {
        var job = jobs[ji];
        var take = Math.min(budget, job.n - done);
        if (job.kind === 'field') {
          paint(job, take, rnd, col, Wc, Hc, fit, passes.length);
        } else {
          for (var q = done; q < done + take; q++) {
            var f = job.list[q];
            if (job.kind === 'stem') { if (rnd() < 0.62) drawStem(ctx, f, Hc, rnd); }
            else if (job.kind === 'daisy') drawDaisy(ctx, f, Hc, rnd);
            else drawPoppy(ctx, f, Hc, rnd);
          }
        }
        done += take; budget -= take;
        if (done >= job.n) { ji++; done = 0; }
      }
      if (ji < jobs.length) { raf = requestAnimationFrame(chunk); return; }
      raf = null;
      if (next) next();
    }
    chunk();
  }

  function render() {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    var i = 0;
    (function step() {
      if (i >= bands.length) return;
      renderInto(bands[i++], step);
    })();
  }

  function paint(job, count, rnd, col, Wc, Hc, fit, nPasses) {
    var s = job.s, last = job.p >= nPasses - 2;
    var fade = Hc * 0.34;
    for (var k = 0; k < count; k++) {
      var px = rnd() * Wc;
      var py = rnd() * Hc;

      var gx = (px / Wc) * (GW - 1);
      var gy = fit.grOf(py) + fit.wave(px);

      var a = sampleA(gx, gy);
      if (a <= 0.02) continue;

      sampleRGB(gx, gy, col);
      var r = col[0], g = col[1], b = col[2];

      var lum = 0.299 * r + 0.587 * g + 0.114 * b;
      r = clamp255(lum + (r - lum) * 1.2);
      g = clamp255(lum + (g - lum) * 1.2);
      b = clamp255(lum + (b - lum) * 1.2);

      var mxc = Math.max(r, g, b), mnc = Math.min(r, g, b);
      var sat = mxc > 0 ? (mxc - mnc) / mxc : 0;

      // Thin the paint out toward the skyline so the meadow dissolves into
      // the page. This reduces how MANY strokes land, not how opaque they
      // are: translucent pale strokes vanish on white but smear into grey on
      // a dark background. The ramp rides the wave so crests are not flattened,
      // and reaches zero just above the skyline — a lone stroke stranded in
      // open space reads as an artifact, not as paint.
      var headY = fit.HEAD - fit.wave(px) * fit.pxPerRow;
      var above = py - headY;
      var lead = Hc * 0.05;
      var thin = (above + lead) / (fade + lead);
      if (thin <= 0) continue;
      if (thin > 1) thin = 1;

      // The painting's pale upper haze only reads against its own light
      // ground. Where we are dissolving into the page, keep what has colour
      // in it and drop the washed-out and grey strokes.
      // The sparser the paint, the more colour a stroke needs to earn its
      // place: an isolated pale fleck in open space reads as a stray artifact,
      // while the same fleck inside the mass is just texture. Ramp this
      // smoothly — a hard threshold leaves a visible seam across the meadow.
      var chroma = mxc - mnc;
      var edge = 1 - thin;
      var need = edge * edge * 150;
      var ok = need > 0 ? Math.min(1, chroma / need) : 1;
      ok = ok * ok * ok;
      if (rnd() > Math.pow(a, 0.6) * thin * ok) continue;

      var lf = 1.4, wf = 0.72;
      if (lum > 196 && sat < 0.22) { lf = 1.45; wf = 0.6; }
      else if (r > g + 38 && r > b + 38) { lf = 1.1; wf = 1.0; }
      else if (g > r + 12 && g > b + 4) { lf = 1.85; wf = 0.55; }

      var ang = nearest(gx, gy, ANG);
      var mag = nearest(gx, gy, MAG);
      if (mag < 6) ang = (rnd() - 0.5) * Math.PI * 2;
      else ang += (rnd() - 0.5) * 0.85;
      if (g > r + 12 && g > b + 4) {
        var up = -Math.PI / 2 + (rnd() - 0.5) * 1.5;
        ang = ang + (up - ang) * 0.35;
      }

      // marks get finer as the meadow thins, so the dissolve is made of
      // flecks rather than big slabs floating over the page
      var szf = 0.42 + 0.58 * thin;
      var len = s * lf * (0.72 + rnd() * 0.72) * szf;
      var wid = s * wf * (0.68 + rnd() * 0.75) * szf;

      var jit = last ? 30 : 20;
      r = clamp255(r + (rnd() - 0.5) * jit);
      g = clamp255(g + (rnd() - 0.5) * jit);
      b = clamp255(b + (rnd() - 0.5) * jit);

      ctx.globalAlpha = Math.min(1, a * 2.1) * (last ? 0.9 : 0.98);
      knife(ctx, px, py, len, wid, ang, r, g, b, rnd);
    }
    ctx.globalAlpha = 1;
  }

  function band(id, where) {
    var cv = document.createElement('canvas');
    cv.id = id;
    cv.setAttribute('aria-hidden', 'true');
    if (where === 'top') document.body.prepend(cv);
    else document.body.appendChild(cv);
    return cv;
  }

  function start() {
    // footer first: it is the one the page is built around
    var footer = band('meadow-bg', 'bottom');
    var header = band('meadow-top', 'top');
    bands = [footer, header];
    render();

    window.addEventListener('resize', function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(render, 250);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
