"use client";

import React, { useRef, useEffect, useMemo, useState } from "react";

const ANGLE_MAP: Record<string, number> = {
  right: 0,
  rightBottomRight: 22.5,
  bottomRight: 45,
  bottomBottomRight: 67.5,
  down: 90,
  bottomBottomLeft: 112.5,
  bottomLeft: 135,
  leftBottomLeft: 157.5,
  left: 180,
  leftTopLeft: 202.5,
  topLeft: 225,
  topTopLeft: 247.5,
  up: 270,
  topTopRight: 292.5,
  topRight: 315,
  rightTopRight: 337.5,
};

interface CursorCharacterProps {
  trackingMode?: "component" | "window";
  className?: string;
  smoothing?: number;
  actionRadius?: number;
  stateMap?: Partial<Record<keyof typeof ANGLE_MAP | "center", number>>;
}

interface Manifest {
  frameCount: number;
  fps: number;
  width: number;
}

export default function CursorCharacter({
  trackingMode = "component",
  className = "",
  smoothing = 0.20,
  actionRadius = 0.10,
  stateMap = { center: 0.07 },
}: CursorCharacterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation state
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animationRef = useRef<number | null>(null);

  // Preload state
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [manifest, setManifest] = useState<Manifest | null>(null);

  // Load manifest
  useEffect(() => {
    fetch("/character/manifest.json")
      .then((res) => res.json())
      .then((data: Manifest) => setManifest(data))
      .catch((err) => console.error("Failed to load character manifest. Run the extraction script first.", err));
  }, []);

  // Preload images
  useEffect(() => {
    if (!manifest) return;
    const total = manifest.frameCount;
    const images: HTMLImageElement[] = new Array(total);
    framesRef.current = images;

    // Determine initial frame to load first
    const centerNorm = stateMap.center !== undefined ? stateMap.center : 0.9;
    const centerFrame = Math.round(centerNorm * (total - 1));
    targetFrameRef.current = centerFrame;
    currentFrameRef.current = centerFrame;

    // Function to load a single frame
    const loadFrame = (index: number) => {
      return new Promise<void>((resolve) => {
        if (images[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve(); // Ignore errors to keep loading
        const padded = String(index + 1).padStart(3, "0"); // %03d starts at 001
        img.src = `/character/frames/${padded}.webp`;
        images[index] = img;
      });
    };

    // Load center frame first for immediate display
    loadFrame(centerFrame).then(() => {
      // Then load the rest in the background
      for (let i = 0; i < total; i++) {
        if (i !== centerFrame) loadFrame(i);
      }
    });

  }, [manifest, stateMap.center]);

  // Handle resizing and High DPI
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial sizing

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      ro = new ResizeObserver(() => handleResize());
      ro.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      ro?.disconnect();
    };
  }, []);


  // Prepare directional anchors (converting normalized time to frame indices)
  const circularAnchors = useMemo(() => {
    if (!manifest) return [];
    const anchors: { angleDeg: number; frame: number }[] = [];
    const totalFrames = manifest.frameCount;

    for (const [key, angle] of Object.entries(ANGLE_MAP)) {
      const normTime = stateMap[key as keyof typeof ANGLE_MAP];
      if (normTime !== undefined) {
        anchors.push({
          angleDeg: angle,
          frame: normTime * (totalFrames - 1),
        });
      }
    }
    return anchors.sort((a, b) => a.angleDeg - b.angleDeg);
  }, [stateMap, manifest]);


  // Pointer tracking
  useEffect(() => {
    // Disable tracking on touch devices or if reduced motion is preferred
    if (
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const handlePointerMove = (e: Event) => {
      if (!manifest) return;
      const totalFrames = manifest.frameCount;
      const pointerEvent = e as PointerEvent;

      let cx = 0;
      let cy = 0;

      if (trackingMode === "window") {
        cx = (pointerEvent.clientX / window.innerWidth) * 2 - 1;
        cy = (pointerEvent.clientY / window.innerHeight) * 2 - 1;
      } else {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        cx = ((pointerEvent.clientX - rect.left) / rect.width) * 2 - 1;
        cy = ((pointerEvent.clientY - rect.top) / rect.height) * 2 - 1;
      }

      const radius = Math.sqrt(cx * cx + cy * cy);
      let angleDeg = Math.atan2(cy, cx) * (180 / Math.PI);
      if (angleDeg < 0) angleDeg += 360;

      const centerNorm = stateMap.center !== undefined ? stateMap.center : 0.9;
      const centerFrame = centerNorm * (totalFrames - 1);
      let targetFrame = centerFrame;

      if (circularAnchors.length >= 2) {
        let loIdx = circularAnchors.length - 1;
        let hiIdx = 0;

        for (let i = 0; i < circularAnchors.length; i++) {
          if (circularAnchors[i].angleDeg <= angleDeg) loIdx = i;
          else { hiIdx = i; break; }
        }

        const lo = circularAnchors[loIdx];
        const hi = circularAnchors[hiIdx];

        let span = hi.angleDeg - lo.angleDeg;
        if (span <= 0) span += 360;

        const angleDifference = (angleDeg - lo.angleDeg + 360) % 360;
        const interpolation = span > 0 ? angleDifference / span : 0;

        let frameDifference = hi.frame - lo.frame;
        const halfFrames = totalFrames / 2;

        if (frameDifference > halfFrames) frameDifference -= totalFrames;
        if (frameDifference < -halfFrames) frameDifference += totalFrames;

        const outerFrame = (lo.frame + frameDifference * interpolation + totalFrames) % totalFrames;

        const blend = Math.min(radius / actionRadius, 1);
        
        let blendDifference = outerFrame - centerFrame;
        if (blendDifference > halfFrames) blendDifference -= totalFrames;
        if (blendDifference < -halfFrames) blendDifference += totalFrames;

        targetFrame = (centerFrame + blendDifference * blend + totalFrames) % totalFrames;
      }

      targetFrameRef.current = targetFrame;
    };

    const targetElement = trackingMode === "window" ? window : containerRef.current;
    if (!targetElement) return;

    targetElement.addEventListener("pointermove", handlePointerMove);
    return () => targetElement.removeEventListener("pointermove", handlePointerMove);
  }, [trackingMode, stateMap, actionRadius, circularAnchors, manifest]);

  // Animation & Rendering loop
  useEffect(() => {
    if (!manifest) return;
    const totalFrames = manifest.frameCount;

    const animate = () => {
      let difference = targetFrameRef.current - currentFrameRef.current;
      const halfFrames = totalFrames / 2;

      if (difference > halfFrames) difference -= totalFrames;
      else if (difference < -halfFrames) difference += totalFrames;

      if (Math.abs(difference) > 0.05) {
        currentFrameRef.current += difference * smoothing;
        currentFrameRef.current = (currentFrameRef.current + totalFrames) % totalFrames;
      }

      // Render
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const frameIndex = Math.round(currentFrameRef.current) % totalFrames;
          const img = framesRef.current[frameIndex];
          
          if (img && img.complete && img.naturalWidth !== 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Replicate objectFit="contain" manually
            const imgAspect = img.width / img.height;
            const canvasAspect = canvas.width / canvas.height;
            
            let drawWidth, drawHeight, drawX, drawY;

            if (imgAspect > canvasAspect) {
              drawWidth = canvas.width;
              drawHeight = canvas.width / imgAspect;
              drawX = 0;
              drawY = (canvas.height - drawHeight) / 2;
            } else {
              drawHeight = canvas.height;
              drawWidth = canvas.height * imgAspect;
              drawY = 0;
              drawX = (canvas.width - drawWidth) / 2;
            }

            ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [smoothing, manifest]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden w-full h-full ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
    </div>
  );
}