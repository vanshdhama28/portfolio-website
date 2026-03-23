"use client";

import { useRef, useEffect, useState, useCallback, useLayoutEffect } from "react";
import { useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 192;
const FRAME_PREFIX = "frame_";
const FRAME_SUFFIX = "_delay-0.041s.png";

import Overlay from "./Overlay";

// Zero pad frame numbers: 0 -> "000", 1 -> "001"
const getFrameString = (index: number) => {
  return index.toString().padStart(3, "0");
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Framer Motion scroll hook
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const loadImages = async () => {
        const promises = [];
        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/sequence/${FRAME_PREFIX}${getFrameString(i)}${FRAME_SUFFIX}`;
            
            promises.push(new Promise((resolve) => {
                img.onload = () => {
                    loadedCount++;
                    // Progressive partial loading to show frames early to the user
                    if (loadedCount > 10) {
                        setIsLoading(false);
                    }
                    resolve(true);
                };
                img.onerror = () => {
                    console.error(`Failed to load frame ${i}`);
                    loadedCount++;
                    resolve(false);
                }
            }));
            
            loadedImages.push(img);
        }
        
        await Promise.all(promises);
        setIsLoading(false);
        setImages(loadedImages);
    };

    loadImages();
  }, []);

  // Map scroll progress (0 - 1) to frame index (0 - 119)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const renderFrame = useCallback(
    (index: number, imgs: HTMLImageElement[] = images) => {
      if (!canvasRef.current || imgs.length === 0) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const exactIndex = Math.min(Math.max(Math.floor(index), 0), imgs.length - 1);
      const img = imgs[exactIndex];
      if (!img) return;

      // Ensure canvas matches screen dimensions
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
      }

      // Handle object-fit: cover logic locally on canvas
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    },
    [images]
  );

  // Handle Canvas Drawing and Resize Loop
  useLayoutEffect(() => {
    let animationFrameId: number;
    let lastRenderedIndex = -1;

    const tick = () => {
        if (!isLoading && images.length > 0 && canvasRef.current) {
            // Get current frame target
            const currentIndex = frameIndex.get();
            
            // Only draw if target changed or window resized (handled implicitly if canvas clears)
            // But to be safe with resize, we just draw if the index is valid
             const exactIndex = Math.min(Math.max(Math.floor(currentIndex), 0), images.length - 1);
            
             if (exactIndex !== lastRenderedIndex || canvasRef.current.width !== window.innerWidth) {
                 renderFrame(currentIndex);
                 lastRenderedIndex = exactIndex;
             }
        }
        animationFrameId = requestAnimationFrame(tick);
    };

    tick(); // Start loop

    const handleResize = () => {
        // Just invalidate the last rendered index to force a redraw on next tick
        lastRenderedIndex = -1; 
    };

    window.addEventListener("resize", handleResize);
    
    return () => {
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);
    };
  }, [renderFrame, frameIndex, isLoading, images]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest uppercase z-50">
            Loading Cinematic Experience...
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="block h-full w-full opacity-0 transition-opacity duration-1000 data-[loaded=true]:opacity-60"
          data-loaded={!isLoading}
          style={{ objectFit: 'cover' }}
        />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
