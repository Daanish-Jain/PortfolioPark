"use client";

import React, { useState, useRef, useMemo, useEffect, useCallback, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { MeshReflectorMaterial, Sparkles, useGLTF, Html } from "@react-three/drei";
import { X, ArrowLeft, ArrowRight, MapPin, Calendar, ChevronDown, ChevronUp, User, FolderGit2, Compass } from "lucide-react";
import { useRouter } from "next/navigation";
import ParkMapModal from "../ParkMapModal";

// DATA

interface PhotoItem {
  id: string;
  title: string;
  image: string;
  location: string;
  date: string;
  story: string;
}

const ALL_PHOTOS: PhotoItem[] = [
  { id: "photo-1", title: "Caged Beast", image: "/gallery/caged beast.png", location: "Delhi Zoo, India", date: "Dec 2025", story: "The scary ones become scared and the ones who feared them take control... The photo is a representation of how the guy has become a bit blurred and the only thing in focus is the cage he is within!" },
  { id: "photo-2", title: "City Rush", image: "/gallery/Architecture.jpg", location: "Jaipur, Rajasthan", date: "March 2026", story: "In the middle of the street, the traffic constantly redesigns the landscape. I captured this right as the sun set, creating sharp contrast lines and the double exposure to mimic what city's rush can do to you!" },
  { id: "photo-3", title: "Never too old to learn", image: "/gallery/road (1).jpg", location: "Pondicherry, India", date: "March 2025", story: "Walking the alleyways of Pondicherry at noon, a rather interesting sight caught my eye, despite his situation, the man was engulfed in gaining more knowledge." },
  { id: "photo-4", title: "Concert Celebration", image: "/gallery/encore.png", location: "Jaipur, Rajasthan", date: "Feb 2025", story: "I always wanted to cover my favourite artists live, this photo is a visual representation of how unreal the whole vibe of the concert was. Truly Surreal Feeling!" },
  { id: "photo-5", title: "Sleepy Cat", image: "/gallery/sleepyyy.png", location: "Delhi, India", date: "Dec 2025", story: "During a sudden afternoon nap, the mighty beast was shown living upto the name of a cat itself. The calm of the forest was seen wearing spots..." },
  { id: "photo-6", title: "The Infamous Pagoda and Mt. Fuji", image: "/gallery/Architecture-2.jpg", location: "Japan", date: "April 2026", story: "Standing directly at the center of this architectural marvel, I pointed the camera straight up. The mountain hidden partly behind the clouds in pairing with the Pagoda was a treat I will remember always and forever." },
  { id: "photo-7", title: "Peaking Pelican", image: "/gallery/Pelican Edited (1).jpg", location: "Delhi Zoo, India", date: "Dec 2025", story: "The pelican, perched high on the enclosure railings, observed the zoo visitors with a calm yet authoritative gaze. Its powerful beak, tucked neatly against its chest, added a stoic charm to its thoughtful expression." },
  { id: "photo-8", title: "Abarth 24 Spider", image: "/gallery/Car.jpeg", location: "Japan", date: "April 2026", story: "The Abarth 24 Spider, usually reserved for racetracks, was spotted here looking utterly elegant. Its curves seemed to flow with the light, hinting at speed even while standing still." },
];

// SPLINE PATH

const RAIL_POINTS = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(4, 0, -18),
  new THREE.Vector3(-3, 0, -36),
  new THREE.Vector3(5, 0, -54),
  new THREE.Vector3(-4, 0, -72),
  new THREE.Vector3(3, 0, -90),
  new THREE.Vector3(-5, 0, -108),
  new THREE.Vector3(2, 0, -126),
  new THREE.Vector3(0, 0, -144),
];

const SPLINE = new THREE.CatmullRomCurve3(RAIL_POINTS, false, "catmullrom", 0.5);

const PHOTO_OFFSETS = ALL_PHOTOS.map((_, i) => {
  const t = (i + 0.5) / ALL_PHOTOS.length;
  const point = SPLINE.getPoint(t);
  const tangent = SPLINE.getTangent(t);
  const side = i % 2 === 0 ? 1 : -1;
  const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
  const standPos = point.clone().addScaledVector(right, side * 6.5);
  standPos.y = 0;
  const lookDir = point.clone().sub(standPos).setY(0).normalize();
  const rotY = Math.atan2(lookDir.x, lookDir.z);
  return { position: standPos, rotY, t };
});

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

// RAIL CAMERA

interface RailCameraProps {
  progressRef: React.MutableRefObject<number>;
  yawRef: React.MutableRefObject<number>;
}

