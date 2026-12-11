"use client";

import { useEffect, useRef } from "react";
import { getTheme, subscribeToTheme, type Theme } from "@/lib/theme";

interface Plant {
  x: number;
  y: number;
  height: number;
  lean: number;
  phase: number;
  flex: number;
}

interface Blade extends Plant {
  width: number;
}

interface Flower extends Plant {
  size: number;
  tilt: number;
  sprite: HTMLCanvasElement;
}

/** Pasto agrupado por color para pintar cada grupo con una sola llamada */
interface Layer {
  grass: { color: string; blades: Blade[] }[];
  flowers: Flower[];
  stemColor: string;
  stemWidth: number;
  alpha: number;
  /** Suelo que se pinta detrás de esta capa */
  ground?: Ground;
}

interface Ground {
  top: number;
  from: string;
  to: string;
}

interface LayerColors {
  grass: string[];
  stem: string;
  alpha: number;
}

interface Palette {
  /** [centro del pétalo, punta del pétalo] */
  petals: [string, string][];
  far: LayerColors & { ground: Ground };
  middle: LayerColors & { ground: Ground };
  front: LayerColors;
  closeUp: Omit<LayerColors, "grass">;
}

const PALETTES: Record<Theme, Palette> = {
  // Prado de noche
  dark: {
    petals: [
      ["#a8506a", "#eea6b4"], // rosa
      ["#a94c3c", "#f29b74"], // durazno
      ["#55469a", "#b3a3ea"], // lavanda
      ["#b0607a", "#f4bcc0"], // rosa claro
      ["#463c8c", "#948ada"], // violeta
    ],
    far: {
      grass: ["#252f57", "#2a3560"],
      stem: "#2a3560",
      alpha: 0.55,
      ground: { top: 0.6, from: "rgba(40, 52, 100, 0.35)", to: "#161e38" },
    },
    middle: {
      grass: ["#1b2a33", "#223338", "#172330"],
      stem: "#2b4039",
      alpha: 0.78,
      ground: { top: 0.76, from: "rgba(24, 33, 54, 0.9)", to: "#0b1118" },
    },
    front: { grass: ["#0e1a1a", "#172821", "#223426", "#0b1215"], stem: "#2d4030", alpha: 1 },
    closeUp: { stem: "#16221c", alpha: 0.9 },
  },
  // Prado al atardecer: siluetas moradas y flores encendidas por el sol
  light: {
    petals: [
      ["#c2410c", "#ffa14e"], // naranja
      ["#b02a66", "#ff82a9"], // rosa
      ["#6a35ad", "#c89cff"], // morado
      ["#d9660b", "#ffc766"], // ámbar
      ["#85298a", "#e78de2"], // magenta
    ],
    far: {
      grass: ["#8e3f6c", "#9c4a6e"],
      stem: "#8e3f6c",
      alpha: 0.75,
      ground: { top: 0.6, from: "rgba(160, 70, 105, 0.7)", to: "#6d2d63" },
    },
    middle: {
      grass: ["#59245a", "#682b5e", "#4b1f52"],
      stem: "#5e285c",
      alpha: 0.92,
      ground: { top: 0.76, from: "rgba(78, 30, 80, 0.95)", to: "#2f1340" },
    },
    front: { grass: ["#2a1038", "#3a1746", "#481d50", "#210c30"], stem: "#42194a", alpha: 1 },
    closeUp: { stem: "#2a1038", alpha: 0.9 },
  },
};

const SPRITE_SIZE = 128;

/** Se emite en `window` cuando el cursor entra o sale de las flores */
export const FLOWER_HOVER_EVENT = "flowers:hover";

/** Fracción superior del canvas que es solo cielo y no cuenta como "flores" */
const SKY_PORTION = 0.35;
const HOVER_RADIUS = 160;

interface Pointer {
  x: number;
  y: number;
  /** De 0 a 1; sube y baja gradualmente para que no haya saltos */
  strength: number;
}

/** Aleatorio con semilla: el campo no cambia de forma al redimensionar */
function createRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Dibuja una flor una sola vez; después solo se copia en cada frame */
function createFlowerSprite([inner, outer]: [string, string], blur = 0) {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  if (blur) ctx.filter = `blur(${blur}px)`;
  const r = SPRITE_SIZE * 0.4;
  ctx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2);
  ctx.scale(1, 0.74); // vista de tres cuartos

  // De atrás hacia adelante
  [0, -72, 72, -144, 144].forEach((degrees, index) => {
    ctx.save();
    ctx.rotate((degrees * Math.PI) / 180);
    const length = index > 2 ? r * 0.86 : r;
    const gradient = ctx.createLinearGradient(0, 0, 0, -length);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.85, outer);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-length * 0.75, -length * 0.35, -length * 0.55, -length * 1.1, -length * 0.1, -length);
    ctx.quadraticCurveTo(0, -length * 0.9, length * 0.1, -length);
    ctx.bezierCurveTo(length * 0.55, -length * 1.1, length * 0.75, -length * 0.35, 0, 0);
    ctx.fill();
    ctx.restore();
  });

  ctx.fillStyle = "#f2cf8a";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.13, 0, Math.PI * 2);
  ctx.fill();

  return sprite;
}

