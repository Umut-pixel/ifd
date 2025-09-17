"use client";

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: 'dot' | 'line' | 'pattern';
}

export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle configuration - more subtle for light background
    const particleCount = 80;
    const particles: Particle[] = [];
    const colors = [
      'rgba(12, 10, 9, 0.03)',   // Very subtle dark
      'rgba(41, 37, 36, 0.02)',  // Very subtle dark gray
      'rgba(68, 64, 60, 0.015)', // Very subtle gray
      'rgba(120, 113, 108, 0.01)', // Very subtle light gray
    ];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2, // Slower movement
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 1.5 + 0.5, // Smaller particles
        opacity: Math.random() * 0.3 + 0.05, // Very low opacity
        color: colors[Math.floor(Math.random() * colors.length)],
        type: Math.random() > 0.7 ? 'line' : Math.random() > 0.5 ? 'pattern' : 'dot'
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle based on type
        if (particle.type === 'dot') {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity;
          ctx.fill();
        } else if (particle.type === 'line') {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.x + 20, particle.y + 20);
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = 0.3;
          ctx.globalAlpha = particle.opacity * 0.5;
          ctx.stroke();
        } else if (particle.type === 'pattern') {
          // Draw small pattern elements
          ctx.beginPath();
          ctx.rect(particle.x, particle.y, particle.size * 2, particle.size * 2);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity * 0.3;
          ctx.fill();
        }

        // Draw very subtle connections (hardly visible)
        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 80) { // Shorter connections
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.strokeStyle = `rgba(12, 10, 9, ${0.005 * (1 - distance / 80)})`; // Very subtle
              ctx.lineWidth = 0.2;
              ctx.stroke();
            }
          }
        });
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
}
