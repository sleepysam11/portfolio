/* ==========================================================================
   SAMAR SHUBHAM — PORTFOLIO INTERACTIVITY
   ========================================================================== */

(() => {
  const EMAIL = "samar.shubham1817@gmail.com";
  const GITHUB_USER = "sleepysam11";

  // ------------------------------------------------------------------------
  // 1. Sticky Top Bar & Subtle Hero Parallax
  // ------------------------------------------------------------------------
  const topBar = document.getElementById("topBar");
  const backdrop = document.getElementById("portfolioBackdrop");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      topBar.classList.add("scrolled");
    } else {
      topBar.classList.remove("scrolled");
    }
  });

  if (!prefersReducedMotion && backdrop) {
    window.addEventListener("mousemove", (event) => {
      const xShift = ((event.clientX / window.innerWidth) - 0.5) * -18;
      const yShift = ((event.clientY / window.innerHeight) - 0.5) * -10;
      backdrop.style.transform = `translate(calc(-50% + ${xShift}px), ${yShift}px)`;
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Reveal Observer
  // ------------------------------------------------------------------------
  const revealNodes = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealNodes.forEach((el) => observer.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add("visible"));
  }

  // ------------------------------------------------------------------------
  // 3. Toast & Copy Email
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2400);
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmailBtn.textContent = "COPIED!";
      showToast(`Copied ${EMAIL}`);
      setTimeout(() => {
        copyEmailBtn.textContent = "COPY EMAIL";
      }, 2000);
    } catch {
      showToast(EMAIL);
    }
  });

  // ------------------------------------------------------------------------
  // 4. Interactive Skills Selector
  // ------------------------------------------------------------------------
  const skillDetails = {
    python:
      "<strong>PYTHON:</strong> Building CRT ASCII Skyline generative shaders (NumPy + Pillow), CLI utilities, number converters, and backend logic (ExForge &amp; Digital Detective).",
    html:
      "<strong>HTML5:</strong> Structuring clean, semantic, accessible web pages and interactive UI dashboards from scratch.",
    css:
      "<strong>CSS3:</strong> Crafting responsive layouts, editorial typography systems, dark-mode glassmorphism, and subtle animations.",
    cli:
      "<strong>CLI / TERMINAL:</strong> Navigating macOS/Unix shells, running Python workflows, managing permissions, and building terminal interfaces.",
    git:
      "<strong>GIT:</strong> Daily branching, staging, meaningful commit histories, resolving diffs, and clean PR workflows.",
    github:
      "<strong>GITHUB:</strong> Collaborating across forks, submitting Pull Requests (tj-git-extras, first-contributions), and maintaining public + private repos.",
    bots:
      "<strong>DISCORD.JS (BOTS):</strong> Built Velvet & Neko Bots in Node.js — featuring /setup-server automation, /proxy reposting, AutoMod sync, tickets, and Docker 24/7 health checks.",
    web:
      "<strong>UI / WEB DESIGN:</strong> Crafting sleek, high-contrast, interactive web experiences from clean editorial layouts.",
    games:
      "<strong>GAME DEV (GOAL):</strong> Driven by a childhood love for playing games — learning interactive canvas loops and game mechanics to build games next."
  };

  const skillsWall = document.getElementById("skillsWall");
  const skillDetailBox = document.getElementById("skillDetailBox");

  skillsWall?.addEventListener("click", (event) => {
    const chip = event.target.closest(".skill-chip");
    if (!chip) return;

    skillsWall.querySelectorAll(".skill-chip").forEach((btn) => btn.classList.remove("active"));
    chip.classList.add("active");
    const key = chip.dataset.skill;
    if (key && skillDetails[key]) {
      skillDetailBox.innerHTML = skillDetails[key];
    }
  });

  // ------------------------------------------------------------------------
  // 5. Expandable "View All Projects" Drawer
  // ------------------------------------------------------------------------
  const toggleBtn = document.getElementById("toggleAllProjectsBtn");
  const toggleLabel = document.getElementById("toggleAllProjectsLabel");
  const drawer = document.getElementById("allProjectsDrawer");

  toggleBtn?.addEventListener("click", () => {
    const isHidden = drawer.hasAttribute("hidden");
    if (isHidden) {
      drawer.removeAttribute("hidden");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleLabel.textContent = "HIDE EXTRA BUILDS";
    } else {
      drawer.setAttribute("hidden", "");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleLabel.textContent = "VIEW ALL PROJECTS & LABS";
    }
  });

  // ------------------------------------------------------------------------
  // 6. Project Case Study Modal
  // ------------------------------------------------------------------------
  const projectsData = {
    exforge: {
      kicker: "01 // DEVFORGE × HACKTOBERFEST 2026 (MLH)",
      title: "EXFORGE",
      summary:
        "An open-source AI Pull Request reviewer powered by open-weight models (Gemma 2 & Llama 3.1). For my fork and team build, I focused on elevating the front-end experience and UI architecture.",
      highlights: [
        "Redesigned the web dashboard with high-contrast dark mode, tabs, and clean diff inspection.",
        "Built the interactive Side-by-Side split code comparison view and ChatGPT-style prompt capsule front page.",
        "Added luxury obsidian UI styling and an interactive animated desktop dev mascot."
      ],
      tags: ["HTML5", "CSS3", "Python", "UI Architecture", "Git"],
      url: "https://github.com/sleepysam11/ex-Forge"
    },
    skyline: {
      kicker: "02 // CREATIVE CODING · PYTHON + NUMPY + PILLOW",
      title: "CRT ASCII SKYLINE",
      summary:
        "A procedural Python creative-coding engine rendering a midnight city skyline with looping fireworks, drifting snowfall, multi-octave value noise, ordered 4×4 Bayer dithering, ASCII mosaic synthesis, and CRT scanlines.",
      highlights: [
        "skyline_crt.py exports a seamless 24 fps animated GIF, split-screen MP4 code-showcase reel via FFmpeg, and frame stills.",
        "live_cli.py plays the animated 24-bit TrueColor ASCII skyline directly inside any macOS/Linux terminal.",
        "Built completely from scratch in Python using NumPy, Pillow, and custom CRT/Bayer shader math."
      ],
      tags: ["Python", "NumPy", "Pillow (PIL)", "FFmpeg", "ASCII & Shaders"],
      url: "https://github.com/sleepysam11/crt-ascii-skyline"
    },
    velvet: {
      kicker: "03 // PRIVATE REPO · DISCORD.JS + DOCKER",
      title: "VELVET & NEKO BOTS",
      summary:
        "A dual-bot Node.js & discord.js v14 automation suite built for private server security, helper proxying, and full community infrastructure.",
      highlights: [
        "Personal Helper Bot: locked to one server with @mention/name auto-replies, /proxy disappear-and-repost mode, anti-spam, and join-raid protection.",
        "Velvet Bot: automated /setup-server blueprint (channels, roles, panels & 24/7 AutoMod sync), tickets, XP leveling, Petals economy, games, confessions & voice notes.",
        "24/7 Cloud Ready: includes Dockerfile, Render/Procfile configs, and an HTTP /health check endpoint."
      ],
      tags: ["JavaScript", "discord.js v14", "Node.js", "AutoMod API", "Docker"],
      isPrivate: true,
      url: "mailto:samar.shubham1817@gmail.com?subject=Velvet%20%26%20Neko%20Bots%20Walkthrough"
    },
    asciistudio: {
      kicker: "04 // PYTHON CREATIVE CODING · 6 ARTWORKS",
      title: "ASCII ART STUDIO",
      summary:
        "A modular Python generative art collection featuring 6 animated ASCII & pixel artworks powered by NumPy, Pillow, 4×4 Bayer dithering, CRT scanline shaders, and 24-bit ANSI terminal playback.",
      highlights: [
        "01 Crimson Dragon Eye & 02 Seasonal Lakeside (Summer → Autumn → Winter with volumetric sunbeams, rope swing & leaping fish ripples).",
        "03 ASCII Eyes Particle Draw-In, 04 Festive Lights Cat & 05 Gift Box Kitten.",
        "06 Starry Night Digits Mosaic — swirling Post-Impressionist sky & crescent moon rendered strictly with digits 0–9."
      ],
      tags: ["Python", "NumPy", "Pillow (PIL)", "Bayer Dither", "ANSI CLI"],
      url: "https://github.com/sleepysam11/ascii-art-studio"
    },
    bouquet: {
      kicker: "05 // INTERACTIVE 3D WEBGL/CANVAS · HTML + CSS + JS",
      title: "PARTICLE FLOWER BOUQUET",
      summary:
        "A standalone 3D point-cloud particle flower bouquet rendered at 60fps on a pure black HTML5 Canvas with drag-to-orbit camera controls, scroll zoom, and glowing veined leaves.",
      highlights: [
        "Includes 7 selectable presets: Lily, Rose, Lotus, Sunflower, Lavender, Hydrangea, and Mixed Bouquet.",
        "Built with golden-angle Fibonacci phyllotaxis, additive canvas blending, and gentle floating pollen particles.",
        "Hosted live right alongside this portfolio at /bouquet/ and open-sourced on GitHub."
      ],
      tags: ["HTML5 Canvas", "CSS3", "Vanilla JS", "3D Projection", "Point Clouds"],
      url: "https://github.com/sleepysam11/particle-flower-bouquet",
      demoUrl: "bouquet/"
    },
    detective: {
      kicker: "06 // COMPUTER SYSTEMS & CLI MISSIONS",
      title: "DIGITAL DETECTIVE",
      summary:
        "A 9-mission deep dive connecting low-level computer theory with real terminal automation, Python programming, Git workflows, and computer networking.",
      highlights: [
        "Built and verified Python tools including number_converter.py for decimal, binary, and hexadecimal conversion.",
        "Completed hands-on missions across IPOS hardware, OS processes & file permissions, UTF-8 encoding, and networking (DNS, routers, client-server).",
        "Documented every stage cleanly with separate per-mission Git commits and Pull Request history."
      ],
      tags: ["Python", "Terminal CLI", "OS & Networking", "Git & PRs"],
      url: "https://github.com/sleepysam11/digital-detective-8556"
    },
    gitextras: {
      kicker: "07 // OPEN SOURCE CONTRIBUTIONS",
      title: "GIT EXTRAS & OSS",
      summary:
        "Hands-on open-source collaboration practicing real-world Git workflows: forking upstream repositories, verifying CLI behavior, improving docs, and submitting clean Pull Requests.",
      highlights: [
        "Opened 5 Pull Requests (#21–#25) on nst-org/tj-git-extras covering git-unlock, git-create-branch verification, git-merge-repo edge cases, git-utimes wording, and git-fork setup docs.",
        "Authored and merged Pull Request #124925 on firstcontributions/first-contributions.",
        "Built confidence navigating upstream forks, branches, and code review feedback via CLI."
      ],
      tags: ["Git", "GitHub", "Shell / CLI", "Documentation", "Pull Requests"],
      url: "https://github.com/sleepysam11/tj-git-extras"
    }
  };

  const projectModal = document.getElementById("projectModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");
  const modalLink = document.getElementById("modalLink");
  const modalDemoLink = document.getElementById("modalDemoLink");

  function openProjectModal(key) {
    const data = projectsData[key];
    if (!data) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights.map((item) => `<div>${item}</div>`).join("");
    modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
    modalLink.href = data.url;
    const linkLabel = modalLink.querySelector("span:first-child");
    const linkArrow = modalLink.querySelector("span:last-child");
    if (data.isPrivate) {
      modalLink.removeAttribute("target");
      modalLink.removeAttribute("rel");
      if (linkLabel) linkLabel.textContent = "PRIVATE REPO · REQUEST DEMO";
      if (linkArrow) linkArrow.textContent = "✉";
    } else {
      modalLink.setAttribute("target", "_blank");
      modalLink.setAttribute("rel", "noopener noreferrer");
      if (linkLabel) linkLabel.textContent = "OPEN ON GITHUB";
      if (linkArrow) linkArrow.textContent = "↗";
    }

    if (modalDemoLink) {
      if (data.demoUrl) {
        modalDemoLink.href = data.demoUrl;
        modalDemoLink.removeAttribute("hidden");
      } else {
        modalDemoLink.setAttribute("hidden", "");
      }
    }

    projectModal.removeAttribute("hidden");
    projectModal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modalEl) {
    modalEl.setAttribute("hidden", "");
    modalEl.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.project));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  document.getElementById("closeProjectModal")?.addEventListener("click", () => closeModal(projectModal));

  // ------------------------------------------------------------------------
  // 7. Interactive CLI Terminal Modal
  // ------------------------------------------------------------------------
  const cliModal = document.getElementById("cliModal");
  const cliOutput = document.getElementById("cliOutput");
  const cliForm = document.getElementById("cliForm");
  const cliInput = document.getElementById("cliInput");

  function openCliModal(autoCmd) {
    cliModal.removeAttribute("hidden");
    cliModal.setAttribute("aria-hidden", "false");
    setTimeout(() => cliInput.focus(), 60);
    if (autoCmd) {
      executeCliCommand(autoCmd);
    }
  }

  document.getElementById("openCliBtn")?.addEventListener("click", () => openCliModal());
  document.getElementById("storyCliBtn")?.addEventListener("click", () => openCliModal("whoami"));
  document.getElementById("closeCliModal")?.addEventListener("click", () => closeModal(cliModal));

  const cliCommands = {
    help:
      "Commands: <span class='cli-highlight'>whoami</span> · <span class='cli-highlight'>skills</span> · <span class='cli-highlight'>projects</span> · <span class='cli-highlight'>resume</span> · <span class='cli-highlight'>story</span> · <span class='cli-highlight'>hobbies</span> · <span class='cli-highlight'>dream</span> · <span class='cli-highlight'>play</span> · <span class='cli-highlight'>clear</span>",
    whoami:
      "Samar Shubham (GitHub: sleepysam11) — 1st-Year, 1st-Semester B.Tech Computer Science student at Newton School of Technology.",
    skills:
      "Core Stack: Python (NumPy, Pillow), HTML5, CSS3, Terminal CLI, Git &amp; GitHub, discord.js. Next up: JavaScript &amp; game development!",
    projects:
      "01. ExForge — AI PR review dashboard &amp; split diff UI (DevForge × MLH)<br>02. CRT ASCII Skyline — Generative Python animation with Bayer dithering &amp; CRT shader<br>03. Velvet &amp; Neko Bots — Dual discord.js v14 security, proxy &amp; community suite (Private Repo)<br>04. ASCII Art Studio — 6 generative Python ASCII artworks (Dragon Eye, Lakeside, Eyes, Cats, Starry Night)<br>05. Particle Flower Bouquet — Interactive 3D HTML5 Canvas (<a href='bouquet/' target='_blank' class='cli-highlight' style='text-decoration:underline'>Live Demo ↗</a>)<br>06. Digital Detective &amp; 07. Git Extras OSS PRs",
    resume:
      "Resume PDF ready: <a href='assets/Samar_Shubham_Resume.pdf' target='_blank' class='cli-highlight' style='text-decoration:underline'>Open Samar_Shubham_Resume.pdf ↗</a>",
    story:
      "Why Computer Science? Ever since I was a kid, I loved building things and playing games. CS lets me turn that imagination into real software.",
    hobbies:
      "Off-screen: Music, Football, Running, Trying New Things, Travelling &amp; Learning New Languages.",
    dream:
      "Mission: Become a great developer, build ultra-cool websites &amp; games, work with a great company, and build something meaningful for the world.",
    contact:
      "Email: samar.shubham1817@gmail.com | GitHub: github.com/sleepysam11"
  };

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function executeCliCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      cliOutput.innerHTML = "";
      return;
    }

    if (cmd === "play") {
      closeModal(cliModal);
      openGameModal();
      return;
    }

    const userRow = document.createElement("div");
    userRow.innerHTML = `<span class="cli-crimson">samar@nst:~$</span> ${escapeHtml(raw)}`;
    cliOutput.appendChild(userRow);

    const respRow = document.createElement("div");
    respRow.className = "cli-resp";
    respRow.innerHTML =
      cliCommands[cmd] ||
      `zsh: command not found: ${escapeHtml(raw)}. Try <span class="cli-highlight">help</span>.`;
    cliOutput.appendChild(respRow);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  cliForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    executeCliCommand(cliInput.value);
    cliInput.value = "";
  });

  document.querySelectorAll(".cli-chip").forEach((chip) => {
    chip.addEventListener("click", () => executeCliCommand(chip.dataset.cmd || ""));
  });

  // ------------------------------------------------------------------------
  // 8. Built-in Mini Arcade Game ("CRIMSON PULSE")
  // ------------------------------------------------------------------------
  const gameModal = document.getElementById("gameModal");
  const gameCanvas = document.getElementById("gameCanvas");
  const ctx = gameCanvas?.getContext("2d");
  const gameScoreEl = document.getElementById("gameScore");
  const gameBestEl = document.getElementById("gameBest");
  const gameOverlay = document.getElementById("gameOverlay");
  const gameOverlayTitle = document.getElementById("gameOverlayTitle");
  const gameOverlayMsg = document.getElementById("gameOverlayMsg");
  const startGameBtn = document.getElementById("startGameBtn");

  let bestScore = Number(localStorage.getItem("samar_arcade_best") || "0");
  if (gameBestEl) gameBestEl.textContent = String(bestScore);

  let gameRunning = false;
  let rafId = null;
  let score = 0;
  const player = { x: 240, y: 276, w: 46, h: 12, speed: 6 };
  const keys = { left: false, right: false };
  let entities = [];
  let spawnTick = 0;

  function openGameModal() {
    gameModal.removeAttribute("hidden");
    gameModal.setAttribute("aria-hidden", "false");
    drawIdleFrame();
  }

  function closeGameModal() {
    gameRunning = false;
    if (rafId) cancelAnimationFrame(rafId);
    closeModal(gameModal);
  }

  function drawIdleFrame() {
    if (!ctx) return;
    ctx.fillStyle = "#060608";
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  }

  function startRun() {
    score = 0;
    entities = [];
    spawnTick = 0;
    player.x = (gameCanvas.width - player.w) / 2;
    gameScoreEl.textContent = "0";
    gameOverlay.setAttribute("hidden", "");
    gameRunning = true;
    loopGame();
  }

  function endRun() {
    gameRunning = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem("samar_arcade_best", String(bestScore));
      gameBestEl.textContent = String(bestScore);
    }
    gameOverlayTitle.textContent = `SCORE: ${score}`;
    gameOverlayMsg.textContent = "Hit a crimson shard! Ready for another run?";
    startGameBtn.textContent = "PLAY AGAIN";
    gameOverlay.removeAttribute("hidden");
  }

  function loopGame() {
    if (!gameRunning || !ctx) return;

    if (keys.left) player.x -= player.speed;
    if (keys.right) player.x += player.speed;
    player.x = Math.max(8, Math.min(gameCanvas.width - player.w - 8, player.x));

    spawnTick += 1;
    if (spawnTick % 18 === 0) {
      const isSpark = Math.random() < 0.34;
      entities.push({
        x: 16 + Math.random() * (gameCanvas.width - 32),
        y: -14,
        r: isSpark ? 6 : 8,
        vy: (isSpark ? 2.8 : 3.2) + Math.min(score * 0.04, 3.2),
        isSpark
      });
    }

    ctx.fillStyle = "#060608";
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

    // Subtle grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let x = 0; x < gameCanvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, gameCanvas.height);
      ctx.stroke();
    }

    // Draw player paddle
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#ef2b37";
    ctx.shadowBlur = 12;
    ctx.fillRect(player.x, player.y, player.w, player.h);
    ctx.shadowBlur = 0;

    // Update & draw shards/sparks
    for (let i = entities.length - 1; i >= 0; i--) {
      const ent = entities[i];
      ent.y += ent.vy;

      ctx.beginPath();
      ctx.arc(ent.x, ent.y, ent.r, 0, Math.PI * 2);
      ctx.fillStyle = ent.isSpark ? "#f8fafc" : "#ef2b37";
      ctx.fill();

      const hitX = ent.x + ent.r > player.x && ent.x - ent.r < player.x + player.w;
      const hitY = ent.y + ent.r > player.y && ent.y - ent.r < player.y + player.h;

      if (hitX && hitY) {
        if (ent.isSpark) {
          score += 10;
          gameScoreEl.textContent = String(score);
          entities.splice(i, 1);
          continue;
        } else {
          endRun();
          return;
        }
      }

      if (ent.y - ent.r > gameCanvas.height) {
        if (!ent.isSpark) {
          score += 1;
          gameScoreEl.textContent = String(score);
        }
        entities.splice(i, 1);
      }
    }

    rafId = requestAnimationFrame(loopGame);
  }

  document.getElementById("openGameBtn")?.addEventListener("click", openGameModal);
  document.getElementById("storyPlayGameBtn")?.addEventListener("click", openGameModal);
  document.getElementById("drawerGameTrigger")?.addEventListener("click", openGameModal);
  document.getElementById("closeGameModal")?.addEventListener("click", closeGameModal);
  startGameBtn?.addEventListener("click", startRun);

  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") keys.left = true;
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") keys.right = true;
    if (event.key === "Escape") {
      if (!projectModal.hasAttribute("hidden")) closeModal(projectModal);
      if (!cliModal.hasAttribute("hidden")) closeModal(cliModal);
      if (!gameModal.hasAttribute("hidden")) closeGameModal();
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") keys.left = false;
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") keys.right = false;
  });

  gameCanvas?.addEventListener("pointermove", (event) => {
    if (!gameRunning) return;
    const rect = gameCanvas.getBoundingClientRect();
    const scaleX = gameCanvas.width / rect.width;
    const pointerX = (event.clientX - rect.left) * scaleX;
    player.x = Math.max(8, Math.min(gameCanvas.width - player.w - 8, pointerX - player.w / 2));
  });

  // Backdrop click to close modals
  [projectModal, cliModal, gameModal].forEach((modal) => {
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) {
        if (modal === gameModal) closeGameModal();
        else closeModal(modal);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 9. Optional Live GitHub Sync (Progressive Enhancement)
  // ------------------------------------------------------------------------
  fetch(`https://api.github.com/users/${GITHUB_USER}`)
    .then((res) => (res.ok ? res.json() : null))
    .then((profile) => {
      if (profile && typeof profile.public_repos === "number") {
        const repoEl = document.getElementById("ghRepos");
        if (repoEl) repoEl.textContent = String(profile.public_repos);
      }
    })
    .catch(() => {
      // Keep verified baseline values gracefully if offline or rate-limited
    });
})();