function buildField(
  width: number,
  height: number,
  palette: Palette,
  sprites: HTMLCanvasElement[],
  blurred: HTMLCanvasElement[]
): Layer[] {
  const random = createRandom(7);
  const between = (min: number, max: number) => min + random() * (max - min);
  const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];
  // Tamaño de flores y grosor del pasto algo menores en pantallas angostas
  const scale = width < 640 ? 0.8 : 1;

  /** Posición horizontal con más densidad hacia las orillas */
  const towardEdges = () => {
    const offset = Math.pow(random(), 1.7) * width * 0.52;
    return random() < 0.5 ? offset : width - offset;
  };

  const grass = (
    count: number,
    colors: string[],
    baseline: [number, number],
    size: [number, number],
    bladeWidth: number
  ) =>
    colors.map((color) => ({
      color,
      blades: Array.from({ length: Math.ceil(count / colors.length) }, () => ({
        x: between(-10, width + 10),
        y: height * between(...baseline),
        height: height * between(...size),
        width: bladeWidth * scale * between(0.7, 1.3),
        lean: between(-14, 14),
        phase: between(0, Math.PI * 2),
        flex: between(0.6, 1.2),
      })),
    }));

  const flowers = (
    count: number,
    choices: HTMLCanvasElement[],
    baseline: [number, number],
    stem: [number, number],
    size: [number, number],
    position: () => number
  ): Flower[] =>
    Array.from({ length: Math.ceil(count) }, () => ({
      x: position(),
      y: height * between(...baseline),
      height: height * between(...stem),
      size: height * between(...size) * scale,
      lean: between(-18, 18),
      tilt: between(-0.35, 0.35),
      phase: between(0, Math.PI * 2),
      flex: between(0.5, 1),
      sprite: pick(choices),
    })).sort((a, b) => a.y - a.height - (b.y - b.height));

  const anywhere = () => between(0, width);

  return [
    // Fondo: pequeño y desenfocado
    {
      grass: grass(width * 0.35, palette.far.grass, [0.58, 0.7], [0.05, 0.12], 2),
      flowers: flowers(width / 45, blurred, [0.58, 0.68], [0.03, 0.09], [0.04, 0.075], anywhere),
      stemColor: palette.far.stem,
      stemWidth: 1,
      alpha: palette.far.alpha,
      ground: palette.far.ground,
    },
    // Plano medio
    {
      grass: grass(width * 0.4, palette.middle.grass, [0.74, 0.9], [0.08, 0.22], 3),
      flowers: flowers(width / 55, sprites, [0.76, 0.88], [0.08, 0.19], [0.06, 0.1], towardEdges),
      stemColor: palette.middle.stem,
      stemWidth: 1.3,
      alpha: palette.middle.alpha,
      ground: palette.middle.ground,
    },
    // Primer plano
    {
      grass: grass(width * 0.36, palette.front.grass, [0.95, 1.08], [0.14, 0.38], 4.5),
      flowers: flowers(width / 42, sprites, [0.95, 1.05], [0.13, 0.42], [0.09, 0.145], towardEdges),
      stemColor: palette.front.stem,
      stemWidth: 2,
      alpha: palette.front.alpha,
    },
    // Flores muy cercanas, fuera de foco
    {
      grass: [],
      flowers: flowers(width < 640 ? 3 : 6, blurred, [1.02, 1.08], [0.05, 0.14], [0.2, 0.3], towardEdges),
      stemColor: palette.closeUp.stem,
      stemWidth: 4,
      alpha: palette.closeUp.alpha,
    },
  ];
}

/** Ráfagas que recorren el campo de izquierda a derecha */
function windAt(x: number, time: number) {
  const gust = 0.5 + 0.5 * Math.sin(time * 0.55 - x * 0.004);
  return Math.sin(time * 1.5 - x * 0.012) * (0.3 + 0.7 * gust) + 0.45 * gust;
}

function drawGround(ctx: CanvasRenderingContext2D, width: number, height: number, { top, from, to }: Ground) {
  const gradient = ctx.createLinearGradient(0, height * (top - 0.06), 0, height);
  gradient.addColorStop(0, from);
  gradient.addColorStop(1, to);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(0, height);
  for (let x = 0; x <= width + 20; x += 20) {
    const y = height * (top + Math.sin(x * 0.006 + top * 20) * 0.025 + Math.sin(x * 0.019) * 0.01);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, height);
  ctx.fill();
}