function RailCamera({ progressRef, yawRef }: RailCameraProps) {
  const { camera } = useThree();
  const smoothProgress = useRef(0);
  const smoothYaw = useRef(0);

  useFrame((_state, delta) => {
    smoothProgress.current = THREE.MathUtils.lerp(smoothProgress.current, progressRef.current, clamp(delta * 4, 0, 1));
    smoothYaw.current = THREE.MathUtils.lerp(smoothYaw.current, yawRef.current, clamp(delta * 6, 0, 1));
    const t = clamp(smoothProgress.current, 0, 0.999);
    const pos = SPLINE.getPoint(t);
    const tangent = SPLINE.getTangent(t).normalize();
    camera.position.set(pos.x, 1.9, pos.z);
    const baseAngle = Math.atan2(tangent.x, tangent.z);
    const totalAngle = baseAngle + smoothYaw.current;
    const lookTarget = new THREE.Vector3(
      camera.position.x + Math.sin(totalAngle) * 10,
      camera.position.y,
      camera.position.z + Math.cos(totalAngle) * 10
    );
    camera.lookAt(lookTarget);
  });

  return null;
}

// HOLOGRAPHIC FRAME

interface HoloFrameProps {
  photo: PhotoItem;
  position: THREE.Vector3;
  rotY: number;
  isActive: boolean;
  onClick: () => void;
}

// DYNAMIC GOLD TITLE PLAQUE TEXTURE
function usePlaqueTexture(title: string, location: string, date: string) {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 180;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Rich bright brushed gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, 600, 180);
    grad.addColorStop(0, "#ffe082");
    grad.addColorStop(0.25, "#fff8d0");
    grad.addColorStop(0.55, "#ffd54f");
    grad.addColorStop(0.85, "#ffca28");
    grad.addColorStop(1, "#d49b20");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 180);

    // Fine inner brass border
    ctx.strokeStyle = "rgba(120, 80, 15, 0.55)";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 580, 160);

    // Subtle metallic horizontal grain
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    for (let i = 0; i < 180; i += 5) {
      ctx.fillRect(0, i, 600, 1.5);
    }

    // Title (bold elegant serif)
    ctx.fillStyle = "#221303";
    ctx.textAlign = "center";
    ctx.font = "bold 36px Georgia, serif";
    ctx.fillText(title, 300, 70);

    // Location & Date
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillStyle = "#3d2408";
    ctx.fillText(`${location}  \u2022  ${date}`, 300, 120);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [title, location, date]);
}

