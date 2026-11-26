import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";
import * as THREE from "three";

type SceneColors = {
  peach: string;
  coral: string;
  terracotta: string;
  gold: string;
  cream: string;
  cocoa: string;
};

function readThemeColors(element: HTMLElement): SceneColors {
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  element.append(probe);
  const read = (name: string) => {
    probe.style.color = `var(--portfolio-${name})`;
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) return "#ffffff";
    context.fillStyle = getComputedStyle(probe).color;
    context.fillRect(0, 0, 1, 1);
    const rgba = context.getImageData(0, 0, 1, 1).data;
    const channels = [rgba[0] ?? 255, rgba[1] ?? 255, rgba[2] ?? 255];
    return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  };
  const colors = {
    peach: read("peach"),
    coral: read("coral"),
    terracotta: read("terracotta"),
    gold: read("gold"),
    cream: read("cream"),
    cocoa: read("cocoa"),
  };
  probe.remove();
  return colors;
}

function ScreenLines({ colors }: { colors: SceneColors }) {
  return (
    <group position={[-1.12, 0.52, 0.106]}>
      <mesh position={[0.93, 0.79, 0]}>
        <planeGeometry args={[2.34, 1.55]} />
        <meshBasicMaterial color={colors.cocoa} />
      </mesh>
      <mesh position={[0.93, 1.43, 0.003]}>
        <planeGeometry args={[2.34, 0.25]} />
        <meshBasicMaterial color={colors.terracotta} />
      </mesh>
      <mesh position={[-0.06, 1.43, 0.008]}>
        <circleGeometry args={[0.035, 18]} />
        <meshBasicMaterial color={colors.coral} />
      </mesh>
      <mesh position={[0.12, 1.43, 0.008]}>
        <circleGeometry args={[0.035, 18]} />
        <meshBasicMaterial color={colors.peach} />
      </mesh>
      <mesh position={[0.3, 1.43, 0.008]}>
        <circleGeometry args={[0.035, 18]} />
        <meshBasicMaterial color={colors.gold} />
      </mesh>
      {Array.from({ length: 7 }, (_, index) => (
        <mesh key={index} position={[-0.02 + (index % 3) * 0.07, 1.15 - index * 0.16, 0.008]}>
          <planeGeometry args={[0.035, 0.035]} />
          <meshBasicMaterial color={index % 2 === 0 ? colors.coral : colors.gold} />
        </mesh>
      ))}
      {[
        { x: 0.46, y: 1.15, width: 1.1 },
        { x: 0.51, y: 0.99, width: 1.45 },
        { x: 0.56, y: 0.83, width: 1.0 },
        { x: 0.47, y: 0.67, width: 1.3 },
        { x: 0.53, y: 0.51, width: 0.75 },
        { x: 0.49, y: 0.35, width: 1.25 },
        { x: 0.58, y: 0.19, width: 0.93 },
      ].map((line, index) => (
        <mesh key={index} position={[line.x, line.y, 0.009]}>
          <planeGeometry args={[line.width, 0.028]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? colors.peach : colors.cream}
            transparent
            opacity={0.82}
          />
        </mesh>
      ))}
    </group>
  );
}

