"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform, PanInfo, useAnimationFrame } from "framer-motion";
import { ChevronRight } from "lucide-react";

export interface GalleryItem {
  id: string;
  image: string;
  title?: string;
  description?: string;
  href?: string;
}

interface CurvedGalleryProps {
  items: GalleryItem[];
  cardWidth?: number;
  cardHeight?: number;
  radius?: number; // Distance from center to cards
}

export default function CurvedGallery({
  items: originalItems,
  cardWidth = 280,
  cardHeight = 400,
  radius,
}: CurvedGalleryProps) {
  // Ensure we have enough items to form a large, continuous exhibition ring
  const items = useMemo(() => {
    let duplicated = [...originalItems];
    // If we have fewer than 16 cards, the ring might be too tight/small.
    // Duplicate the array until we have at least 16 cards to create a massive wall.
    while (duplicated.length < 16) {
      duplicated = [...duplicated, ...originalItems];
    }
    // Ensure unique IDs
    return duplicated.map((item, index) => ({
      ...item,
      uniqueId: `${item.id}-${index}`
    }));
  }, [originalItems]);

  // Calculate radius so cards physically touch/overlap slightly to form a solid wall
  const calculatedRadius = useMemo(() => {
    if (radius) return radius;
    // Slight negative gap to ensure cards overlap and form a continuous surface
    const gap = -2; 
    const circumference = items.length * (cardWidth + gap);
    return circumference / (2 * Math.PI);
  }, [items.length, cardWidth, radius]);

  const angleStep = 360 / items.length;

  const containerRef = useRef<HTMLDivElement>(null);

  // Core motion values
  const rotation = useMotionValue(0); // The current rotation of the cylinder in degrees
  const springRotation = useSpring(rotation, {
    damping: 30,
    stiffness: 150,
    mass: 1.5,
  });

  // Keep track of the active (centered) index for visual feedback
  const [activeIndex, setActiveIndex] = useState(0);
  const dragFactor = 0.3; // How many degrees the cylinder rotates per pixel dragged

  // Handle Drag
  const handleDrag = (_: any, info: PanInfo) => {
    // Smoothly update the raw rotation value based on drag delta
    rotation.set(rotation.get() + info.delta.x * dragFactor);
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    // Add momentum based on velocity
    const velocity = info.velocity.x;
    
    // Project where the rotation *would* land with this velocity
    // (a simple heuristic for inertia)
    const momentumOffset = velocity * 0.15;
    const projectedRotation = rotation.get() + momentumOffset;

    // Find the nearest card angle to snap to
    const nearestIndex = Math.round(projectedRotation / angleStep);
    const snapRotation = nearestIndex * angleStep;

    // Update state to the new targeted rotation
    rotation.set(snapRotation);
    
    // Calculate which item is actually active (handle negative indices correctly)
    const normalizedIndex = ((-nearestIndex % items.length) + items.length) % items.length;
    setActiveIndex(normalizedIndex);
  };

  // Allow clicking on a specific card to rotate it to the center
  const snapToIndex = (index: number) => {
    const currentRot = rotation.get();
    // Calculate the shortest path to this index
    // The angle for this index is -index * angleStep
    // We need to find the nearest multiple of 360 that brings us close to currentRot
    
    let targetAngle = -index * angleStep;
    
    // Adjust target angle by multiples of 360 to find the closest rotation
    const diff = targetAngle - currentRot;
    const mod = diff % 360;
    
    let nearestDiff = mod;
    if (mod > 180) nearestDiff = mod - 360;
    if (mod < -180) nearestDiff = mod + 360;

    const finalAngle = currentRot + nearestDiff;
    rotation.set(finalAngle);
    setActiveIndex(index);
  };

  // Optional: Add Wheel/Trackpad support
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let wheelTimeout: NodeJS.Timeout;
    
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Increase rotation directly via scroll
      // Normalize wheel delta slightly for smooth scrolling
      const delta = e.deltaX || e.deltaY; // Support both vertical and horizontal scroll
      rotation.set(rotation.get() - delta * 0.2);

      // Simple snapping after scroll stops
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        const currentRot = rotation.get();
        const nearestIndex = Math.round(currentRot / angleStep);
        rotation.set(nearestIndex * angleStep);
        
        const normalizedIndex = ((-nearestIndex % items.length) + items.length) % items.length;
        setActiveIndex(normalizedIndex);
      }, 150); // wait 150ms after last scroll event
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(wheelTimeout);
    };
  }, [angleStep, items.length, rotation]);


  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-transparent select-none cursor-grab active:cursor-grabbing"
      style={{ perspective: "1500px" }}
    >
      {/* 
        This is the main rotating cylinder.
        It sits in the center of the viewport and rotates around its Y axis.
      */}
      <motion.div
        className="relative flex items-center justify-center"
        style={{
          width: 0,
          height: 0,
          rotateY: springRotation,
          transformStyle: "preserve-3d",
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }} // Elastic resistance not needed if continuous
        dragElastic={0} // No elasticity, pure free scrolling
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
      >
        {items.map((item, index) => {
          const itemAngle = index * angleStep;
          const isActive = index === activeIndex;

          return (
            <GalleryCard
              key={item.uniqueId}
              item={item}
              angle={itemAngle}
              radius={calculatedRadius}
              width={cardWidth}
              height={cardHeight}
              isActive={isActive}
              onClick={() => snapToIndex(index)}
              cylinderRotation={springRotation}
            />
          );
        })}
      </motion.div>
      
      {/* Optional fade out edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black/80 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black/80 to-transparent pointer-events-none z-10" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// INDIVIDUAL CARD COMPONENT
// ---------------------------------------------------------------------------

interface GalleryCardProps {
  item: GalleryItem;
  angle: number;
  radius: number;
  width: number;
  height: number;
  isActive: boolean;
  onClick: () => void;
  cylinderRotation: any; // MotionValue
}

function GalleryCard({
  item,
  angle,
  radius,
  width,
  height,
  isActive,
  onClick,
  cylinderRotation,
}: GalleryCardProps) {
  // We need to calculate the "absolute" angle of this card relative to the viewer.
  // The cylinder is rotating (cylinderRotation), and the card is at a fixed `angle` on the cylinder.
  // The card is directly facing the viewer when (angle + cylinderRotation) is a multiple of 360.
  
  // We can use a custom useTransform to calculate opacity and brightness based on its rotation
  const cardOpacity = useTransform(cylinderRotation, (currentRot: number) => {
    // Normalizing the angle difference between this card and the viewer (0deg)
    let diff = (angle + currentRot) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    
    const absDiff = Math.abs(diff);
    
    // Cards remain visible for a wider angle, giving a deeper physical presence
    if (absDiff > 140) return 0;
    
    return 1 - Math.pow(absDiff / 160, 2);
  });

  const cardBrightness = useTransform(cylinderRotation, (currentRot: number) => {
    let diff = (angle + currentRot) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    const absDiff = Math.abs(diff);
    
    // Far less aggressive darkening, ensuring cards are clearly visible at all times
    const brightness = Math.max(0.65, 1 - (absDiff / 180) * 0.35);
    return `brightness(${brightness})`;
  });

  return (
    <motion.div
      onClick={onClick}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden transition-all duration-500
        ${isActive ? "ring-2 ring-white/40 shadow-2xl shadow-white/10" : "shadow-xl"}
      `}
      style={{
        width,
        height,
        // Position it on the edge of the cylinder, facing outward
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        // We use motion transforms for dynamic styles
        opacity: cardOpacity,
        filter: cardBrightness,
        // Prevent back-face rendering
        backfaceVisibility: "hidden",
      }}
    >
      {/* Main Image */}
      <img
        src={item.image}
        alt={item.title || "Gallery image"}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false} // Important to prevent native drag interfering with framer-motion drag
      />

      {/* Elegant Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col items-start gap-2 transform transition-transform duration-500">
        {item.title && (
          <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-playfair)] italic text-white drop-shadow-md">
            {item.title}
          </h3>
        )}
        {item.description && (
          <p className="text-sm text-white/70 font-mono line-clamp-2 max-w-[85%] leading-relaxed">
            {item.description}
          </p>
        )}
        {item.href && (
          <a
            href={item.href}
            className="mt-3 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/90 hover:text-white group pointer-events-auto"
            onClick={(e) => {
              if (!isActive) e.preventDefault(); // Only allow clicking link if card is active
            }}
          >
            <span>View Details</span>
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