function HoloFrame({ photo, position, rotY, isActive, onClick }: HoloFrameProps) {
  const texture = useLoader(THREE.TextureLoader, photo.image);
  const woodTexture = useLoader(THREE.TextureLoader, '/references/photography_gardens/wood_texture.jpg');
  const plaqueTex = usePlaqueTexture(photo.title, photo.location, photo.date);
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Change cursor on hover
  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => { document.body.style.cursor = "auto"; };
  }, [hovered]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Gentle levitation float
      groupRef.current.position.y = 2.4 + Math.sin(t * 1.2 + position.z * 0.08) * 0.08;
      // Smooth tilt on hover
      const targetTilt = hovered && !isActive ? -0.12 : 0;
      groupRef.current.rotation.x += (targetTilt - groupRef.current.rotation.x) * 0.1;
    }
    if (pointerRef.current) {
      // Bouncing inviting motion pointing downwards at the photo
      pointerRef.current.position.y = 1.6 + Math.sin(t * 3.2) * 0.07;
    }
  });

  // Seamless Continuous Rounded Wooden Frame Geometry (Sleeker Fawn Frame)
  const roundedFrameGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 2.55, h = 2.62, r = 0.28;
    const x = -w / 2, y = -h / 2;

    // Outer rounded rectangle
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    // Inner cutout hole with rounded corners
    const hole = new THREE.Path();
    const iw = 2.22, ih = 2.28, ir = 0.18;
    const ix = -iw / 2, iy = -ih / 2;
    hole.moveTo(ix + ir, iy);
    hole.lineTo(ix + iw - ir, iy);
    hole.quadraticCurveTo(ix + iw, iy, ix + iw, iy + ir);
    hole.lineTo(ix + iw, iy + ih - ir);
    hole.quadraticCurveTo(ix + iw, iy + ih, ix + iw - ir, iy + ih);
    hole.lineTo(ix + ir, iy + ih);
    hole.quadraticCurveTo(ix, iy + ih, ix, iy + ih - ir);
    hole.lineTo(ix, iy + ir);
    hole.quadraticCurveTo(ix, iy, ix + ir, iy);
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.15,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    geo.center();
    return geo;
  }, []);

  return (
    <group position={[position.x, position.y, position.z]} rotation={[0, rotY, 0]}>
      {/* ── LEVITATING SEAMLESS FAWN FRAME ASSEMBLY (Scale: 1.35x) ─────── */}
      <group ref={groupRef} position={[0, 2.5, 0]} scale={1.35}>
        {/* ── GLOWING DOWNWARD TRIANGLE POINTER (Inviting Tap/Click) ──── */}
        <group ref={pointerRef} position={[0, 1.6, 0.03]}>
          {/* Downward pointing 3D triangle */}
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.09, 0.16, 3]} />
            <meshStandardMaterial
              color="#ff80bf"
              emissive="#ec4899"
              emissiveIntensity={hovered ? 3.0 : 1.8}
              toneMapped={false}
              roughness={0.2}
              metalness={0.4}
            />
          </mesh>
          {/* Soft ambient point light on pointer */}
          <pointLight
            color="#ff69b4"
            intensity={hovered ? 2.0 : 1.0}
            distance={2.5}
            decay={2}
            position={[0, 0, 0.1]}
          />
        </group>

        {/* Seamless Continuous Rounded Fawn Wooden Frame */}
        <mesh geometry={roundedFrameGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={woodTexture}
            color="#e4cdab"
            roughness={0.6}
            metalness={0.02}
          />
        </mesh>

        {/* ── 4 VERTICAL BRASS SUSPENSION RODS ── */}
        {/* Top-Left & Top-Right vertical brass rods */}
        {[-0.6, 0.6].map((xPos, i) => (
          <group key={`top-rod-${i}`} position={[xPos, 1.04, 0]}>
            <mesh>
              <cylinderGeometry args={[0.016, 0.016, 0.18, 12]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
            {/* Top & bottom brass mount caps */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.03, 16]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.08, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.03, 16]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        ))}

        {/* Bottom-Left & Bottom-Right vertical brass rods */}
        {[-0.6, 0.6].map((xPos, i) => (
          <group key={`bot-rod-${i}`} position={[xPos, -1.04, 0]}>
            <mesh>
              <cylinderGeometry args={[0.016, 0.016, 0.18, 12]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
            {/* Top & bottom brass mount caps */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.03, 16]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.08, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.03, 16]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        ))}

        {/* Inner Museum Mount Board (Passe-Partout) */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.96, 1.9, 0.03]} />
          <meshStandardMaterial color="#faf8f4" roughness={0.8} metalness={0.02} />
        </mesh>

        {/* User's Artwork Photo (Emissive Self-Illumination Brightness) */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.72, 1.64]} />
          <meshStandardMaterial
            map={texture}
            emissiveMap={texture}
            emissive="#ffffff"
            emissiveIntensity={0.25}
            roughness={0.4}
            metalness={0.02}
          />
        </mesh>

        {/* ── ENLARGED & BRIGHTENED GOLD TITLE PLAQUE AT BOTTOM ──────────── */}
        <group position={[0, -1.62, 0]}>
          {/* 2 Brass Hanging Connectors */}
          {[-0.3, 0.3].map((xOff, i) => (
            <mesh key={`plaque-rod-${i}`} position={[xOff, 0.17, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 0.15, 12]} />
              <meshStandardMaterial color="#f0c655" metalness={0.9} roughness={0.25} />
            </mesh>
          ))}
          {/* Gold Plaque Plate (Matte Satin Brushed Gold, Glare-Free) */}
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[1.25, 0.38, 0.035]} />
            <meshStandardMaterial
              map={plaqueTex ?? undefined}
              color={plaqueTex ? "#ffffff" : "#ffd54f"}
              metalness={0.65}
              roughness={0.45}
              emissive="#c49020"
              emissiveIntensity={hovered ? 0.4 : 0.2}
            />
          </mesh>
        </group>

        {/* Hitbox for Hover & Click */}
        <mesh
          position={[0, -0.2, 0.08]}
          onClick={onClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          visible={false}
        >
          <planeGeometry args={[2.9, 3.4]} />
          <meshBasicMaterial />
        </mesh>
      </group>

      {/* ── Levitating Energy Ground Ring ───────────────────────────────── */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.48, 32]} />
        <meshStandardMaterial
          color="#ffd77a"
          emissive="#ffcc55"
          emissiveIntensity={hovered ? 2.0 : 0.9}
          transparent
          opacity={0.7}
          toneMapped={false}
        />
      </mesh>
      {/* Upward Levitation Light */}
      <pointLight
        color="#ffc860"
        intensity={hovered ? 2.8 : 1.6}
        distance={4.5}
        decay={1.8}
        position={[0, 0.25, 0]}
      />
    </group>
  );
}


// ── TREE MODEL ───────────────────────────────────────────────────────────────
// Preload so all instances share the same geometry/materials
useGLTF.preload('/references/photography_gardens/Trees/1.glb');

function TreeModel({ position, scale, rotY }: { position: [number, number, number]; scale: number; rotY: number }) {
  const { scene } = useGLTF('/references/photography_gardens/Trees/1.glb');
  // Clone so each instance is independent
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).castShadow = true;
        (child as THREE.Mesh).receiveShadow = true;
      }
    });
    return c;
  }, [scene]);
  return <primitive object={cloned} position={position} scale={scale} rotation={[0, rotY, 0]} />;
}



