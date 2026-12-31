// Year-end scene: sunset on 2026, stars, then 2027 and fireworks.
// Starts when the "pani piya" card is closed.
(function () {
  function playNewYear() {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:100;opacity:0;transition:opacity 1.5s;overflow:hidden";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    const caption = document.createElement("p");
    caption.style.cssText = "position:absolute;left:8%;right:8%;top:62%;margin:0;text-align:center;color:#fff;font:600 30px 'Dancing Script',cursive;text-shadow:0 2px 12px #000;transition:opacity 0.8s";
    const back = document.createElement("button");
    back.textContent = "Back to your tree 🌸";
    back.style.cssText = "position:absolute;left:50%;bottom:40px;transform:translateX(-50%);white-space:nowrap;display:none";
    box.append(canvas, caption, back);
    document.body.appendChild(box);
    requestAnimationFrame(() => (box.style.opacity = 1));

    const g = canvas.getContext("2d");
    const w = window.innerWidth, h = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    g.scale(ratio, ratio);

    const stars = Array.from({ length: 110 }, () => [Math.random() * w, Math.random() * h * 0.8, Math.random() * 1.5 + 0.4, Math.random() * 6]);
    const colours = ["#ffc4dc", "#ffe3ee", "#ffd76a", "#ff8fbd"];
    const dots = Array.from({ length: 750 }, (_, i) => ({
      x: Math.random() * w, y: h + Math.random() * h * 0.3, tx: 0, ty: 0,
      c: colours[i % 4], s: Math.random() * 1.4 + 1.3,
    }));
    let sparks = [];

    // find the points that spell a word, and send the dots there
    function spell(word) {
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const p = c.getContext("2d");
      p.font = "bold " + Math.min(w * 0.3, 190) + "px Quicksand, sans-serif";
      p.textAlign = "center";
      p.textBaseline = "middle";
      p.fillText(word, w / 2, h * 0.4);
      const data = p.getImageData(0, 0, w, h).data;
      const points = [];
      for (let y = 0; y < h; y += 3)
        for (let x = 0; x < w; x += 3)
          if (data[(y * w + x) * 4 + 3] > 128) points.push([x, y]);
      points.sort(() => Math.random() - 0.5);
      dots.forEach((d, i) => ([d.tx, d.ty] = points[i % points.length]));
    }

    function scatter() {
      dots.forEach((d) => {
        d.tx = Math.random() * w;
        d.ty = Math.random() * h;
      });
    }

    function firework() {
      const x = w * (0.15 + Math.random() * 0.7);
      const y = h * (0.1 + Math.random() * 0.4);
      const c = colours[Math.floor(Math.random() * 4)];
      for (let i = 0; i < 46; i++) {
        const a = (i / 46) * Math.PI * 2;
        const v = 1.5 + Math.random() * 2;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c });
      }
    }

    function say(text) {
      caption.style.opacity = 0;
      setTimeout(() => { caption.textContent = text; caption.style.opacity = 1; }, 500);
    }

    const timers = [];
    const later = (ms, fn) => timers.push(setTimeout(fn, ms));
    let showDots = false, running = true, fireworks;

    say("the last sunset of 2026...");
    later(5000, () => { showDots = true; spell("2026"); say("thank you for every moment of it"); });
    later(10000, () => { scatter(); say("and now..."); });
    later(12000, () => {
      spell("2027");
      say("Happy New Year, jj! Here's to us 💗");
      firework();
      fireworks = setInterval(firework, 700);
    });
    later(16000, () => (back.style.display = "block"));

    const start = performance.now();
    function draw(now) {
      if (!running) return;
      const t = (now - start) / 1000;
      const night = Math.min(1, t / 5); // 0 = sunset, 1 = night

      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#1b1440");
      sky.addColorStop(0.6, night < 1 ? `rgb(${190 - 130 * night},${90 - 50 * night},${130 - 30 * night})` : "#3c2864");
      sky.addColorStop(1, `rgb(${255 - 145 * night},${170 - 100 * night},${120 + 5 * night})`);
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);

      // the setting sun
      if (night < 1) {
        g.fillStyle = "#ffd9a0";
        g.shadowColor = "#ffb070";
        g.shadowBlur = 50;
        g.beginPath();
        g.arc(w / 2, h * 0.45 + night * h * 0.6, 55, 0, Math.PI * 2);
        g.fill();
        g.shadowBlur = 0;
      }

      g.fillStyle = "#fff";
      stars.forEach(([x, y, r, o]) => {
        g.globalAlpha = night * (0.5 + 0.5 * Math.sin(t * 2 + o));
        g.fillRect(x, y, r, r);
      });
      g.globalAlpha = 1;

      if (showDots) {
        dots.forEach((d) => {
          d.x += (d.tx - d.x) * 0.055;
          d.y += (d.ty - d.y) * 0.055;
          g.fillStyle = d.c;
          g.beginPath();
          g.arc(d.x + Math.sin(t * 3 + d.tx) * 0.8, d.y, d.s, 0, Math.PI * 2);
          g.fill();
        });
      }

      sparks = sparks.filter((s) => s.life > 0);
      sparks.forEach((s) => {
        s.x += s.vx; s.y += s.vy; s.vy += 0.025; s.life -= 0.012;
        g.globalAlpha = Math.max(0, s.life);
        g.fillStyle = s.c;
        g.fillRect(s.x, s.y, 3, 3);
      });
      g.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);

    back.addEventListener("click", function () {
      timers.forEach(clearTimeout);
      clearInterval(fireworks);
      box.style.opacity = 0;
      setTimeout(() => { running = false; box.remove(); }, 1500);
    });
  }

  document.querySelector("#close-dialog").addEventListener("click", () => setTimeout(playNewYear, 800));

  // for testing: open index.html?newyear
  if (location.search === "?newyear") playNewYear();
})();
