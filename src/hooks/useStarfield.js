// src/hooks/useStarfield.js
import { useEffect } from 'react';

export default function useStarfield(canvasId = 'starfield', mouseGradientId='mouse-gradient', starsCount=200) {
  useEffect(() => {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas?.getContext('2d');
    const mouseGradient = document.getElementById(mouseGradientId);
    if (!canvas || !ctx || !mouseGradient) return;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouseGradient.style.background = `radial-gradient(circle 400px at ${e.clientX}px ${e.clientY}px, rgba(34, 211, 238, 0.08), transparent 80%)`;
    });

    const stars = Array.from({ length: starsCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1
    }));

    let running = true;
    function animate() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0a0e27';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      stars.forEach(star => {
        star.x += star.vx; star.y += star.vy;
        if (star.x < 0 || star.x > canvas.width) star.vx *= -1;
        if (star.y < 0 || star.y > canvas.height) star.vy *= -1;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
      });
      requestAnimationFrame(animate);
    }
    animate();

    return () => { // cleanup
      running = false;
      window.removeEventListener('resize', resize);
    };
  }, [canvasId, mouseGradientId, starsCount]);
}