function Laptop({ colors }: { colors: SceneColors }) {
  const group = useRef<Group>(null);
  const hinge = useRef<Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || !hinge.current) return;
    const time = clock.getElapsedTime();
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.16 + Math.sin(time * 0.32) * 0.035,
      3.5,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.07,
      3.5,
      delta,
    );
    hinge.current.position.y = 0.16 + Math.sin(time * 0.85) * 0.025;
  });

  return (
    <group ref={group} position={[0, -0.12, 0]}>
      <mesh position={[0, -0.76, 0.06]} rotation={[-0.08, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.95, 0.18, 1.28]} />
        <meshStandardMaterial color={colors.peach} metalness={0.68} roughness={0.32} />
      </mesh>
      <mesh position={[0, -0.656, 0.06]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[3.76, 0.025, 1.07]} />
        <meshStandardMaterial color={colors.cocoa} metalness={0.2} roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.65, 0.57]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.78, 0.013, 0.3]} />
        <meshStandardMaterial color={colors.terracotta} metalness={0.1} roughness={0.65} />
      </mesh>
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 11 }, (_, column) => (
          <mesh
            key={`${row}-${column}`}
            position={[-1.55 + column * 0.31, -0.642, 0.11 + row * 0.14]}
            rotation={[-0.08, 0, 0]}
          >
            <boxGeometry args={[0.21, 0.016, 0.075]} />
            <meshStandardMaterial
              color={column % 4 === 0 ? colors.coral : colors.peach}
              metalness={0.22}
              roughness={0.42}
            />
          </mesh>
        )),
      )}
      <group ref={hinge} position={[0, 0.16, -0.52]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[3.28, 2.16, 0.13]} />
          <meshStandardMaterial color={colors.peach} metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.42, 0.071]}>
          <planeGeometry args={[3.08, 1.96]} />
          <meshStandardMaterial color={colors.cocoa} metalness={0.08} roughness={0.42} />
        </mesh>
        <ScreenLines colors={colors} />
      </group>
      <mesh position={[0, -0.65, -0.66]}>
        <boxGeometry args={[3.4, 0.12, 0.06]} />
        <meshStandardMaterial color={colors.coral} metalness={0.8} roughness={0.22} />
      </mesh>
    </group>
  );
}

function FloatingGlyphs({ colors }: { colors: SceneColors }) {
  return (
    <>
      <Float speed={1.05} rotationIntensity={0.65} floatIntensity={0.48}>
        <mesh position={[-2.05, 1.1, 0.2]} rotation={[0.2, 0.28, 0.35]}>
          <octahedronGeometry args={[0.37, 0]} />
          <meshStandardMaterial color={colors.coral} metalness={0.62} roughness={0.25} wireframe />
        </mesh>
      </Float>
      <Float speed={0.78} rotationIntensity={0.55} floatIntensity={0.56}>
        <mesh position={[2.0, 0.25, 0.15]} rotation={[0.35, 0.2, 0.25]}>
          <torusGeometry args={[0.29, 0.075, 10, 24]} />
          <meshStandardMaterial color={colors.gold} metalness={0.52} roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.65} floatIntensity={0.44}>
        <mesh position={[1.65, -1.18, 0.25]} rotation={[0.4, 0.2, 0.6]}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color={colors.terracotta}
            metalness={0.5}
            roughness={0.27}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={0.7} rotationIntensity={0.8} floatIntensity={0.62}>
        <mesh position={[-2.04, -0.92, 0.25]} rotation={[0.5, 0.3, 0.45]}>
          <boxGeometry args={[0.34, 0.34, 0.34]} />
          <meshStandardMaterial color={colors.peach} metalness={0.55} roughness={0.26} wireframe />
        </mesh>
      </Float>
    </>
  );
}

function ReadySignal() {
  const ready = useRef(false);
  useFrame(({ gl }) => {
    if (ready.current) return;
    const canvas = gl.domElement;
    canvas.parentElement?.setAttribute("data-scene-ready", "true");
    ready.current = true;
  });
  return null;
}

export default function HeroScene({ lightMode }: { lightMode: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [colors, setColors] = useState<SceneColors | null>(null);

  useEffect(() => {
    if (!frameRef.current) return;
    setColors(readThemeColors(frameRef.current));
  }, [lightMode]);

  return (
    <div
      ref={frameRef}
      className="scene-frame"
      data-scene-root
      role="img"
      aria-label="A floating 3D laptop with code on its screen"
    >
      {colors ? (
        <Canvas
          camera={{ position: [0, 0.12, 8], fov: 34 }}
          dpr={[1, 1.4]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={1.35} />
          <directionalLight position={[3, 5, 6]} intensity={2.35} color={colors.cream} />
          <pointLight position={[-4, 0, 2]} intensity={11} color={colors.coral} distance={9} />
          <pointLight position={[4, 2, -1]} intensity={8} color={colors.terracotta} distance={8} />
          <Laptop colors={colors} />
          <FloatingGlyphs colors={colors} />
          <Sparkles
            count={34}
            scale={[5.8, 4, 2.4]}
            size={2.2}
            speed={0.18}
            color={colors.peach}
            opacity={0.52}
          />
          <ReadySignal />
        </Canvas>
      ) : (
        <div className="scene-loading" aria-hidden="true" />
      )}
    </div>
  );
}