function drawField(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  layers: Layer[],
  time: number,
  pointer: Pointer
) {
  ctx.clearRect(0, 0, width, height);

  /** Sacudida extra para las plantas cercanas al cursor */
  const shakeOf = (plant: Plant) => {
    if (pointer.strength < 0.01) return 0;
    const distance = Math.hypot(
      plant.x - pointer.x,
      (plant.y - plant.height - pointer.y) * 0.7
    );
    const proximity = Math.max(1 - distance / HOVER_RADIUS, 0);
    return Math.sin(time * 7 + plant.phase) * proximity * pointer.strength * 1.5;
  };

  const bendOf = (plant: Plant) =>
    (windAt(plant.x, time) + Math.sin(time * 2.7 + plant.phase) * 0.18 + shakeOf(plant)) *
    plant.flex;

  layers.forEach((layer) => {
    ctx.globalAlpha = 1;
    if (layer.ground) drawGround(ctx, width, height, layer.ground);

    for (const { color, blades } of layer.grass) {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (const blade of blades) {
        const bend = bendOf(blade);
        const tipX = blade.x + blade.lean + bend * blade.height * 0.24;
        const tipY = blade.y - blade.height + Math.abs(bend) * blade.height * 0.04;
        const midX = blade.x + blade.lean * 0.2 + bend * blade.height * 0.05;
        const midY = blade.y - blade.height * 0.6;
        const half = blade.width / 2;
        ctx.moveTo(blade.x - half, blade.y);
        ctx.quadraticCurveTo(midX - half * 0.7, midY, tipX, tipY);
        ctx.quadraticCurveTo(midX + half * 0.7, midY, blade.x + half, blade.y);
      }
      ctx.fill();
    }

    ctx.globalAlpha = layer.alpha;
    ctx.strokeStyle = layer.stemColor;
    ctx.lineWidth = layer.stemWidth;
    for (const flower of layer.flowers) {
      const bend = bendOf(flower);
      const tipX = flower.x + flower.lean + bend * flower.height * 0.2;
      const tipY = flower.y - flower.height + Math.abs(bend) * flower.height * 0.03;

      ctx.beginPath();
      ctx.moveTo(flower.x, flower.y);
      ctx.quadraticCurveTo(flower.x, flower.y - flower.height * 0.6, tipX, tipY);
      ctx.stroke();

      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(flower.tilt + bend * 0.22);
      ctx.drawImage(flower.sprite, -flower.size / 2, -flower.size / 2, flower.size, flower.size);
      ctx.restore();
    }
  });

  ctx.globalAlpha = 1;
}

export default function FlowerField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let palette = PALETTES[getTheme()];
    let sprites: HTMLCanvasElement[] = [];
    let blurred: HTMLCanvasElement[] = [];
    const buildSprites = () => {
      sprites = palette.petals.map((colors) => createFlowerSprite(colors));
      blurred = palette.petals.map((colors) => createFlowerSprite(colors, 5));
    };
    buildSprites();

    let width = 0;
    let height = 0;
    let layers: Layer[] = [];
    let rafId = 0;
    let lastDraw = 0;
    let inView = false;
    let hovering = false;
    const pointer: Pointer = { x: 0, y: 0, strength: 0 };

    const setHovering = (value: boolean) => {
      if (value === hovering) return;
      hovering = value;
      window.dispatchEvent(new CustomEvent<boolean>(FLOWER_HOVER_EVENT, { detail: value }));
    };

    // El canvas no recibe eventos (no debe tapar clics), así que se escucha en window
    const handlePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const over =
        x >= 0 && x <= rect.width && y >= rect.height * SKY_PORTION && y <= rect.height;
      if (over) {
        pointer.x = x;
        pointer.y = y;
      }
      setHovering(over);
    };

    // En pantallas táctiles el efecto termina al levantar el dedo
    const handleTouchEnd = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") setHovering(false);
    };
    const handleLeave = () => setHovering(false);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layers = buildField(width, height, palette, sprites, blurred);
      drawField(ctx, width, height, layers, lastDraw / 1000, pointer);
    };

    const frame = (now: number) => {
      // ~30 fps son suficientes para un vaivén suave y ahorran batería
      if (now - lastDraw >= 32) {
        lastDraw = now;
        pointer.strength += ((hovering ? 1 : 0) - pointer.strength) * 0.1;
        drawField(ctx, width, height, layers, now / 1000, pointer);
      }
      rafId = requestAnimationFrame(frame);
    };

    // Solo anima si el campo está en pantalla y la pestaña visible
    const update = () => {
      cancelAnimationFrame(rafId);
      if (inView && !document.hidden && !reducedMotion) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    intersectionObserver.observe(canvas);

    // Repinta el prado con los colores de día o de noche
    const unsubscribeTheme = subscribeToTheme(() => {
      palette = PALETTES[getTheme()];
      buildSprites();
      resize();
    });

    document.addEventListener("visibilitychange", update);
    document.documentElement.addEventListener("pointerleave", handleLeave);
    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("pointerdown", handlePointer);
    window.addEventListener("pointerup", handleTouchEnd);
    window.addEventListener("pointercancel", handleTouchEnd);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      unsubscribeTheme();
      document.removeEventListener("visibilitychange", update);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerdown", handlePointer);
      window.removeEventListener("pointerup", handleTouchEnd);
      window.removeEventListener("pointercancel", handleTouchEnd);
      setHovering(false);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full sm:h-80"
      aria-hidden="true"
    />
  );
}
