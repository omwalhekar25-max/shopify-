import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PageType } from '../types';

interface SilkScrollSectionProps {
  onNavigate?: (page: PageType) => void;
  standalone?: boolean;
}

export const SilkScrollSection: React.FC<SilkScrollSectionProps> = ({
  onNavigate,
  standalone = false,
}) => {
  const TOTAL_FRAMES = 240;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animationFrameIdRef = useRef<number | null>(null);

  // Format index to 5 digits (0 -> "00000")
  const formatIndex = (index: number) => String(index).padStart(5, '0');

  // Preload all 240 frame images
  useEffect(() => {
    let count = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/frame${formatIndex(i)}.jpg`;

      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (count === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        count++;
        setLoadedCount(count);
        if (count === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };

      imgs.push(img);
    }

    imagesRef.current = imgs;
  }, []);

  // Canvas render logic
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const scale = Math.max(width / imgW, height / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const x = (width - drawW) / 2;
    const y = (height - drawH) / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, x, y, drawW, drawH);
    ctx.restore();
  };

  // Scroll Handler
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) return;

      // Calculate progress (0 to 1) relative to container top
      const scrollOffset = -rect.top;
      const progress = Math.min(1, Math.max(0, scrollOffset / totalScrollable));

      targetFrameRef.current = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(progress * TOTAL_FRAMES))
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoaded]);

  // Render lerp loop
  useEffect(() => {
    if (!isLoaded) return;

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.18; // Lerp factor
        const rounded = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(currentFrameRef.current))
        );
        drawFrame(rounded);
        setCurrentFrameIndex(rounded);
      }
      animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    drawFrame(0);
    animationFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isLoaded]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      drawFrame(Math.round(currentFrameRef.current));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const progressPercent = Math.round((currentFrameIndex / (TOTAL_FRAMES - 1)) * 100);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${standalone ? 'min-h-[400vh]' : 'min-h-[350vh]'} bg-black text-white`}
    >
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0C] flex flex-col items-center justify-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#D4AF37] animate-pulse" />
          <h3 className="font-serif text-xl text-[#FAF6F2] tracking-widest uppercase">
            AURELIA SILK MOTION
          </h3>
          <p className="text-xs text-[#8C7A5B] uppercase tracking-wider">
            Loading 240 Frames ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)
          </p>
          <div className="w-48 h-1 bg-[#333] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8C7A5B] to-[#D4AF37] transition-all duration-150"
              style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Sticky Fullscreen Canvas Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-10 flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full object-cover block" />
        
        {/* Subtle Vignette & Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40 pointer-events-none" />

        {/* Dynamic Story Overlay Text Fading in Based on Frame Index */}
        <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-16 z-20 pointer-events-none">
          {/* Top Brand Header */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 bg-[#8C7A5B]/20 backdrop-blur-md border border-[#8C7A5B]/40 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] text-[#D4AF37]">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Silk Frame Sequence
            </span>

            <div className="bg-black/40 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-xs font-mono text-[#D4AF37]">
              FRAME {formatIndex(currentFrameIndex)} / 00239 ({progressPercent}%)
            </div>
          </div>

          {/* Center Dynamic Captions */}
          <div className="max-w-2xl mx-auto text-center space-y-4 my-auto">
            {currentFrameIndex < 60 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
                  POETRY IN MOTION
                </h2>
                <p className="text-sm sm:text-base text-gray-300 font-light max-w-lg mx-auto">
                  Experience liquid elegance captured at 30 frames per second. Scroll down to scrub the organic silk sequence.
                </p>
              </motion.div>
            )}

            {currentFrameIndex >= 60 && currentFrameIndex < 130 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#D4AF37] tracking-tight leading-tight">
                  SILK WEAVE ARCHITECTURE
                </h2>
                <p className="text-sm sm:text-base text-gray-300 font-light max-w-lg mx-auto">
                  Reflecting natural light across organic mulberry fibers with sub-millisecond scroll responsiveness.
                </p>
              </motion.div>
            )}

            {currentFrameIndex >= 130 && currentFrameIndex < 190 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
                  HEIRLOOM CRAFTSMANSHIP
                </h2>
                <p className="text-sm sm:text-base text-gray-300 font-light max-w-lg mx-auto">
                  Hand-milled and framed for high-end interior curation across Tokyo, Kyoto, and Stockholm.
                </p>
              </motion.div>
            )}

            {currentFrameIndex >= 190 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#D4AF37] tracking-tight leading-tight">
                  AURELIA SOVEREIGN COLLECTION
                </h2>
                {onNavigate && (
                  <button
                    onClick={() => onNavigate('shop')}
                    className="pointer-events-auto inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F3E5AB] text-black px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all shadow-xl"
                  >
                    <span>Browse Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            )}
          </div>

          {/* Bottom Scroll Progress Bar */}
          <div className="w-full max-w-xl mx-auto space-y-2">
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400">
              <span>000 START</span>
              <span>SCROLL TO ANIMATE</span>
              <span>239 END</span>
            </div>
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-gradient-to-r from-[#8C7A5B] to-[#D4AF37] transition-all duration-75"
                style={{ width: `${(currentFrameIndex / (TOTAL_FRAMES - 1)) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
