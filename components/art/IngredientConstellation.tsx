"use client";

import { useEffect, useRef } from "react";
import type { Material, Object3D, Scene, WebGLRenderer } from "three";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Benefit = {
  label: string;
  text: string;
  color: string;
  position: string;
};

const benefits: Benefit[] = [
  {
    label: "Vitamins A + E",
    text: "Brightening support and antioxidant nourishment.",
    color: "#E2BD76",
    position: "left-7 top-[20%]",
  },
  {
    label: "Cinnamic esters",
    text: "A quiet natural shield within the ritual narrative.",
    color: "#D6B17C",
    position: "right-7 top-[18%]",
  },
  {
    label: "Triterpenes",
    text: "A naturally calming compound story for comfort-led care.",
    color: "#9FB090",
    position: "left-7 bottom-[25%]",
  },
  {
    label: "Omega 6 + 9",
    text: "Barrier support, deep moisture, and a polished after-feel.",
    color: "#A6C8B3",
    position: "right-7 bottom-[25%]",
  },
];

function BenefitCard({ benefit, className }: { benefit: Benefit; className?: string }) {
  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-12%" }}
      whileHover={{ y: -5, scale: 1.025 }}
      data-cursor="hover"
      className={cn(
        "group border-white/14 bg-sage-950/48 text-cream shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl",
        "rounded-[28px] border p-5 transition-colors duration-500 hover:border-white/24 hover:bg-sage-950/62",
        className,
      )}
    >
      <span
        className="mb-5 block h-3 w-3 rounded-full shadow-[0_0_28px_currentColor]"
        style={{ backgroundColor: benefit.color, color: benefit.color }}
      />
      <h3 className="font-display text-[25px] font-light leading-none tracking-[-0.02em]">
        {benefit.label}
      </h3>
      <p className="mt-3 text-[13px] leading-[1.55] text-cream/66">{benefit.text}</p>
    </motion.article>
  );
}

