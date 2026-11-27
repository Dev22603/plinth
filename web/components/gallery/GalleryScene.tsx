"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, invalidate, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  BRAID,
  FRAME,
  PLINTHS,
  SHOTS,
  TONES,
  WALL_LABEL,
  WALL_Z,
  braidPoint,
  shotAt,
  walk,
  type PlinthSpec,
} from "./scene";

type Props = { onReady: () => void; still: boolean; lowPower: boolean; active: boolean };

// ─── Camera: dollies between stops as the walk scrolls ─────────────────────
function CameraRig({ still, onReady }: { still: boolean; onReady: () => void }) {
  const { camera, size } = useThree();
  const cur = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; fov: number; shift: number[] } | null>(null);
  const frames = useRef(0);

  useEffect(() => {
    const wake = () => invalidate();
    walk.listeners.add(wake);
    return () => {
      walk.listeners.delete(wake);
    };
  }, []);

  useFrame((_, dt) => {
    const cam = camera as THREE.PerspectiveCamera;
    const portrait = size.width <= size.height;
    const shots = portrait ? SHOTS.mobile : SHOTS.desktop;
    // Reduced motion: cut straight to the nearest stop instead of travelling.
    const p = still ? Math.round(walk.progress * (shots.length - 1)) / (shots.length - 1) : walk.progress;
    const goal = shotAt(shots, p);
    const gPos = new THREE.Vector3(...goal.pos);
    const gTarget = new THREE.Vector3(...goal.target);

    if (!cur.current || still) {
      cur.current = { pos: gPos, target: gTarget, fov: goal.fov, shift: [...goal.shift] };
    } else {
      const k = 1 - Math.exp(-Math.min(dt, 0.1) * 2.4);
      cur.current.pos.lerp(gPos, k);
      cur.current.target.lerp(gTarget, k);
      cur.current.fov += (goal.fov - cur.current.fov) * k;
      cur.current.shift = cur.current.shift.map((v, i) => v + (goal.shift[i] - v) * k);
    }
    const c = cur.current;
    cam.position.copy(c.pos);
    cam.lookAt(c.target);
    cam.fov = c.fov;
    const W = size.width;
    const H = size.height;
    cam.setViewOffset(W, H, -(c.shift[0] * W + c.shift[1] * H), -(c.shift[2] * H), W, H);
    cam.updateProjectionMatrix();

    const moving = c.pos.distanceToSquared(gPos) > 1e-7 || c.target.distanceToSquared(gTarget) > 1e-7;
    if (moving) invalidate();
    if (frames.current < 3) {
      frames.current++;
      invalidate();
      if (frames.current === 3) onReady();
    }
  });
  return null;
}

// ─── Gallery objects ───────────────────────────────────────────────────────
function Room() {
  return (
    <group>
      <mesh position={[0, 5, WALL_Z]} receiveShadow>
        <planeGeometry args={[60, 10]} />
        <meshStandardMaterial color={TONES.wall} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 10]} receiveShadow>
        <planeGeometry args={[60, 24]} />
        <meshStandardMaterial color={TONES.floor} roughness={0.9} />
      </mesh>
    </group>
  );
}

let contactTex: THREE.CanvasTexture | null = null;
function contactTexture() {
  if (contactTex) return contactTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 8, 64, 64, 64);
  grad.addColorStop(0, "rgba(30,26,20,0.55)");
  grad.addColorStop(0.45, "rgba(30,26,20,0.22)");
  grad.addColorStop(1, "rgba(30,26,20,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  contactTex = new THREE.CanvasTexture(c);
  return contactTex;
}

