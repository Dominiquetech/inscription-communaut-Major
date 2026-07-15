"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  src: string;
  alt: string;
  legende?: string;
}

const SLIDES: Slide[] = [
  { src: "/carousel/slide-1.jpeg", alt: "Communauté Major - image 1", legende: "La vie au sein de la Communauté Major" },
  { src: "/carousel/slide-2.jpeg", alt: "Communauté Major - image 2", legende: "Accompagnement des élèves de Terminale" },
  { src: "/carousel/slide-3.jpeg", alt: "Communauté Major - image 3", legende: "Réussite et excellence académique" },
  { src: "/carousel/slide-4.jpeg", alt: "Communauté Major - image 4", legende: "Réussite et excellence académique" },
  
];

const DUREE_AUTO_MS = 5000;

export function ImageCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const suivant = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  const precedent = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(suivant, DUREE_AUTO_MS);
    return () => clearInterval(timer);
  }, [suivant]);

  if (SLIDES.length === 0) return null;

  const slide = SLIDES[index];

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-lg">
      <div className="relative h-64 w-full sm:h-96">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 80 : -80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -80 : 80 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            {slide.legende && (
              <p className="absolute bottom-5 left-6 right-6 text-sm font-medium text-white sm:text-base">
                {slide.legende}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Flèches */}
      <button
        onClick={precedent}
        aria-label="Image précédente"
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-sm backdrop-blur-sm transition hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={suivant}
        aria-label="Image suivante"
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-700 shadow-sm backdrop-blur-sm transition hover:bg-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Points de navigation */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            aria-label={`Aller à l'image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}