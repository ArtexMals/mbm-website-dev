(() => {
  const rock = document.querySelector(".ember-rock");
  const hero = rock.closest(".ember-hero");
  const caption = hero.querySelector(".ember-status");
  const canvas = rock.querySelector("canvas");
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const stages = [
    { caption: "Краснеет верхний правый кончик", duration: 950, origins: [[.86, .12]], ash: 0, sparks: 7 },
    { caption: "Верхний выступ осыпается и открывает жар", duration: 2000, origins: [[.86, .16], [.91, .26]], ash: 6, sparks: 15 },
    { caption: "Раскалённый скол тлеет под пеплом", duration: 2400, origins: [[.82, .22], [.89, .34], [.78, .50]], ash: 9, sparks: 24 }
  ];
  let stage = 0;
  let requestedStage = 0;
  let transitionTimer = 0;
  let frame = 0;
  let particles = [];

  function positionGlow() {
    const section = hero.getBoundingClientRect();
    const stone = rock.getBoundingClientRect();
    hero.style.setProperty("--glow-x", `${stone.left - section.left + stone.width * .82}px`);
    hero.style.setProperty("--glow-y", `${stone.top - section.top + stone.height * .30}px`);
  }

  const glowObserver = new ResizeObserver(positionGlow);
  glowObserver.observe(hero);
  glowObserver.observe(rock);
  positionGlow();

  function clearParticles() {
    cancelAnimationFrame(frame);
    frame = 0;
    particles = [];
    context.clearRect(0, 0, canvas.width, canvas.height);
  }

  function drawParticles(now) {
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    particles = particles.filter(({ birth, life }) => now < birth + life);

    for (const p of particles) {
      if (now < p.birth) continue;
      const age = (now - p.birth) / p.life;
      const lift = 1 - (1 - age) ** 4;
      const sway = Math.sin(age * 5 + p.angle) * .014 * lift;
      const x = (p.x + .14 + p.dx * lift + (p.spark ? sway : 0)) * width / 1.28;
      const y = (p.y + .14 + p.dy * lift + (p.spark ? .018 : .22) * age ** 2) * height / 1.28;
      const size = p.size * (1 - age * .44);
      const alpha = Math.min(1, age * 10) * (1 - age) ** (p.spark ? 1.3 : 1.8) * p.opacity;

      context.save();
      context.translate(x, y);
      context.rotate(p.angle + age * p.spin);
      if (p.spark) {
        const glow = context.createRadialGradient(0, 0, 0, 0, 0, size * 3.6);
        glow.addColorStop(0, "#ff7d40b5");
        glow.addColorStop(.4, "#e9592638");
        glow.addColorStop(1, "#e9592600");
        context.globalAlpha = alpha;
        context.fillStyle = glow;
        context.fillRect(-size * 3.6, -size * 3.6, size * 7.2, size * 7.2);
      }
      if (p.fragment) {
        context.globalAlpha = alpha * .9;
        context.fillStyle = "#5b3023";
        context.beginPath();
        context.moveTo(-size * 1.65, -size * .14);
        context.lineTo(size * .2, -size * 1.12);
        context.lineTo(size * 1.44, size * .15);
        context.lineTo(-size * .33, size * 1.04);
        context.closePath();
        context.fill();
      }
      context.globalAlpha = alpha;
      context.fillStyle = p.spark && age > .48 ? "#d65335" : p.color;
      context.beginPath();
      context.moveTo(-size, -.23 * size);
      context.lineTo(.35 * size, -.67 * size);
      context.lineTo(size, .1 * size);
      context.lineTo(-.28 * size, .63 * size);
      context.closePath();
      context.fill();
      context.restore();
    }

    frame = particles.length ? requestAnimationFrame(drawParticles) : 0;
  }

  function emitParticles({ duration, origins, ash, sparks }) {
    if (reducedMotion.matches) return;
    const { width, height } = canvas.getBoundingClientRect();
    const density = Math.min(devicePixelRatio, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

    const birth = performance.now();
    const immediateSparks = Math.ceil(sparks * .28);
    const gradualSparks = sparks - immediateSparks;

    for (let i = 0; i < ash + sparks; i += 1) {
      const [x, y] = origins[i % origins.length];
      const spark = i < sparks;
      const fragment = ash > 0 && i === 0;
      const spreadIndex = Math.max(0, i - immediateSparks);
      const releaseDelay = i < immediateSparks
        ? 55 + Math.random() * 160
        : duration * (.19 + .69 * (spreadIndex + Math.random() * .55) / gradualSparks);
      particles.push({
        birth: birth + (spark ? releaseDelay : 110 + Math.random() * 280),
        life: spark ? 2100 + Math.random() * 1650 : 650 + Math.random() * 850,
        x: x + (Math.random() - .5) * .047, y: y + (Math.random() - .5) * .035,
        dx: (Math.random() - .36) * (spark ? .21 : .08),
        dy: spark ? -.068 - Math.random() * .15 : Math.random() * .035,
        size: (fragment ? 1.92 : spark ? .90 + Math.random() * 1.15 : .70 + Math.random() * 1.60) * density,
        angle: Math.random() * Math.PI, spin: (Math.random() - .5) * 2.4,
        color: spark ? ["#ffd29a", "#ff9d59", "#f07a49"][i % 3] : ["#a39182", "#66574e", "#c5b5a2"][i % 3],
        opacity: spark ? .76 + Math.random() * .23 : .47 + Math.random() * .26, spark, fragment
      });
    }
    if (!frame) frame = requestAnimationFrame(drawParticles);
  }

  function advanceStage() {
    if (stage === requestedStage || transitionTimer) return;

    const next = stages[stage];
    stage += 1;
    hero.style.setProperty("--stage-duration", `${next.duration}ms`);
    rock.dataset.stage = String(stage);
    caption.textContent = next.caption;
    emitParticles(next);

    if (stage === stages.length) rock.setAttribute("aria-disabled", "true");
    if (reducedMotion.matches) return;

    transitionTimer = setTimeout(() => {
      transitionTimer = 0;
      advanceStage();
    }, next.duration);
  }

  reducedMotion.addEventListener("change", () => {
    clearParticles();
    if (!reducedMotion.matches) return;
    clearTimeout(transitionTimer);
    transitionTimer = 0;
    while (stage < requestedStage) advanceStage();
  });

  rock.addEventListener("click", () => {
    if (requestedStage === stages.length) return;
    requestedStage += 1;
    advanceStage();
  });
})();