function Plinth({ p }: { p: PlinthSpec }) {
  const tex = useMemo(() => contactTexture(), []);
  return (
    <group>
      <mesh position={[p.x, p.h / 2, p.z]} castShadow receiveShadow>
        <boxGeometry args={[p.w, p.h, p.d]} />
        <meshStandardMaterial color={p.tone === "grey" ? TONES.plinthGrey : TONES.plinthWhite} roughness={0.88} />
      </mesh>
      <mesh position={[p.x + 0.04, 0.002, p.z - 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[p.w * 1.9, p.d * 1.9]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function WallLabel({ p }: { p: PlinthSpec }) {
  return (
    <group position={[p.x + WALL_LABEL.dx, WALL_LABEL.y, WALL_Z + 0.006]}>
      <mesh>
        <boxGeometry args={[WALL_LABEL.w, WALL_LABEL.h, 0.006]} />
        <meshStandardMaterial color={TONES.label} roughness={0.8} />
      </mesh>
      {p.id === "reserved" && (
        <mesh position={[WALL_LABEL.w / 2 - 0.016, WALL_LABEL.h / 2 - 0.016, 0.0035]}>
          <circleGeometry args={[0.008, 24]} />
          <meshBasicMaterial color={TONES.red} />
        </mesh>
      )}
    </group>
  );
}

function useSpin(ref: React.RefObject<THREE.Group | null>, speed: number, spin: boolean, rest: number) {
  useFrame((_, dt) => {
    if (!ref.current) return;
    if (!spin) {
      ref.current.rotation.y = rest;
      return;
    }
    ref.current.rotation.y += Math.min(dt, 0.1) * speed;
    invalidate();
  });
}

function Braid({ p, spin }: { p: PlinthSpec; spin: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useSpin(ref, 0.16, spin, 0);
  const geos = useMemo(() => {
    const strands = [0, 1, 2].map((s) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 64; i++) pts.push(new THREE.Vector3(...braidPoint(s, i / 64)));
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, BRAID.tube, 14, false);
    });
    const stem = new THREE.CylinderGeometry(BRAID.tube, BRAID.tube, BRAID.stem + 0.04, 14);
    const cap = new THREE.SphereGeometry(BRAID.tube, 14, 10);
    return { strands, stem, cap };
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: TONES.bronze, metalness: 0.9, roughness: 0.34 }), []);
  return (
    <group ref={ref} position={[p.x, p.h, p.z]}>
      {geos.strands.map((g, i) => (
        <mesh key={i} geometry={g} material={mat} castShadow />
      ))}
      <mesh geometry={geos.stem} material={mat} position={[0, BRAID.height + BRAID.stem / 2 - 0.02, 0]} castShadow />
      <mesh geometry={geos.cap} material={mat} position={[0, BRAID.height + BRAID.stem, 0]} />
    </group>
  );
}

function FrameCube({ p, spin }: { p: PlinthSpec; spin: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useSpin(ref, -0.1, spin, FRAME.rest);
  const s = FRAME.size;
  const h = s / 2;
  const b = FRAME.bar;
  const bars: { pos: [number, number, number]; size: [number, number, number] }[] = [];
  for (const y of [b / 2, s - b / 2]) {
    for (const z of [-h + b / 2, h - b / 2]) bars.push({ pos: [0, y, z], size: [s, b, b] });
    for (const x of [-h + b / 2, h - b / 2]) bars.push({ pos: [x, y, 0], size: [b, b, s] });
  }
  for (const x of [-h + b / 2, h - b / 2]) for (const z of [-h + b / 2, h - b / 2]) bars.push({ pos: [x, s / 2, z], size: [b, s, b] });
  return (
    <group ref={ref} position={[p.x, p.h, p.z]} rotation={[0, FRAME.rest, 0]}>
      {bars.map((bar, i) => (
        <mesh key={i} position={bar.pos} castShadow>
          <boxGeometry args={bar.size} />
          <meshStandardMaterial color={TONES.frame} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, FRAME.core / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[FRAME.core, FRAME.core, FRAME.core]} />
        <meshStandardMaterial color={TONES.core} roughness={0.55} />
      </mesh>
    </group>
  );
}

function Lights({ lowPower }: { lowPower: boolean }) {
  const { scene } = useThree();
  const targets = useMemo(
    () =>
      PLINTHS.map((p) => {
        const o = new THREE.Object3D();
        o.position.set(p.x, p.h + 0.25, p.z);
        return o;
      }),
    [],
  );
  const keyTarget = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(1.5, 0.4, 0);
    return o;
  }, []);
  useEffect(() => {
    targets.forEach((t) => scene.add(t));
    scene.add(keyTarget);
    return () => {
      targets.forEach((t) => scene.remove(t));
      scene.remove(keyTarget);
    };
  }, [scene, targets, keyTarget]);
  const map = lowPower ? 512 : 1024;
  return (
    <>
      <hemisphereLight args={["#ffffff", "#cfc9bf", 1.0]} />
      <directionalLight
        position={[-3.5, 6.5, 3.5]}
        intensity={1.9}
        target={keyTarget}
        castShadow
        shadow-mapSize={[map, map]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={6}
        shadow-camera-left={-6}
        shadow-camera-right={8}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
      />
      {PLINTHS.map((p, i) => (
        <spotLight
          key={p.id}
          position={[p.x - 0.2, 4.6, p.z + 2.4]}
          target={targets[i]}
          angle={0.34}
          penumbra={1}
          intensity={p.id === "reserved" ? 22 : 14}
          decay={2}
          color="#ffffff"
        />
      ))}
    </>
  );
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    invalidate();
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

export default function GalleryScene({ onReady, still, lowPower, active }: Props) {
  useEffect(() => {
    if (active) invalidate();
  }, [active]);
  const gl = useMemo(
    () => ({ antialias: true, alpha: false, powerPreference: "high-performance" as const, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.0 }),
    [],
  );
  const spin = !still && !lowPower;
  return (
    <Canvas
      className="stage-canvas"
      frameloop={active ? "demand" : "never"}
      resize={{ offsetSize: true, scroll: false }}
      dpr={lowPower ? 1 : [1, 1.75]}
      shadows="percentage"
      gl={gl}
      camera={{ fov: 24, near: 0.1, far: 60, position: SHOTS.desktop[0].pos }}
      onCreated={({ scene }) => {
        scene.background = new THREE.Color(TONES.wall);
      }}
    >
      <Environment />
      <Lights lowPower={lowPower} />
      <Room />
      {PLINTHS.map((p) => (
        <group key={p.id}>
          <Plinth p={p} />
          <WallLabel p={p} />
          {p.id === "dsa-tracker" && <Braid p={p} spin={spin} />}
          {p.id === "ecommerce" && <FrameCube p={p} spin={spin} />}
        </group>
      ))}
      <CameraRig still={still} onReady={onReady} />
    </Canvas>
  );
}
