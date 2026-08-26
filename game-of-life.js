(function () {
  var CELL = 14;
  var TICK_MS = 80;
  var STILL_PAUSE_MS = 2500;
  var VELOCITY_DECAY = 0.85;
  var SEED_CANDIDATES = 4;
  var SEED_SIM_GENERATIONS = 120;
  var SEED_TIME_BUDGET_MS = 150;

  // Canonical, well-known Game of Life patterns used to seed lasting motion.
  var PATTERNS = [
    [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]], // glider
    [[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], // r-pentomino
    [[0, 1], [1, 3], [2, 0], [2, 1], [2, 4], [2, 5], [2, 6]], // acorn
    [[0, 0], [0, 3], [0, 4], [0, 5], [1, 0], [1, 1], [1, 5], [2, 1], [2, 4]] // rabbits
  ];

  var canvas, ctx, cols, rows, grid, vx, vy;
  var pauseTimeout = null;
  var resizeTimeout = null;

  function themeColor() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? [237, 237, 237] : [30, 30, 30];
  }

  function idx(x, y) {
    return y * cols + x;
  }

  function stampPattern(g, w, h) {
    var pattern = PATTERNS[(Math.random() * PATTERNS.length) | 0];
    var flipX = Math.random() < 0.5 ? -1 : 1;
    var flipY = Math.random() < 0.5 ? -1 : 1;
    var swap = Math.random() < 0.5;
    var ox = (Math.random() * w) | 0;
    var oy = (Math.random() * h) | 0;
    for (var i = 0; i < pattern.length; i++) {
      var px = pattern[i][0];
      var py = pattern[i][1];
      if (swap) { var t = px; px = py; py = t; }
      var x = ((ox + px * flipX) % w + w) % w;
      var y = ((oy + py * flipY) % h + h) % h;
      g[y * w + x] = 1;
    }
  }

  function blobSeed(w, h) {
    var g = new Uint8Array(w * h);
    var blobCount = Math.max(4, Math.round((w * h) / 500));
    for (var b = 0; b < blobCount; b++) {
      var cx = Math.random() * w;
      var cy = Math.random() * h;
      var radius = 3 + Math.random() * 4;
      var fillProb = 0.4 + Math.random() * 0.3;
      var r = Math.ceil(radius);
      for (var dy = -r; dy <= r; dy++) {
        for (var dx = -r; dx <= r; dx++) {
          if (Math.sqrt(dx * dx + dy * dy) > radius) continue;
          if (Math.random() > fillProb) continue;
          var x = Math.round(cx + dx);
          var y = Math.round(cy + dy);
          if (x < 0 || y < 0 || x >= w || y >= h) continue;
          g[y * w + x] = 1;
        }
      }
    }
    if (Math.random() < 0.6) stampPattern(g, w, h);
    return g;
  }

  function step(g, w, h) {
    var out = new Uint8Array(w * h);
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var n = 0;
        for (var dy = -1; dy <= 1; dy++) {
          for (var dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            n += g[((y + dy + h) % h) * w + ((x + dx + w) % w)];
          }
        }
        var alive = g[y * w + x];
        out[y * w + x] = alive ? (n === 2 || n === 3 ? 1 : 0) : (n === 3 ? 1 : 0);
      }
    }
    return out;
  }

  function scoreSeed(seed, w, h) {
    var g = seed;
    var history = [];
    for (var gen = 0; gen < SEED_SIM_GENERATIONS; gen++) {
      var population = 0;
      for (var i = 0; i < g.length; i++) population += g[i];
      if (population === 0) return gen;

      var key = g.join('');
      if (history.indexOf(key) !== -1) return SEED_SIM_GENERATIONS;
      history.push(key);
      if (history.length > 8) history.shift();

      g = step(g, w, h);
    }
    return SEED_SIM_GENERATIONS;
  }

  function bestSeed(w, h) {
    var best = null;
    var bestScore = -1;
    var start = performance.now();
    for (var i = 0; i < SEED_CANDIDATES; i++) {
      if (performance.now() - start > SEED_TIME_BUDGET_MS) break;
      var candidate = blobSeed(w, h);
      var score = scoreSeed(candidate, w, h);
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    }
    return best || blobSeed(w, h);
  }

  function reseed() {
    grid = bestSeed(cols, rows);
    vx = new Float32Array(cols * rows);
    vy = new Float32Array(cols * rows);
  }

  function setup(preserve) {
    var oldCols = cols, oldRows = rows, oldGrid = grid, oldVx = vx, oldVy = vy;

    cols = Math.ceil(window.innerWidth / CELL);
    rows = Math.ceil(window.innerHeight / CELL);
    canvas.width = cols * CELL;
    canvas.height = rows * CELL;

    if (preserve && oldGrid) {
      grid = new Uint8Array(cols * rows);
      vx = new Float32Array(cols * rows);
      vy = new Float32Array(cols * rows);
      var w = Math.min(cols, oldCols);
      var h = Math.min(rows, oldRows);
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var ni = idx(x, y);
          var oi = y * oldCols + x;
          grid[ni] = oldGrid[oi];
          vx[ni] = oldVx[oi];
          vy[ni] = oldVy[oi];
        }
      }
    } else {
      reseed();
    }
  }

  function draw() {
    var color = themeColor();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var size = CELL * 0.72;
    var offset = (CELL - size) / 2;
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var i = idx(x, y);
        if (!grid[i]) continue;
        var speed = Math.min(1, Math.hypot(vx[i], vy[i]));
        var alpha = 0.34 + 0.6 * speed;
        ctx.fillStyle = 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + alpha + ')';
        ctx.fillRect(x * CELL + offset, y * CELL + offset, size, size);
      }
    }
  }

  function tick() {
    var nextGrid = new Uint8Array(cols * rows);
    var nextVx = new Float32Array(cols * rows);
    var nextVy = new Float32Array(cols * rows);
    var changed = false;
    var population = 0;

    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var i = idx(x, y);
        var alive = grid[i];
        var n = 0, sumVx = 0, sumVy = 0;
        for (var dy = -1; dy <= 1; dy++) {
          for (var dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            var ni = idx((x + dx + cols) % cols, (y + dy + rows) % rows);
            if (grid[ni]) {
              n++;
              sumVx += vx[ni];
              sumVy += vy[ni];
            }
          }
        }
        var willLive = alive ? (n === 2 || n === 3) : n === 3;
        nextGrid[i] = willLive ? 1 : 0;
        if (willLive) {
          population++;
          if (alive) {
            nextVx[i] = vx[i] * VELOCITY_DECAY;
            nextVy[i] = vy[i] * VELOCITY_DECAY;
          } else if (n > 0) {
            nextVx[i] = (sumVx / n) * VELOCITY_DECAY;
            nextVy[i] = (sumVy / n) * VELOCITY_DECAY;
          }
        }
        if (willLive !== !!alive) changed = true;
      }
    }

    grid = nextGrid;
    vx = nextVx;
    vy = nextVy;

    draw();

    if (!changed || population === 0) {
      if (!pauseTimeout) {
        pauseTimeout = setTimeout(function () {
          pauseTimeout = null;
          reseed();
          draw();
        }, STILL_PAUSE_MS);
      }
    }
  }

  function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      if (pauseTimeout) {
        clearTimeout(pauseTimeout);
        pauseTimeout = null;
      }
      setup(true);
      draw();
    }, 200);
  }

  function start() {
    canvas = document.createElement('canvas');
    canvas.id = 'life-bg';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    ctx = canvas.getContext('2d');

    setup(false);
    draw();

    setInterval(function () {
      if (document.hidden) return;
      tick();
    }, TICK_MS);

    window.addEventListener('resize', handleResize);
    window.addEventListener('themechange', function () {
      draw();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
