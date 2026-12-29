/* ==========================================================================
   3D Particle Flower Bouquet — Pure HTML5 Canvas Point-Cloud Renderer
   7 Presets: Lily, Rose, Lotus, Sunflower, Lavender, Hydrangea, Mixed Bouquet
   Author: Samar Shubham (github.com/sleepysam11)
   ========================================================================== */

(() => {
  const canvas = document.getElementById("bouquetCanvas");
  const ctx = canvas.getContext("2d");
  const heading = document.getElementById("presetHeading");
  const presetBar = document.getElementById("presetBar");
  const toggleSpinBtn = document.getElementById("toggleSpinBtn");
  const resetViewBtn = document.getElementById("resetViewBtn");

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let rotY = 0.25;
  let rotX = -0.22;
  let zoom = 1.55;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let particles = [];
  let ambientDust = [];

  const TAU = Math.PI * 2;
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

  const PRESET_TITLES = {
    lily: "Stargazer Lily Bouquet",
    rose: "Crimson Velvet Rose",
    lotus: "Luminous Lotus Bloom",
    sunflower: "Golden Fibonacci Sunflower",
    lavender: "Twilight Lavender Sprigs",
    hydrangea: "Hydrangea Bouquet",
    mixed: "Mixed Particle Bouquet",
  };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addPoint(list, x, y, z, color, size = 1.8, alpha = 0.88) {
    list.push({
      x,
      y,
      z,
      color,
      size,
      alpha,
      phase: Math.random() * TAU,
    });
  }

  function addStemAndLeaves(list, baseX, baseZ, topX, topY, topZ, leafCount = 4) {
    const steps = 46;
    for (let i = 0; i <= steps; i++) {
      const s = i / steps;
      const curve = Math.sin(s * Math.PI) * 8;
      const x = baseX + (topX - baseX) * s + curve * 0.35;
      const y = 175 + (topY - 175) * s;
      const z = baseZ + (topZ - baseZ) * s;
      const col = i % 2 === 0 ? "52, 211, 153" : "16, 185, 129";
      addPoint(list, x, y, z, col, 1.9, 0.82);
    }

    // Veined emerald & lime leaves along lower/mid stem
    for (let l = 0; l < leafCount; l++) {
      const s = 0.28 + (l / Math.max(1, leafCount)) * 0.42;
      const sx = baseX + (topX - baseX) * s;
      const sy = 175 + (topY - 175) * s;
      const sz = baseZ + (topZ - baseZ) * s;
      const dirAngle = l * 2.1 + Math.random() * 0.4;
      const dx = Math.cos(dirAngle);
      const dz = Math.sin(dirAngle);

      for (let u = 0; u < 24; u++) {
        const len = (u / 24) * 58;
        const halfW = Math.sin((u / 24) * Math.PI) * 18;
        for (let v = -4; v <= 4; v++) {
          const wOff = (v / 4) * halfW;
          const lx = sx + dx * len - dz * wOff;
          const ly = sy - len * 0.32 + Math.abs(wOff) * 0.14;
          const lz = sz + dz * len + dx * wOff;
          const isVein = v === 0 || u % 6 === 0;
          const col = isVein ? "163, 230, 53" : "34, 197, 94";
          addPoint(list, lx, ly, lz, col, isVein ? 1.7 : 1.4, isVein ? 0.9 : 0.65);
        }
      }
    }
  }

  function addHydrangeaCluster(list, cx, cy, cz, radius, palette) {
    // Cluster of small 4-petal florets distributed over an upper dome
    const florets = 28;
    for (let f = 0; f < florets; f++) {
      const phi = Math.acos(1 - (2 * (f + 0.5)) / (florets * 1.35));
      const theta = f * GOLDEN_ANGLE * 2.3;
      const fx = cx + Math.sin(phi) * Math.cos(theta) * radius;
      const fy = cy - Math.cos(phi) * radius * 0.85;
      const fz = cz + Math.sin(phi) * Math.sin(theta) * radius;
      const col = palette[f % palette.length];

      for (let p = 0; p < 4; p++) {
        const pang = (p / 4) * TAU + f * 0.4;
        for (let r = 2; r <= 12; r += 2.2) {
          for (let a = -0.35; a <= 0.35; a += 0.35) {
            const px = fx + Math.cos(pang + a) * r;
            const pz = fz + Math.sin(pang + a) * r;
            const py = fy + Math.sin(r * 0.25) * 2.5;
            addPoint(list, px, py, pz, col, 1.9, 0.86);
          }
        }
      }
      addPoint(list, fx, fy, fz, "255, 245, 220", 2.2, 0.95);
    }
  }

  function addRoseHead(list, cx, cy, cz, scale, colorA, colorB) {
    const count = 780;
    for (let i = 0; i < count; i++) {
      const frac = i / count;
      const theta = i * GOLDEN_ANGLE;
      const r = Math.sqrt(frac) * 46 * scale;
      const petalCup = Math.sin(frac * Math.PI * 1.15) * 28 * scale;
      const wave = Math.sin(theta * 5) * 4.5 * frac;
      const px = cx + Math.cos(theta) * r;
      const pz = cz + Math.sin(theta) * r;
      const py = cy - petalCup + wave + frac * 14 * scale;
      const col = frac < 0.38 ? colorA : colorB;
      addPoint(list, px, py, pz, col, 2.0, 0.88);
    }
  }

  function addLilyHead(list, cx, cy, cz, scale) {
    const petals = 6;
    for (let p = 0; p < petals; p++) {
      const baseAng = (p / petals) * TAU;
      for (let u = 0; u < 36; u++) {
        const s = u / 35;
        const spread = s * 66 * scale;
        const widthSpan = Math.sin(s * Math.PI) * 19 * scale;
        for (let w = -5; w <= 5; w++) {
          const wNorm = w / 5;
          const ang = baseAng + wNorm * 0.22;
          const px = cx + Math.cos(ang) * spread - Math.sin(baseAng) * wNorm * widthSpan * 0.4;
          const pz = cz + Math.sin(ang) * spread + Math.cos(baseAng) * wNorm * widthSpan * 0.4;
          const py = cy - (1 - Math.pow(s - 0.35, 2)) * 28 * scale + Math.pow(s, 2.2) * 32 * scale;
          const col = s < 0.28 ? "250, 204, 21" : Math.abs(wNorm) < 0.25 ? "244, 114, 182" : "248, 250, 252";
          addPoint(list, px, py, pz, col, 1.85, 0.88);
        }
      }
    }
    // Golden stamens
    for (let s = 0; s < 6; s++) {
      const ang = (s / 6) * TAU + 0.2;
      for (let k = 0; k < 12; k++) {
        const frac = k / 11;
        addPoint(
          list,
          cx + Math.cos(ang) * frac * 22 * scale,
          cy - frac * 26 * scale,
          cz + Math.sin(ang) * frac * 22 * scale,
          k > 9 ? "251, 191, 36" : "254, 240, 138",
          k > 9 ? 2.6 : 1.5,
          0.95
        );
      }
    }
  }

  function addLotusHead(list, cx, cy, cz, scale) {
    for (let ring = 0; ring < 3; ring++) {
      const petals = 8 + ring * 4;
      const tilt = 0.35 + ring * 0.32;
      for (let p = 0; p < petals; p++) {
        const ang = (p / petals) * TAU + ring * 0.22;
        for (let u = 0; u < 24; u++) {
          const s = u / 23;
          const dist = (14 + s * (38 + ring * 12)) * scale * tilt;
          const halfW = Math.sin(s * Math.PI) * 14 * scale;
          for (let v = -3; v <= 3; v++) {
            const vn = v / 3;
            const px = cx + Math.cos(ang) * dist - Math.sin(ang) * vn * halfW;
            const pz = cz + Math.sin(ang) * dist + Math.cos(ang) * vn * halfW;
            const py = cy - Math.sin(s * Math.PI * 0.8) * (36 - ring * 9) * scale + ring * 6;
            const col = s > 0.65 ? "244, 114, 182" : "253, 242, 248";
            addPoint(list, px, py, pz, col, 1.85, 0.86);
          }
        }
      }
    }
    for (let i = 0; i < 80; i++) {
      const th = i * GOLDEN_ANGLE;
      const r = Math.sqrt(i / 80) * 14 * scale;
      addPoint(list, cx + Math.cos(th) * r, cy - 12 * scale, cz + Math.sin(th) * r, "250, 204, 21", 2.1, 0.96);
    }
  }

  function addSunflowerHead(list, cx, cy, cz, scale) {
    // Fibonacci seed disk
    for (let i = 0; i < 320; i++) {
      const th = i * GOLDEN_ANGLE;
      const r = Math.sqrt(i / 320) * 28 * scale;
      const col = i < 120 ? "120, 53, 15" : "217, 119, 6";
      addPoint(list, cx + Math.cos(th) * r, cy - 6 * scale, cz + Math.sin(th) * r, col, 2.1, 0.92);
    }
    // Radiating golden petals
    const petals = 28;
    for (let p = 0; p < petals; p++) {
      const ang = (p / petals) * TAU;
      for (let u = 0; u < 20; u++) {
        const s = u / 19;
        const r = (28 + s * 46) * scale;
        const halfW = Math.sin(s * Math.PI) * 8 * scale;
        for (let v = -2; v <= 2; v++) {
          const vn = v / 2;
          const px = cx + Math.cos(ang) * r - Math.sin(ang) * vn * halfW;
          const pz = cz + Math.sin(ang) * r + Math.cos(ang) * vn * halfW;
          const py = cy - 4 * scale + s * 6 * scale;
          const col = s < 0.35 ? "245, 158, 11" : "250, 204, 21";
          addPoint(list, px, py, pz, col, 1.9, 0.9);
        }
      }
    }
  }

  function addLavenderSpike(list, cx, cy, cz, heightSpan) {
    for (let i = 0; i < 380; i++) {
      const s = i / 380;
      const ang = i * GOLDEN_ANGLE * 2.0;
      const r = (1 - s * 0.65) * 14 + Math.random() * 4;
      const py = cy + 20 - s * heightSpan;
      const col = i % 3 === 0 ? "192, 132, 252" : i % 3 === 1 ? "167, 139, 250" : "232, 121, 249";
      addPoint(list, cx + Math.cos(ang) * r, py, cz + Math.sin(ang) * r, col, 2.0, 0.88);
    }
  }

  function buildPreset(name) {
    particles = [];
    heading.textContent = PRESET_TITLES[name] || "Particle Bouquet";

    if (name === "hydrangea") {
      const clusters = [
        [0, -68, 0, 52, ["56, 189, 248", "125, 211, 252", "244, 114, 182"]],
        [-58, -30, 28, 44, ["244, 114, 182", "249, 168, 212", "125, 211, 252"]],
        [56, -32, -24, 45, ["96, 165, 250", "56, 189, 248", "192, 132, 252"]],
        [-22, -16, -54, 40, ["147, 197, 253", "244, 114, 182", "56, 189, 248"]],
        [34, -18, 52, 42, ["249, 168, 212", "125, 211, 252", "56, 189, 248"]],
      ];
      clusters.forEach(([x, y, z, r, pal], idx) => {
        addStemAndLeaves(particles, x * 0.2, z * 0.2, x, y + 18, z, idx < 3 ? 3 : 2);
        addHydrangeaCluster(particles, x, y, z, r, pal);
      });
    } else if (name === "rose") {
      const heads = [
        [0, -78, 0, 1.05, "225, 29, 72", "251, 113, 133"],
        [-56, -42, 32, 0.85, "190, 18, 60", "244, 63, 94"],
        [56, -36, -24, 0.88, "225, 29, 72", "253, 164, 175"],
        [8, -30, 56, 0.82, "244, 63, 94", "254, 205, 211"],
      ];
      heads.forEach(([x, y, z, s, c1, c2]) => {
        addStemAndLeaves(particles, x * 0.2, z * 0.2, x, y + 14, z, 3);
        addRoseHead(particles, x, y, z, s, c1, c2);
      });
    } else if (name === "lily") {
      const heads = [
        [0, -74, 0, 1.05],
        [-58, -36, 34, 0.86],
        [58, -38, -28, 0.88],
      ];
      heads.forEach(([x, y, z, s]) => {
        addStemAndLeaves(particles, x * 0.15, z * 0.15, x, y + 16, z, 4);
        addLilyHead(particles, x, y, z, s);
      });
    } else if (name === "lotus") {
      addStemAndLeaves(particles, 0, 0, 0, -40, 0, 4);
      addLotusHead(particles, 0, -56, 0, 1.15);
      addStemAndLeaves(particles, -18, 12, -72, -16, 32, 2);
      addLotusHead(particles, -72, -26, 32, 0.72);
      addStemAndLeaves(particles, 16, -10, 74, -20, -28, 2);
      addLotusHead(particles, 74, -30, -28, 0.72);
    } else if (name === "sunflower") {
      const heads = [
        [0, -76, 0, 1.05],
        [-64, -34, 30, 0.82],
        [62, -38, -26, 0.85],
      ];
      heads.forEach(([x, y, z, s]) => {
        addStemAndLeaves(particles, x * 0.18, z * 0.18, x, y + 14, z, 4);
        addSunflowerHead(particles, x, y, z, s);
      });
    } else if (name === "lavender") {
      const spikes = [
        [0, -42, 0, 115],
        [-38, -28, 22, 102],
        [40, -32, -18, 108],
        [-18, -24, -42, 95],
        [24, -22, 42, 98],
        [-62, -12, -10, 88],
        [64, -14, 14, 90],
      ];
      spikes.forEach(([x, y, z, h]) => {
        addStemAndLeaves(particles, x * 0.25, z * 0.25, x, y + 18, z, 2);
        addLavenderSpike(particles, x, y, z, h);
      });
    } else {
      // Mixed Bouquet
      addStemAndLeaves(particles, 0, 0, 0, -64, 0, 4);
      addRoseHead(particles, 0, -76, 0, 0.96, "225, 29, 72", "251, 113, 133");

      addStemAndLeaves(particles, -12, 10, -56, -24, 34, 3);
      addHydrangeaCluster(particles, -56, -38, 34, 42, ["56, 189, 248", "125, 211, 252", "244, 114, 182"]);

      addStemAndLeaves(particles, 14, -8, 56, -26, -28, 3);
      addLilyHead(particles, 56, -42, -28, 0.85);

      addStemAndLeaves(particles, -8, -12, -24, -14, -52, 2);
      addLavenderSpike(particles, -24, -36, -52, 96);

      addStemAndLeaves(particles, 10, 12, 34, -16, 54, 2);
      addSunflowerHead(particles, 34, -32, 54, 0.72);
    }

    // Floating firefly pollen dust
    ambientDust = Array.from({ length: 65 }, () => ({
      x: (Math.random() - 0.5) * 340,
      y: (Math.random() - 0.5) * 320,
      z: (Math.random() - 0.5) * 340,
      phase: Math.random() * TAU,
    }));
  }

  function renderFrame(ts) {
    const time = ts * 0.001;
    if (autoSpin && !dragging) {
      rotY += 0.0045;
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const fov = 560 * zoom * Math.min(width, height) / 760;
    const cx = width * 0.5;
    const cy = height * 0.56;

    const projected = [];
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const sway = Math.sin(time * 1.4 + p.phase) * 1.4;
      const px0 = p.x + sway;
      const py0 = p.y;
      const pz0 = p.z;

      const x1 = px0 * cosY - pz0 * sinY;
      const z1 = px0 * sinY + pz0 * cosY;
      const y2 = py0 * cosX - z1 * sinX;
      const z2 = py0 * sinX + z1 * cosX;

      const depth = fov + z2 + 260;
      if (depth <= 20) continue;
      const scale = fov / depth;
      projected.push({
        sx: cx + x1 * scale,
        sy: cy + y2 * scale,
        r: Math.max(0.6, p.size * scale * 0.85),
        z: z2,
        color: p.color,
        alpha: p.alpha * 0.44 * (0.85 + 0.15 * Math.sin(time * 2.2 + p.phase)),
      });
    }

    projected.sort((a, b) => b.z - a.z);

    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < projected.length; i++) {
      const pt = projected[i];
      ctx.fillStyle = `rgba(${pt.color}, ${pt.alpha})`;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, pt.r, 0, TAU);
      ctx.fill();
    }

    // Ambient floating pollen particles
    for (let i = 0; i < ambientDust.length; i++) {
      const d = ambientDust[i];
      const dx = d.x + Math.sin(time * 0.6 + d.phase) * 14;
      const dy = d.y + Math.cos(time * 0.5 + d.phase) * 10;
      const x1 = dx * cosY - d.z * sinY;
      const z1 = dx * sinY + d.z * cosY;
      const depth = fov + z1 + 260;
      if (depth <= 20) continue;
      const scale = fov / depth;
      const alpha = 0.22 + 0.22 * Math.sin(time * 1.8 + d.phase);
      ctx.fillStyle = `rgba(186, 230, 253, ${alpha})`;
      ctx.beginPath();
      ctx.arc(cx + x1 * scale, cy + dy * scale, 1.3 * scale, 0, TAU);
      ctx.fill();
    }

    requestAnimationFrame(renderFrame);
  }

  // Pointer & Wheel Controls
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.008;
    rotX = Math.max(-1.1, Math.min(0.65, rotX + (e.clientY - lastY) * 0.006));
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom = Math.max(0.65, Math.min(1.75, zoom - e.deltaY * 0.0008));
    },
    { passive: false }
  );

  presetBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-pill");
    if (!btn) return;
    presetBar.querySelectorAll(".preset-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    buildPreset(btn.dataset.preset);
  });

  toggleSpinBtn.addEventListener("click", () => {
    autoSpin = !autoSpin;
    toggleSpinBtn.textContent = autoSpin ? "Pause Spin" : "Resume Spin";
  });

  resetViewBtn.addEventListener("click", () => {
    rotY = 0.25;
    rotX = -0.22;
    zoom = 1.55;
  });

  window.addEventListener("resize", resize);
  resize();
  buildPreset("hydrangea");
  requestAnimationFrame(renderFrame);
})();
