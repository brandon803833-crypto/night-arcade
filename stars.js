(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "night-stars";

  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "0"
  });

  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let w, h, stars = [];
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;

    stars = Array.from({ length: 160 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * 6
    }));
  }

  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();

  function animate() {
    ctx.clearRect(0, 0, w, h);

    stars.forEach(s => {
      s.phase += 0.025;
      s.x += s.vx;
      s.y += s.vy;

      const dx = s.x - mouse.x;
      const dy = s.y - mouse.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 120 && distance > 0) {
        s.x += dx / distance * 1.2;
        s.y += dy / distance * 1.2;
      }

      if (s.x < 0) s.x = w;
      if (s.x > w) s.x = 0;
      if (s.y < 0) s.y = h;
      if (s.y > h) s.y = 0;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220,220,255,${0.45 + Math.sin(s.phase) * 0.3})`;
      ctx.shadowBlur = 9;
      ctx.shadowColor = "#9999ff";
      ctx.fill();
    });

    ctx.shadowBlur = 0;
    requestAnimationFrame(animate);
  }

  animate();
})();
