/**
 * Callisto — Star Field Canvas
 * GPU-accelerated canvas particle system
 */

class StarField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.stars = [];
    this.shootingStars = [];
    this.animFrame = null;
    this.isMobile = window.innerWidth < 768;

    this.config = {
      count: this.isMobile ? 120 : 280,
      minRadius: 0.3,
      maxRadius: 1.6,
      minOpacity: 0.3,
      maxOpacity: 1,
      twinkleSpeed: 0.005,
      shootingInterval: 4500,
    };

    this.resize();
    this.generate();
    this.animate();
    this.startShootingStars();

    window.addEventListener('resize', () => this.onResize(), { passive: true });
  }

  resize() {
    this.canvas.width  = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  onResize() {
    this.isMobile = window.innerWidth < 768;
    this.config.count = this.isMobile ? 120 : 280;
    this.resize();
    this.generate();
  }

  generate() {
    this.stars = [];
    for (let i = 0; i < this.config.count; i++) {
      const radius = this.config.minRadius +
        Math.random() * (this.config.maxRadius - this.config.minRadius);
      this.stars.push({
        x:       Math.random() * this.canvas.width,
        y:       Math.random() * this.canvas.height,
        radius,
        opacity: this.config.minOpacity +
          Math.random() * (this.config.maxOpacity - this.config.minOpacity),
        twinkle: Math.random() * Math.PI * 2,
        speed:   this.config.twinkleSpeed * (0.5 + Math.random() * 1.5),
        // Occasional blue tint for variety
        hue: Math.random() > 0.8
          ? `rgba(160, 180, 255,`
          : `rgba(255, 255, 255,`,
      });
    }
  }

  startShootingStars() {
    if (this.isMobile) return;
    setInterval(() => this.addShootingStar(), this.config.shootingInterval);
  }

  addShootingStar() {
    this.shootingStars.push({
      x:       Math.random() * this.canvas.width * 0.7,
      y:       Math.random() * this.canvas.height * 0.4,
      vx:      2 + Math.random() * 4,
      vy:      1 + Math.random() * 2.5,
      length:  80 + Math.random() * 120,
      opacity: 1,
      life:    0,
      maxLife: 60,
    });
  }

  draw() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    for (const star of this.stars) {
      star.twinkle += star.speed;
      const twinkledOpacity = star.opacity *
        (0.65 + 0.35 * Math.sin(star.twinkle));

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${star.hue}${twinkledOpacity})`;
      ctx.fill();
    }

    // Draw shooting stars
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.life++;
      s.x += s.vx;
      s.y += s.vy;
      s.opacity = 1 - s.life / s.maxLife;

      if (s.opacity <= 0 || s.life >= s.maxLife) {
        this.shootingStars.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(
        s.x, s.y,
        s.x - s.vx * (s.length / s.vx), s.y - s.vy * (s.length / s.vy)
      );
      grad.addColorStop(0, `rgba(255,255,255,${s.opacity})`);
      grad.addColorStop(1, `rgba(180,160,255,0)`);

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * (s.length / s.vx), s.y - s.vy * (s.length / s.vy));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  animate() {
    this.draw();
    this.animFrame = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    window.removeEventListener('resize', this.onResize);
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  // Skip if user prefers no motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.getElementById('star-canvas');
  if (canvas) {
    window._starField = new StarField(canvas);
  }
});