export function IngredientConstellation({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let frameId = 0;
    let renderer: WebGLRenderer | undefined;
    let scene: Scene | undefined;
    let observer: ResizeObserver | undefined;
    const cleanupFns: Array<() => void> = [];

    async function init() {
      const host = hostRef.current;
      const canvas = canvasRef.current;
      if (!host || !canvas) return;

      const THREE = await import("three");
      if (disposed) return;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 8.4);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const stage = new THREE.Group();
      const halo = new THREE.Group();
      const coreGroup = new THREE.Group();
      const dropletGroup = new THREE.Group();
      const nodeGroup = new THREE.Group();
      stage.add(halo, coreGroup, dropletGroup, nodeGroup);
      scene.add(stage);

      scene.add(new THREE.AmbientLight(0xfff4da, 1.05));

      const keyLight = new THREE.DirectionalLight(0xffedc7, 2.8);
      keyLight.position.set(3.5, 4.2, 4.8);
      scene.add(keyLight);

      const greenLight = new THREE.PointLight(0x9cc4a1, 8.5, 10);
      greenLight.position.set(-3.6, -1.8, 2.4);
      scene.add(greenLight);

      const amberLight = new THREE.PointLight(0xf0bd6a, 7.5, 9);
      amberLight.position.set(3.2, 1.8, 3.1);
      scene.add(amberLight);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(1, 96, 72),
        new THREE.MeshPhysicalMaterial({
          color: 0xffe4ad,
          roughness: 0.38,
          metalness: 0.02,
          clearcoat: 0.65,
          clearcoatRoughness: 0.42,
          emissive: 0x4b3614,
          emissiveIntensity: 0.08,
        }),
      );
      core.scale.set(0.72, 2.24, 0.46);
      core.rotation.z = 0.08;
      coreGroup.add(core);

      const ribbonCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.88, -1.34, 0.28),
        new THREE.Vector3(-0.28, -0.56, 0.5),
        new THREE.Vector3(0.42, 0.08, 0.42),
        new THREE.Vector3(0.74, 0.82, 0.28),
        new THREE.Vector3(0.18, 1.34, 0.35),
      ]);
      const ribbon = new THREE.Mesh(
        new THREE.TubeGeometry(ribbonCurve, 96, 0.044, 18, false),
        new THREE.MeshPhysicalMaterial({
          color: 0xfff3c9,
          roughness: 0.24,
          clearcoat: 0.9,
          clearcoatRoughness: 0.18,
          emissive: 0x6c4c1a,
          emissiveIntensity: 0.06,
        }),
      );
      coreGroup.add(ribbon);

      const haloMaterial = new THREE.MeshBasicMaterial({
        color: 0xf8df9b,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      [1.82, 2.18, 2.56].forEach((radius, index) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.008, 12, 180),
          haloMaterial.clone(),
        );
        ring.scale.y = 0.48 + index * 0.08;
        ring.rotation.z = index * 0.52;
        ring.position.z = -0.22 - index * 0.05;
        halo.add(ring);
      });

      const dropletGeometry = new THREE.SphereGeometry(0.12, 32, 24);
      const dropletMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xd7982f,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.88,
      });

      const dropletData = [
        { angle: -0.88, radius: 2.1, scale: 0.92 },
        { angle: -0.56, radius: 2.55, scale: 0.64 },
        { angle: -0.18, radius: 2.34, scale: 0.5 },
        { angle: 0.48, radius: 2.62, scale: 0.56 },
        { angle: 0.96, radius: 2.16, scale: 0.42 },
        { angle: 2.34, radius: 2.28, scale: 0.48 },
        { angle: 2.76, radius: 2.6, scale: 0.38 },
      ];

      const droplets = dropletData.map((item, index) => {
        const mesh = new THREE.Mesh(dropletGeometry, dropletMaterial.clone());
        mesh.position.set(
          Math.cos(item.angle) * item.radius,
          Math.sin(item.angle) * item.radius * 0.55,
          0.28 + index * 0.018,
        );
        mesh.scale.setScalar(item.scale);
        dropletGroup.add(mesh);
        return { mesh, offset: index * 0.7 };
      });

      const nutrientGeometry = new THREE.SphereGeometry(0.07, 24, 16);
      const nutrientColors = [0xe2bd76, 0xd6b17c, 0x9fb090, 0xa6c8b3, 0xefe0bd, 0xb88963];
      const nodes = nutrientColors.map((color, index) => {
        const angle = (index / nutrientColors.length) * Math.PI * 2 + 0.18;
        const mesh = new THREE.Mesh(
          nutrientGeometry,
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.92,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        mesh.position.set(Math.cos(angle) * 3.05, Math.sin(angle) * 1.56, 0.62);
        nodeGroup.add(mesh);
        return { mesh, angle, color };
      });

      const particleCount = 140;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 1.35 + Math.random() * 2.7;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = Math.sin(angle) * radius * 0.62;
        positions[i * 3 + 2] = -0.4 + Math.random() * 0.9;
      }
      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
          color: 0xf4dfad,
          size: 0.032,
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      stage.add(particles);

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (event: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * -2;
      };
      const onPointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
      };
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerleave", onPointerLeave);
      cleanupFns.push(() => {
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("pointerleave", onPointerLeave);
      });

      const resize = () => {
        if (!renderer) return;
        const rect = host.getBoundingClientRect();
        const width = Math.max(1, Math.floor(rect.width));
        const height = Math.max(1, Math.floor(rect.height));
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = width < 560 ? 9.7 : 8.4;
        const scale = width < 560 ? 0.74 : width < 820 ? 0.88 : 1;
        stage.scale.setScalar(scale);
        stage.position.y = width < 560 ? 0.72 : 0;
        camera.updateProjectionMatrix();
      };
      observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const clock = new THREE.Clock();

      const render = () => {
        const t = clock.getElapsedTime();
        stage.rotation.x += (pointer.y * 0.08 - stage.rotation.x) * 0.045;
        stage.rotation.y += (pointer.x * 0.12 - stage.rotation.y) * 0.045;
        coreGroup.rotation.y = Math.sin(t * 0.32) * 0.2;
        ribbon.rotation.z = Math.sin(t * 0.45) * 0.08;
        halo.rotation.z = t * 0.055;
        dropletGroup.rotation.z = -t * 0.035;
        nodeGroup.rotation.z = t * 0.07;
        particles.rotation.z = -t * 0.025;

        droplets.forEach(({ mesh, offset }) => {
          const pulse = 1 + Math.sin(t * 1.2 + offset) * 0.08;
          mesh.scale.setScalar(pulse);
          mesh.position.z = 0.28 + Math.sin(t * 0.9 + offset) * 0.08;
        });

        nodes.forEach(({ mesh, angle }, index) => {
          mesh.position.x = Math.cos(angle + t * 0.08) * (3.05 + Math.sin(t + index) * 0.04);
          mesh.position.y = Math.sin(angle + t * 0.08) * 1.56;
        });

        renderer?.render(scene as Scene, camera);
      };

      const animate = () => {
        render();
        frameId = requestAnimationFrame(animate);
      };

      if (reduceMotion) {
        render();
      } else {
        animate();
      }
    }

    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      observer?.disconnect();
      cleanupFns.forEach((cleanup) => cleanup());
      scene?.traverse((object: Object3D) => {
        const disposable = object as Object3D & {
          geometry?: { dispose: () => void };
          material?: Material | Material[];
        };
        disposable.geometry?.dispose();
        if (Array.isArray(disposable.material)) {
          disposable.material.forEach((material) => material.dispose());
        } else {
          disposable.material?.dispose();
        }
      });
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative isolate min-h-[940px] overflow-hidden rounded-[52px] border border-white/12 bg-sage-950/28 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_34px_120px_rgba(0,0,0,0.16)] md:min-h-[700px]",
        className,
      )}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(246,226,169,0.22),transparent_24%),radial-gradient(circle_at_18%_25%,rgba(159,176,144,0.2),transparent_31%),radial-gradient(circle_at_82%_72%,rgba(166,200,179,0.16),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.05),rgba(255,255,255,0))]" />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cream/28 to-transparent" />
      <div className="absolute inset-0 rounded-[52px] ring-1 ring-inset ring-white/10" />

      <div className="relative z-10 flex min-h-[940px] flex-col p-5 sm:p-8 md:min-h-[700px]">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-rose-gold-light">
              Compound matrix
            </p>
            <p className="mt-2 max-w-[240px] text-[14px] leading-[1.55] text-cream/62">
              Shea lipids staged as a calm ingredient architecture.
            </p>
          </div>
          <div className="rounded-full border border-white/12 bg-cream/8 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-cream/68 backdrop-blur-xl">
            06 cues
          </div>
        </div>

        <div className="mt-[370px] grid gap-3 md:hidden">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.label} benefit={benefit} />
          ))}
        </div>

        <div className="mt-auto hidden items-end justify-between gap-6 md:flex">
          <div className="rounded-[28px] border border-white/12 bg-sage-950/42 px-5 py-4 backdrop-blur-2xl">
            <p className="text-[10px] uppercase tracking-[0.28em] text-rose-gold-light">
              Unrefined shea core
            </p>
            <p className="mt-2 max-w-[280px] text-[13px] leading-[1.55] text-cream/65">
              Cream, oil, and botanical compounds orbit a single premium source.
            </p>
          </div>
          <div className="grid min-w-[280px] grid-cols-3 overflow-hidden rounded-full border border-white/12 bg-cream/8 text-center backdrop-blur-2xl">
            {["Vitamins", "Fatty acids", "Botanicals"].map((item) => (
              <span
                key={item}
                className="border-r border-white/10 px-4 py-3 text-[9px] uppercase tracking-[0.24em] text-cream/60 last:border-r-0"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        {benefits.map((benefit) => (
          <BenefitCard
            key={benefit.label}
            benefit={benefit}
            className={cn("absolute z-20 w-[235px]", benefit.position)}
          />
        ))}
      </div>
    </div>
  );
}
