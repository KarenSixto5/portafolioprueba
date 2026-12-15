"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import ZoomableImage from "./ZoomableImage";

export interface SliderImage {
  src: string;
  caption: string;
  /** Tamaño real de la imagen; si falta se asume una pantalla de celular vertical */
  width?: number;
  height?: number;
}

/** Cuántos píxeles hay que mover el cursor para que un clic cuente como arrastre */
const DRAG_THRESHOLD = 6;

/** Altura (px) de las imágenes que traen su tamaño; las horizontales se limitan al ancho disponible */
const SLIDE_HEIGHT = 360;

/** Carrusel horizontal de imágenes verticales (pantallas de app), con pie de foto en cada una */
export default function ImageSlider({
  images,
  showCaptions = true,
}: {
  images: SliderImage[];
  showCaptions?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const [dragging, setDragging] = useState(false);
  // Posición y tamaño de la barra de progreso, en porcentaje
  const [state, setState] = useState({ atStart: true, atEnd: false, thumbLeft: 0, thumbWidth: 100 });

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const width = max > 0 ? (track.clientWidth / track.scrollWidth) * 100 : 100;
    const left = max > 0 ? (track.scrollLeft / max) * (100 - width) : 0;
    setState({
      atStart: track.scrollLeft <= 2,
      atEnd: track.scrollLeft >= max - 12,
      thumbLeft: left,
      thumbWidth: width,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  // Avanza o retrocede hasta la siguiente diapositiva; sirve aunque midan distinto
  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const offsets = (Array.from(track.children) as HTMLElement[]).map(
      (slide) => slide.offsetLeft - track.offsetLeft,
    );
    const current = track.scrollLeft;
    let target: number | undefined;
    if (direction === 1) {
      target = offsets.find((offset) => offset > current + 4);
      // Si ya casi se llega al extremo, se va directo a él en vez de quedar a unos píxeles
      if (target === undefined || max - target < 24) target = max;
    } else {
      target = [...offsets].reverse().find((offset) => offset < current - 4) ?? 0;
    }
    track.scrollTo({ left: Math.max(0, Math.min(max, target)), behavior: "smooth" });
  };

  // Arrastre con el mouse (en pantallas táctiles el navegador ya desliza solo)
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !trackRef.current) return;
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: trackRef.current.scrollLeft,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!drag.current.active || !track) return;
    const delta = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(delta) > DRAG_THRESHOLD) {
      drag.current.moved = true;
      setDragging(true);
      track.setPointerCapture(event.pointerId);
    }
    if (drag.current.moved) track.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
  };

  return (
    <div
      role="group"
      aria-roledescription="carrusel"
      aria-label="Galería de pantallas"
      className="py-2"
    >
      <div className="liquid-glass glass-soft rounded-3xl p-4">
        <div
          ref={trackRef}
          onScroll={update}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          // Si hubo arrastre, el clic que sigue no debe abrir la imagen
          onClickCapture={(event) => {
            if (drag.current.moved) {
              event.preventDefault();
              event.stopPropagation();
              drag.current.moved = false;
            }
          }}
          tabIndex={0}
          aria-label="Desliza para ver más pantallas"
          className={`flex items-center gap-5 overflow-x-auto rounded-2xl select-none [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-scrollbar]:hidden ${
            dragging ? "cursor-grabbing" : "snap-x snap-mandatory"
          }`}
        >
          {images.map((image, position) => (
            <figure
              key={image.src}
              aria-roledescription="diapositiva"
              aria-label={`${position + 1} de ${images.length}`}
              className={`shrink-0 snap-start last:snap-end ${
                image.width && image.height ? "" : "w-[min(15rem,68%)] sm:w-60"
              }`}
              // Con tamaño conocido, todas miden la misma altura sin pasarse del ancho del carrusel
              style={
                image.width && image.height
                  ? { width: `min(100%, ${Math.round((SLIDE_HEIGHT * image.width) / image.height)}px)` }
                  : undefined
              }
            >
              <ZoomableImage src={image.src} alt={image.caption} className="block w-full rounded-2xl">
                <Image
                  src={image.src}
                  alt={image.caption}
                  width={image.width ?? 400}
                  height={image.height ?? 838}
                  sizes="(min-width: 1024px) 520px, 90vw"
                  draggable={false}
                  className="h-auto w-full rounded-2xl"
                />
              </ZoomableImage>
              {showCaptions && (
                <figcaption className="mt-3 text-[13px] leading-snug text-ink-soft italic">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        {/* Con todas las imágenes visibles no hay nada que deslizar */}
        {!(state.atStart && state.atEnd) && (
          <div className="mt-4 flex items-center gap-4">
            <div aria-hidden="true" className="relative h-1 flex-1 rounded-full bg-ink-soft/25">
              <span
                className="absolute inset-y-0 rounded-full bg-ink transition-[left] duration-150"
                style={{ left: `${state.thumbLeft}%`, width: `${state.thumbWidth}%` }}
              />
            </div>
            <div className="flex gap-2">
              <ArrowButton label="Pantalla anterior" disabled={state.atStart} onClick={() => step(-1)}>
                <path d="m15 6-6 6 6 6" />
              </ArrowButton>
              <ArrowButton label="Pantalla siguiente" disabled={state.atEnd} onClick={() => step(1)}>
                <path d="m9 6 6 6-6 6" />
              </ArrowButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-ink transition-colors hover:bg-white/20 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white/10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        {children}
      </svg>
    </button>
  );
}
