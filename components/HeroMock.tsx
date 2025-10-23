"use client";

import { useEffect, useRef, useState } from "react";

const CANDIDATES = [
  "/https_/goaltek.cn/snapshots/hero/dummy.png",
  "/https_/goaltek.cn/snapshots/hero/slide1.jpg",
  "/https_/goaltek.cn/snapshots/hero/slide2.jpg",
  "/https_/goaltek.cn/snapshots/hero/slide3.jpg",
  "/https_/goaltek.cn/wp-content/uploads/2025/09/GTK展会预告-2025-10法国-2-scaled.jpg",
  "/https_/goaltek.cn/wp-content/uploads/2025/08/GTK展会预告-2025-马来西亚吉隆坡OGA-2-scaled.jpg"
];

const SLIDE_INTERVAL = 5000;

export default function HeroMock() {
  const [slides, setSlides] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let mounted = true;

    async function pickSlides() {
      const valid: string[] = [];

      for (const src of CANDIDATES) {
        try {
          await new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => reject();
            img.src = src;
          });
          valid.push(src);
        } catch {
          // ignore missing assets
        }
        if (valid.length >= 3) break;
      }

      if (mounted) {
        setSlides(valid.length ? valid.slice(0, 3) : CANDIDATES.slice(0, 3));
      }
    }

    pickSlides();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!slides.length) return undefined;

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
    }

    timerRef.current = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [slides]);

  if (!slides.length) {
    return null;
  }

  return (
    <div className="hero-mock" aria-label="Hero slider">
      {slides.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={"hero-mock__slide" + (index === activeIndex ? " hero-mock__slide--active" : "")}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
    </div>
  );
}