function GardenEnvironment() {
  // ── Animated petals ──────────────────────────────────────────────────────
  const petalRef = useRef<THREE.Points>(null);
  const petalGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const count = 300;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = Math.random() * 14 + 1;
      pos[i * 3 + 2] = Math.random() * -180;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!petalRef.current) return;
    const pos = petalRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, pos.getY(i) - delta * (0.25 + (i % 5) * 0.06));
      pos.setX(i, pos.getX(i) + Math.sin(state.clock.elapsedTime * 0.25 + i * 0.7) * delta * 0.2);
      if (pos.getY(i) < 0) pos.setY(i, 14 + Math.random() * 4);
    }
    pos.needsUpdate = true;
  });

  // ── Textures ─────────────────────────────────────────────────────────────
  const groundTexture = useLoader(THREE.TextureLoader, '/references/photography_gardens/ground_texture.jpg');
  const fujiTexture = useLoader(THREE.TextureLoader, '/references/photography_gardens/mount_fuji_pixel_stretched.jpg');
  useMemo(() => {
    groundTexture.wrapS = THREE.MirroredRepeatWrapping;
    groundTexture.wrapT = THREE.MirroredRepeatWrapping;
    groundTexture.repeat.set(12, 20);
  }, [groundTexture]);



  // ── Static geometry data ──────────────────────────────────────────────────
  const pathPoints = useMemo(() => SPLINE.getPoints(120), []);

  // Cherry blossom trees (near path, larger, more dense)
  const cherryTrees = useMemo(() => Array.from({ length: 20 }, (_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const t = i / 20;
    const pathPt = SPLINE.getPoint(t * 0.98);
    const tangent = SPLINE.getTangent(t * 0.98);
    const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const spread = 8 + Math.random() * 22;
    return {
      x: pathPt.x + right.x * side * spread + (Math.random() - 0.5) * 4,
      z: pathPt.z + right.z * side * spread + (Math.random() - 0.5) * 4,
      h: 5.5 + Math.random() * 3.5,
      r: 2.2 + Math.random() * 1.4,
      isMaple: i % 4 === 0,
    };
  }), []);

  // Granite boulders
  const boulders = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    x: (Math.random() - 0.5) * 90,
    z: Math.random() * -175,
    s: 0.3 + Math.random() * 0.7,
    ry: Math.random() * Math.PI,
  })), []);

  // Lavender beds (short, clustered, purple-grey)
  const lavenderClusters = useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const t = i / 18;
    const pt = SPLINE.getPoint(t * 0.99);
    const side = i % 2 === 0 ? 1 : -1;
    return {
      x: pt.x + side * (11 + Math.random() * 8),
      z: pt.z + (Math.random() - 0.5) * 6,
    };
  }), []);

  // Grass lawn strips (wide, flat, bright green)
  const lawnStrips = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    x: (Math.random() - 0.5) * 70,
    z: -10 - i * 9,
    w: 6 + Math.random() * 10,
    d: 4 + Math.random() * 6,
  })), []);

  // Ornamental grass tufts
  const grassTufts = useMemo(() => Array.from({ length: 60 }, () => ({
    x: (Math.random() - 0.5) * 90,
    z: Math.random() * -175,
    h: 0.6 + Math.random() * 0.8,
    r: 0.25 + Math.random() * 0.3,
  })), []);

  // Brass lanterns along path
  const lanterns = useMemo(() => pathPoints.filter((_, i) => i % 10 === 0), [pathPoints]);

  // Stone sculptures
  const sculptures = useMemo(() => [
    { x: 14, z: -50, h: 1.8 },
    { x: -16, z: -100, h: 2.2 },
    { x: 10, z: -145, h: 1.5 },
  ], []);

  // White marble stepping stones across ponds
  const steppingStones = useMemo(() => [
    { cx: 10, cz: -38, count: 4, axis: 'z' as const },
    { cx: -14, cz: -80, count: 5, axis: 'x' as const },
    { cx: 12, cz: -120, count: 3, axis: 'z' as const },
  ], []);

  // Pergola posts
  const pergolaPos = useMemo(() => [
    { x: -18, z: -55 }, { x: 18, z: -95 }, { x: -20, z: -130 },
  ], []);

  // Ivy wall segments
  const ivyWalls = useMemo(() => [
    { x: -55, z: -80, ry: 0.2, w: 30, h: 4 },
    { x: 55, z: -60, ry: -0.15, w: 25, h: 3.5 },
    { x: -50, z: -140, ry: 0.1, w: 20, h: 4 },
  ], []);

  // Path guide line
  const pathLine = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(SPLINE.getPoints(120));
    const mat = new THREE.LineBasicMaterial({ color: '#d4a060', transparent: true, opacity: 0.25 });
    return new THREE.Line(geo, mat);
  }, []);

  return (
    <group>


      {/* ── Ground — luxury limestone ────────────────────────────────────── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -80]}>
        <planeGeometry args={[120, 200]} />
        <meshStandardMaterial map={groundTexture} roughness={0.55} metalness={0.05} />
      </mesh>



      {/* ── Lavender beds ────────────────────────────────────────────────── */}
      {lavenderClusters.map((lav, i) => (
        <group key={i} position={[lav.x, 0, lav.z]}>
          <mesh position={[0, 0.15, 0]}>
            <sphereGeometry args={[0.7 + (i % 3) * 0.2, 5, 3]} />
            <meshStandardMaterial color="#e6d5e0" emissive="#c8a5ba" emissiveIntensity={0.15} roughness={0.95} metalness={0.02} />
          </mesh>
        </group>
      ))}

      {/* ── Rail guide line ──────────────────────────────────────────────── */}
      <primitive object={pathLine} />

      {/* ── Reflective ponds — reflecting purple/amber sky ────────────────── */}
      {([
        { pos: [10, 0, -38] as [number, number, number], r: 7 },
        { pos: [-14, 0, -80] as [number, number, number], r: 10 },
        { pos: [12, 0, -120] as [number, number, number], r: 6 },
      ]).map((pond, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={pond.pos}>
          <circleGeometry args={[pond.r, 64]} />
          <MeshReflectorMaterial
            blur={[100, 100]} resolution={256} mixBlur={0.8} mixStrength={60}
            roughness={0.05} depthScale={1.0} minDepthThreshold={0.4} maxDepthThreshold={1.4}
            color="#4a2050" metalness={0.9} mirror={1}
          />
        </mesh>
      ))}

      {/* ── White marble stepping stones across ponds ────────────────────── */}
      {steppingStones.map((ss, si) =>
        Array.from({ length: ss.count }, (_, j) => {
          const offset = (j - (ss.count - 1) / 2) * 2.8;
          return (
            <mesh
              key={`ss-${si}-${j}`}
              position={[
                ss.axis === 'x' ? ss.cx + offset : ss.cx + (j % 2 === 0 ? 0.4 : -0.4),
                0.06,
                ss.axis === 'z' ? ss.cz + offset : ss.cz + (j % 2 === 0 ? 0.3 : -0.3),
              ]}
              rotation={[0, (j % 2) * 0.2, 0]}
            >
              <boxGeometry args={[1.4, 0.12, 0.9]} />
              <meshStandardMaterial color="#f0ede8" roughness={0.4} metalness={0.05} />
            </mesh>
          );
        })
      )}

      {/* ── GLB Tree instances along path ──────────────────────────────── */}
      {cherryTrees.map((tree, i) => (
        <TreeModel
          key={i}
          position={[tree.x, 0, tree.z]}
          scale={15 + (i % 4) * 0.4}
          rotY={(i * 1.3) % (Math.PI * 2)}
        />
      ))}

      {/* ── Granite boulders (White with slight magenta tint) ────────────── */}
      {boulders.map((b, i) => (
        <mesh key={i} position={[b.x, b.s * 0.35, b.z]} rotation={[0.1, b.ry, 0.05]}>
          <dodecahedronGeometry args={[b.s, 0]} />
          {/* Mid-tone realistic stone with subtle magenta reflection */}
          <meshStandardMaterial map={groundTexture} color="#e6d5e0" emissive="#c8a5ba" emissiveIntensity={0.15} roughness={0.95} metalness={0.02} />
        </mesh>
      ))}

      {/* ── Brass lantern posts along path ──────────────────────────────── */}
      {lanterns.map((pt, i) => (
        <group key={i} position={[pt.x + 1.5, 0, pt.z]}>
          {/* Post */}
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 1.8, 6]} />
            <meshStandardMaterial color="#b8900a" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Lantern body */}
          <mesh position={[0, 1.85, 0]}>
            <boxGeometry args={[0.22, 0.28, 0.22]} />
            <meshStandardMaterial color="#c8a020" emissive="#ffc457" emissiveIntensity={2.0} metalness={0.7} roughness={0.3} toneMapped={false} />
          </mesh>
          {/* Softer yellow ochre light to let ground colors show */}
          <pointLight color="#ffc457" intensity={4.0} distance={10} decay={1.5} position={[0, 1.9, 0]} />
        </group>
      ))}



      {/* ── Falling cherry blossom petals ────────────────────────────── */}
      <points ref={petalRef} geometry={petalGeo}>
        <pointsMaterial color="#f0b8a0" size={0.18} transparent opacity={0.65} sizeAttenuation />
      </points>

      {/* ── Volumetric light rays / golden motes ──────────────────────── */}
      {/* Fine golden dust catching the low sun */}
      <Sparkles count={150} size={2.5} speed={0.04} opacity={0.25} color="#ffd580" position={[0, 2, -60]} scale={[90, 8, 140]} />
      {/* ── Distant Sunset Mount Fuji Vista (Wide Horizontal Stretch) ── */}
      <mesh position={[0, 75, -10]} rotation={[0, Math.PI, 0]}>
        <cylinderGeometry args={[250, 250, 400, 64, 1, true, -Math.PI * 0.7, Math.PI * 1.4]} />
        <meshBasicMaterial map={fujiTexture} fog={false} toneMapped={false} side={THREE.BackSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

function EndSign() {
  return (
    <group position={[0, 1.5, -139]} rotation={[0, 0, 0]}>
      <Html transform scale={0.4} center>
        <a
          href="https://www.instagram.com/daani_shutters?igsi=MXJ3ZGF6cmNuN3IzYQ==" // REPLACE WITH YOUR EXACT INSTAGRAM URL
          target="_blank" 
          rel="noopener noreferrer"
          className="pointer-events-auto relative px-12 py-8 bg-white/5 backdrop-blur-2xl border border-white/10 text-[#fce7f3] hover:text-white hover:border-white/30 rounded-2xl hover:bg-white/10 transition-all duration-500 hover:scale-105 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col items-center gap-4 group"
        >
          <span className="font-[family-name:var(--font-playfair)] font-light italic text-4xl md:text-5xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-100 via-white to-pink-100 group-hover:from-white group-hover:to-white transition-all duration-500 drop-shadow-sm">
            Discover More
          </span>
          <div className="w-16 h-[1px] bg-white/30 group-hover:w-48 group-hover:bg-white transition-all duration-700"></div>
          
          {/* Hover Tooltip */}
          <div className="absolute top-[105%] mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none whitespace-nowrap bg-white/10 border border-white/20 text-white/90 text-xs tracking-widest px-4 py-2 rounded-full font-mono backdrop-blur-md shadow-xl">
            Clicking will take you to my Insta...
          </div>
        </a>
      </Html>
    </group>
  );
}

// PROGRESS HUD

function ProgressHUD({ progress, total }: { progress: number; total: number }) {
  const pct = clamp(progress, 0, 1);
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
      <div className="flex items-center gap-3">
        {Array.from({ length: total }).map((_, i) => {
          const dotT = total > 1 ? i / (total - 1) : 0;
          const active = Math.abs(dotT - pct) < 0.07;
          return (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: active ? 10 : 6,
                height: active ? 10 : 6,
                background: active ? "#ec4899" : "rgba(236,72,153,0.3)",
                boxShadow: active ? "0 0 10px #ec4899, 0 0 20px #ec489977" : "none",
              }}
            />
          );
        })}
      </div>
      <div className="px-5 py-2 rounded-full border border-pink-500/30 bg-[#180a14]/70 backdrop-blur-md font-mono text-[10px] tracking-widest text-[#fce7f3]/90 uppercase shadow-[0_0_20px_rgba(236,72,153,0.15)]">
        Scroll / Up-Down to advance &nbsp;&middot;&nbsp; Left-Right to look &nbsp;&middot;&nbsp; Click to view Full Screen
      </div>
    </div>
  );
}

