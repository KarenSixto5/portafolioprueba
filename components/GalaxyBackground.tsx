"use client";

import { useEffect, useRef } from "react";
import { FLOWER_HOVER_EVENT } from "./FlowerField";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trailLength: number;
  age: number;
  maxAge: number;
}

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let rafId = 0;
    let lastTime = 0;
    let timeSinceLastMeteor = 0;
    let nextMeteorDelay = randomBetween(800, 2000);
    let running = false;
    let flowersHovered = false;

    // Lluvia de estrellas mientras el cursor está sobre las flores
    const meteorDelay = () =>
      flowersHovered ? randomBetween(150, 400) : randomBetween(1000, 3000);

    const buildStars = () => {
      const isMobile = width < 640;
      const density = isMobile ? 1 / 11000 : 1 / 8000;
      const maxStars = isMobile ? 90 : 220;
      const count = Math.min(Math.floor(width * height * density), maxStars);

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: randomBetween(0.5, 1.6),
        baseAlpha: randomBetween(0.35, 0.95),
        twinkleSpeed: randomBetween(0.4, 1.3),
        phase: randomBetween(0, Math.PI * 2),
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const spawnMeteor = () => {
      if (meteors.length >= (flowersHovered ? 9 : 4)) return;
      const angle = randomBetween((25 * Math.PI) / 180, (40 * Math.PI) / 180);
      const speed = randomBetween(500, 750);
      const startX = randomBetween(-0.1 * width, 0.85 * width);
      const startY = randomBetween(-0.15 * height, 0.15 * height);
      const diagonal = Math.sqrt(width * width + height * height);

      meteors.push({
        x: startX,
        y: startY,
        vx: Math.sin(angle) * speed,
        vy: Math.cos(angle) * speed,
        trailLength: randomBetween(70, 130),
        age: 0,
        maxAge: Math.min((diagonal / speed) * 1000, 1600),
      });
    };

    const drawStars = (time: number) => {
      for (const star of stars) {
        const twinkle = prefersReducedMotion
          ? 1
          : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.phase));
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${star.baseAlpha * twinkle})`;
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawMeteors = (dt: number) => {
      meteors = meteors.filter((meteor) => meteor.age < meteor.maxAge);

      for (const meteor of meteors) {
        meteor.age += dt * 1000;
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;

        const progress = meteor.age / meteor.maxAge;
        const fadeIn = Math.min(progress / 0.15, 1);
        const fadeOut = Math.min((1 - progress) / 0.25, 1);
        const opacity = Math.max(Math.min(fadeIn, fadeOut), 0);

        const speed = Math.hypot(meteor.vx, meteor.vy) || 1;
        const ux = meteor.vx / speed;
        const uy = meteor.vy / speed;
        const tailX = meteor.x - ux * meteor.trailLength;
        const tailY = meteor.y - uy * meteor.trailLength;

        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.shadowBlur = 6;
        ctx.arc(meteor.x, meteor.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const frame = (time: number) => {
      if (!running) return;
      const t = time / 1000;
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);
      drawStars(t);

      if (!prefersReducedMotion) {
        timeSinceLastMeteor += dt * 1000;
        if (timeSinceLastMeteor >= nextMeteorDelay) {
          spawnMeteor();
          timeSinceLastMeteor = 0;
          nextMeteorDelay = meteorDelay();
        }
        drawMeteors(dt);
      }

      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastTime = 0;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    resize();

    if (prefersReducedMotion) {
      drawStars(0);
    } else {
      start();
    }

    // También detecta cuando el canvas aparece al pasar a modo oscuro
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) drawStars(0);
    });
    resizeObserver.observe(canvas);

    const handleFlowerHover = (event: Event) => {
      flowersHovered = (event as CustomEvent<boolean>).detail;
      timeSinceLastMeteor = 0;
      // La primera estrella cae de inmediato para que se note la respuesta
      nextMeteorDelay = flowersHovered ? 0 : meteorDelay();
    };
    window.addEventListener(FLOWER_HOVER_EVENT, handleFlowerHover);

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (!prefersReducedMotion) {
        start();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let observer: IntersectionObserver | null = null;
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !document.hidden) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0 }
      );
      observer.observe(canvas);
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener(FLOWER_HOVER_EVENT, handleFlowerHover);
      document.removeEventListener("visibilitychange", handleVisibility);
      observer?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 hidden h-full w-full dark:block"
      aria-hidden="true"
    />
  );
}
