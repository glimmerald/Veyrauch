import { onMounted, onUnmounted } from 'vue';

export function useDotGrid(canvasRef: any) {
  const colors = ['#ff1053', '#b026ff', '#00ff73'];
  const gridStep = 20;
  let rafId: number | null = null;
  let width = 0;
  let height = 0;
  let minCol = 0;
  let maxCol = 0;
  let rows = 0;

  interface FlickeringDot {
    c: number; // column
    r: number; // row
    color: string;
    phase: number;
    speed: number;
    maxAlpha: number;
  }

  let activeDots: FlickeringDot[] = [];
  const maxActiveDotsDesktop = 60;
  const maxActiveDotsMobile = 20;
  let maxActiveDots = maxActiveDotsDesktop;

  let mouseX = -1000;
  let mouseY = -1000;

  function onMouseMove(e: MouseEvent) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function resize() {
    if (!canvasRef.value) return;
    const canvas = canvasRef.value;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    maxActiveDots = width < 768 ? maxActiveDotsMobile : maxActiveDotsDesktop;

    // Индексы колонок относительно центра экрана (x = width / 2 + c * gridStep + gridStep / 2)
    // Идеально совпадают с CSS background-position: calc(50% + 10px) 0
    minCol = Math.floor((-width / 2) / gridStep);
    maxCol = Math.ceil((width / 2) / gridStep) - 1;
    rows = Math.ceil(height / gridStep);
  }

  function addFlickeringDot(c: number, r: number) {
    // Prevent stacking too many dots on the exact same spot
    if (activeDots.some(d => d.c === c && d.r === r)) return;

    activeDots.push({
      c,
      r,
      color: colors[Math.floor(Math.random() * colors.length)],
      phase: 0,
      speed: 0.01 + Math.random() * 0.015,
      maxAlpha: 0.6 + Math.random() * 0.4
    });
  }

  function spawnDot(timeScale: number) {
    if (activeDots.length >= maxActiveDots) return;

    // 1. Глобальный спавн (компенсация FPS: базовый шанс 3% при 60fps)
    if (Math.random() < 0.03 * timeScale) {
      const colSpan = Math.max(maxCol - minCol + 1, 1);
      const c = minCol + Math.floor(Math.random() * colSpan);
      const r = Math.floor(Math.random() * rows);
      addFlickeringDot(c, r);
    }

    // 2. Спавн вокруг мыши (компенсация FPS: шанс 5% при 60fps)
    if (mouseX >= 0 && mouseY >= 0 && Math.random() < 0.05 * timeScale) {
      // Выбираем случайную точку в радиусе 70px от курсора
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 70;
      const targetX = mouseX + Math.cos(angle) * radius;
      const targetY = mouseY + Math.sin(angle) * radius;

      const c = Math.floor((targetX - width / 2) / gridStep);
      const r = Math.floor(targetY / gridStep);

      // Проверяем, что точка не вышла за границы экрана
      if (c >= minCol && c <= maxCol && r >= 0 && r <= rows) {
        addFlickeringDot(c, r);
      }
    }
  }

  let lastTime = 0;

  function update(time: number) {
    if (!lastTime) lastTime = time;
    const deltaTime = time - lastTime;
    lastTime = time;

    // Коэффициент времени относительно 60 FPS (~16.6мс на кадр).
    // Ограничиваем максимум значением 3, чтобы при сворачивании вкладки 
    // не генерировались огромные скачки во времени.
    const timeScale = Math.min(deltaTime / 16.666, 3);

    if (!canvasRef.value) return;
    const canvas = canvasRef.value;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Static grid is now handled by CSS in BackgroundDots.vue

    // 2. Spawn new flickering dots
    spawnDot(timeScale);

    // 3. Update and draw active flickering dots
    for (let i = activeDots.length - 1; i >= 0; i--) {
      const dot = activeDots[i];
      dot.phase += dot.speed * timeScale;

      // When the sine wave completes half a cycle (PI), the flicker ends
      if (dot.phase >= Math.PI) {
        activeDots.splice(i, 1);
        continue;
      }

      const x = width / 2 + dot.c * gridStep + gridStep / 2;
      const y = dot.r * gridStep + gridStep / 2;

      const currentAlpha = Math.sin(dot.phase) * dot.maxAlpha;
      const radius = 1 + Math.sin(dot.phase) * 1.5; // Slight size pulsing

      ctx.globalAlpha = currentAlpha;

      // Create a fast radial gradient instead of using shadowBlur
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 3);
      gradient.addColorStop(0, dot.color);
      gradient.addColorStop(0.3, dot.color);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Reset global alpha for the next frame
    ctx.globalAlpha = 1.0;

    rafId = requestAnimationFrame(update);
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(update);
    }
  }

  onMounted(() => {
    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    rafId = requestAnimationFrame(update);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    if (rafId) cancelAnimationFrame(rafId);
  });
}