// MAIN COMPONENT

function SceneReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

interface PhotographyGardensProps {
  onBack: () => void;
  onNavigate?: (to: string) => void;
}

export default function PhotographyGardens({ onBack, onNavigate }: PhotographyGardensProps) {
  const router = useRouter();
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const handleSceneReady = useCallback(() => setIsSceneReady(true), []);
  
  const handleNavigation = (to: string) => {
    if (onNavigate) {
      onNavigate(to);
    } else {
      router.push(`/${to === 'home' ? '' : to}`);
    }
  };
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const activePhoto = ALL_PHOTOS.find((p) => p.id === focusedId);
  const progressRef = useRef(0);
  const yawRef = useRef(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  //const STEP = 1 / ALL_PHOTOS.length / 2;
  const STEP = 0.02;

  const advance = useCallback((dir: number) => {
    if (focusedId) return;
    progressRef.current = clamp(progressRef.current + dir * STEP, 0, 1);
    setDisplayProgress(progressRef.current);
  }, [focusedId, STEP]);

  const lookOffset = useCallback((dir: number) => {
    yawRef.current = clamp(yawRef.current + dir * 0.35, -1.1, 1.1);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case "ArrowUp": case "KeyW": e.preventDefault(); advance(1); break;
        case "ArrowDown": case "KeyS": e.preventDefault(); advance(-1); break;
        case "ArrowLeft": case "KeyA": e.preventDefault(); lookOffset(1); break;
        case "ArrowRight": case "KeyD": e.preventDefault(); lookOffset(-1); break;
        case "Escape": setFocusedId(null); break;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advance, lookOffset]);

  useEffect(() => {
    const el = document.getElementById("photo-garden-canvas-container");
    if (!el) return;
    const onWheel = (e: WheelEvent) => { e.preventDefault(); advance(e.deltaY > 0 ? 1 : -1); };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [advance]);

  // Yaw is sticky — no auto-recenter. Camera holds its look angle until the user presses the opposite key.

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#060c1a]">
      {/* Top Left: About Me Navigation */}
      <div className="absolute top-6 left-6 z-50 pointer-events-auto">
        <button
          onClick={() => handleNavigation("about")}
          className="group relative p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
        >
          <ArrowLeft className="w-5 h-5" />
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-md opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/90">Head back to About me</span>
          </div>
        </button>
      </div>

      {/* Top Right: Projects Navigation */}
      <div className="absolute top-6 right-6 z-50 pointer-events-auto">
        <button
          onClick={() => handleNavigation("projects")}
          className="group relative p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
        >
          <ArrowRight className="w-5 h-5" />
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-md opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/90">Move to Projects</span>
          </div>
        </button>
      </div>

      {/* Bottom Left: Map Button */}
      {!focusedId && (
        <div className="absolute bottom-6 left-6 z-50 pointer-events-auto">
          <button
            onClick={() => setIsMapOpen(true)}
            className="w-12 h-12 rounded-full bg-[#180a14]/80 backdrop-blur-md border border-pink-500/40 hover:border-pink-300 text-pink-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#ec4899]/20 shadow-[0_0_20px_rgba(236,72,153,0.2)]"
            title="Open Park Map"
          >
            <Compass className="w-6 h-6 animate-pulse" style={{ animationDuration: '3s' }} />
          </button>
        </div>
      )}

      {/* Title Badge */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="px-6 py-2 rounded-full border border-pink-500/30 bg-[#180a14]/70 backdrop-blur-md font-mono text-[11px] tracking-[0.22em] text-[#fce7f3] uppercase shadow-[0_0_25px_rgba(236,72,153,0.2)]">
          🌸 Sakura Twilight &bull; Photography Gardens
        </div>
      </div>

      {/* Nav arrows */}
      {!focusedId && (
        <>
          <button
            onClick={() => advance(1)}
            className="absolute bottom-20 right-8 z-50 p-3 rounded-full bg-[#180a14]/70 border border-pink-500/40 text-pink-300 hover:border-pink-300 hover:text-[#fff0f5] hover:bg-[#250d20]/80 transition-all cursor-pointer shadow-[0_0_15px_rgba(236,72,153,0.18)]"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <button
            onClick={() => advance(-1)}
            className="absolute bottom-6 right-8 z-50 p-3 rounded-full bg-[#180a14]/70 border border-pink-500/40 text-pink-300 hover:border-pink-300 hover:text-[#fff0f5] hover:bg-[#250d20]/80 transition-all cursor-pointer shadow-[0_0_15px_rgba(236,72,153,0.18)]"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Progress HUD */}
      {!focusedId && <ProgressHUD progress={displayProgress} total={ALL_PHOTOS.length} />}

      {/* Full-screen photo viewer — slides in as one unit when a frame is clicked */}
      <div className={`absolute inset-0 z-40 flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${focusedId ? "translate-x-0" : "translate-x-full"}`}>

        {/* Left 2/3 — enlarged photo with cinematic backdrop */}
        <div className="w-2/3 h-full relative bg-black flex items-center justify-center overflow-hidden">
          {activePhoto && (
            <>
              {/* Blurred background fill */}
              <div
                className="absolute inset-0 scale-110"
                style={{ backgroundImage: `url(${activePhoto.image})`, backgroundSize: "cover", backgroundPosition: "center", filter: "blur(28px) brightness(0.3)" }}
              />
              {/* Main photo */}
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="relative z-10 max-h-[88vh] max-w-[95%] object-contain"
                style={{ boxShadow: "0 0 80px rgba(0,0,0,0.9)" }}
              />
              {/* Radial vignette */}
              <div className="absolute inset-0 z-20 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.65) 100%)" }} />
            </>
          )}
        </div>

        {/* Right 1/3 — Cherry Blossom Theme info panel */}
        <div className="w-1/3 h-full bg-[#180a14]/95 backdrop-blur-2xl border-l border-pink-500/25 p-8 flex flex-col overflow-y-auto">
          {activePhoto && (
            <>
              <button onClick={() => setFocusedId(null)} className="self-end p-2 bg-pink-950/40 hover:bg-pink-900/50 rounded-full text-pink-300 transition-colors cursor-pointer mb-8 border border-pink-500/30">
                <X className="w-5 h-5" />
              </button>
              <div className="space-y-8 flex-1">
                <div>
                  <span className="text-[10px] font-mono text-pink-400/80 uppercase tracking-widest block mb-2">Exhibition Detail</span>
                  <h3 className="text-2xl md:text-3xl font-serif font-light text-[#fff0f5] leading-tight">{activePhoto.title}</h3>
                </div>
                <div className="h-px w-12 bg-gradient-to-r from-pink-400/70 via-pink-300/40 to-transparent" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm font-mono text-[#fce7f3]/85"><MapPin className="w-4 h-4 text-pink-400 shrink-0" /><span>{activePhoto.location}</span></div>
                  <div className="flex items-center gap-3 text-sm font-mono text-[#fce7f3]/85"><Calendar className="w-4 h-4 text-pink-400 shrink-0" /><span>{activePhoto.date}</span></div>
                </div>
                <div className="space-y-3 pt-4">
                  <h5 className="text-[10px] font-mono uppercase text-pink-400/70 tracking-widest">Behind the Lens</h5>
                  <p className="text-sm text-[#fdf2f8]/85 leading-relaxed font-serif">{activePhoto.story}</p>
                </div>
              </div>
              <button onClick={() => setFocusedId(null)} className="w-full mt-8 py-4 border border-pink-500/30 text-pink-300/85 hover:border-pink-300 hover:text-[#fff0f5] font-mono text-xs uppercase tracking-widest transition-all rounded-sm cursor-pointer bg-pink-950/30 hover:bg-pink-900/40 shadow-[0_0_20px_rgba(236,72,153,0.15)]">
                Resume Journey
              </button>
            </>
          )}
        </div>
      </div>

      {/* Map Overlay Modal */}
      <ParkMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        onNavigate={(zone) => {
          setIsMapOpen(false);
          handleNavigation(zone.id);
        }}
        returnLabel="Return to Photography Gardens"
      />

      {/* Loading Overlay until 3D scene & textures finish loading */}
      <div
        className={`absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#120618] transition-opacity duration-700 ${
          isSceneReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="relative w-14 h-14 mb-5">
          <div className="absolute inset-0 rounded-full border-2 border-pink-500/20" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-pink-400 animate-spin" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-pink-200/90">
          Entering Photography Gardens
        </p>
        <p className="font-mono text-[10px] tracking-widest text-pink-400/60 mt-2">
          Preparing 3D scenery &amp; exhibits...
        </p>
      </div>

      {/* 3D Canvas */}
      <div id="photo-garden-canvas-container" className="absolute inset-0 z-10">
        <Canvas shadows camera={{ position: [0, 1.9, 5], fov: 65 }} dpr={[1, 1.5]} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.35 }}>
          {/* ── Sky color: deep violet-purple, matching top of sky gradient ── */}
          <color attach="background" args={["#2a0a50"]} />
          {/* ── Fog: warm violet, thinning as we go closer — natural haze ── */}
          <fog attach="fog" args={["#70306a", 40, 160]} />

          {/* ── Primary Sun: warm golden-amber, low angle from the west ──── */}
          {/* Long soft shadows across pathways */}
          <directionalLight
            intensity={3.5}
            color="#ffbf70"
            position={[30, 8, 40]}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={0.5}
            shadow-camera-far={200}
            shadow-camera-left={-80}
            shadow-camera-right={80}
            shadow-camera-top={80}
            shadow-camera-bottom={-80}
            shadow-bias={-0.0005}
          />
          {/* ── Soft fill from sky: rich violet/lavender from above ──────── */}
          <hemisphereLight args={["#8040b8", "#4a1870", 0.9]} />
          {/* ── Horizon warm glow: peach/amber from where the sun is setting */}
          <pointLight color="#ff9040" intensity={5.0} distance={200} decay={0.5} position={[30, -2, -80]} />
          {/* ── Museum ground accent lights coming on at dusk ─────────────── */}
          <pointLight color="#ffe0a0" intensity={2.5} distance={40} decay={1.2} position={[-15, 0.5, -40]} />
          <pointLight color="#ffe0a0" intensity={2.5} distance={40} decay={1.2} position={[20, 0.5, -80]} />
          <pointLight color="#ffe0a0" intensity={2.0} distance={40} decay={1.2} position={[-10, 0.5, -120]} />
          <RailCamera progressRef={progressRef} yawRef={yawRef} />
          <Suspense fallback={null}>
            <GardenEnvironment />
            {ALL_PHOTOS.map((photo, i) => {
              const od = PHOTO_OFFSETS[i];
              const isActive = focusedId === photo.id;
              return (
                <HoloFrame
                  key={photo.id}
                  photo={photo}
                  position={od.position}
                  rotY={od.rotY}
                  isActive={isActive}
                  onClick={() => setFocusedId(isActive ? null : photo.id)}
                />
              );
            })}
            <EndSign />
            <SceneReadySignal onReady={handleSceneReady} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
