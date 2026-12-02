import { useEffect, useRef } from "react";
import * as THREE from "three";

type AmbientSceneProps = { reducedMotion: boolean };

function orbitPosition(index: number, radius: number) {
  const angle = index * 2.399963229728653;
  const layer = (index % 5) / 4 - 0.5;
  return new THREE.Vector3(
    Math.cos(angle) * (radius + layer * 0.42),
    Math.sin(index * 1.61803398875) * (1.05 + layer * 0.35),
    Math.sin(angle) * (radius + layer * 0.42),
  );
}

function lightPosition(index: number) {
  const angle = index * 2.0943951023931953;
  return new THREE.Vector3(Math.cos(angle) * 4, Math.sin(angle + 0.7) * 3 + 2, Math.sin(angle) * 4);
}

export function AmbientScene({ reducedMotion }: AmbientSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || reducedMotion) {
      if (host) host.dataset.webgl = "false";
      return;
    }

    const probe = document.createElement("canvas");
    const glContext = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!glContext) {
      host.dataset.webgl = "false";
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      host.dataset.webgl = "false";
      return;
    }

    host.dataset.webgl = "true";
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const group = new THREE.Group();
    const orbit = new THREE.Group();
    scene.add(group);
    group.add(orbit);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(resource: T) => {
      disposables.push(resource);
      return resource;
    };

    const centralGeometry = track(new THREE.TorusKnotGeometry(1.08, 0.24, 144, 20));
    const centralMaterial = track(new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#82DCC5"),
      roughness: 0.28,
      metalness: 0.08,
      transmission: 0.18,
      thickness: 0.45,
      transparent: true,
      opacity: 0.88,
    }));
    const central = new THREE.Mesh(centralGeometry, centralMaterial);
    central.name = "Movimento central em 3D";
    group.add(central);

    const ringGeometry = track(new THREE.TorusGeometry(2.25, 0.018, 12, 160));
    const ringMaterials = ["#008F70", "#FF6B35", "#82DCC5"].map((color, index) =>
      track(new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: index === 2 ? 0.32 : 0.48,
      })),
    );

    ringMaterials.forEach((material, index) => {
      const ring = new THREE.Mesh(ringGeometry, material);
      ring.rotation.set(Math.PI / (2.45 + index * 0.28), index * 1.0471975512, index * 0.42);
      orbit.add(ring);
    });

    const particleGeometry = track(new THREE.IcosahedronGeometry(0.085, 2));
    const particleMaterials = ["#82DCC5", "#008F70", "#FF6B35"].map((color) =>
      track(new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        roughness: 0.38,
        metalness: 0.16,
        emissive: new THREE.Color(color),
        emissiveIntensity: 0.12,
      })),
    );

    for (let index = 0; index < 30; index += 1) {
      const particle = new THREE.Mesh(particleGeometry, particleMaterials[index % 3]);
      const scale = 0.72 + ((index * 37) % 9) / 12;
      particle.position.copy(orbitPosition(index, 2.1));
      particle.scale.setScalar(scale);
      orbit.add(particle);
    }

    const ambient = new THREE.AmbientLight("#ffffff", 1.2);
    scene.add(ambient);
    for (let index = 0; index < 3; index += 1) {
      const light = new THREE.DirectionalLight(index === 1 ? "#FF6B35" : "#ffffff", index === 0 ? 2.4 : 1.15);
      light.position.copy(lightPosition(index));
      scene.add(light);
    }

    const pointer = { x: 0, y: 0 };
    const handlePointer = (event: PointerEvent) => {
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    };

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    resize();

    let frame = 0;
    const renderFrame = (time = 0) => {
      const seconds = time * 0.001;
      group.rotation.y = seconds * 0.18 + pointer.x * 0.28;
      group.rotation.x = Math.sin(seconds * 0.32) * 0.12 + pointer.y * 0.2;
      central.rotation.x = seconds * 0.34;
      central.rotation.y = seconds * 0.22;
      orbit.rotation.z = seconds * 0.08;
      orbit.rotation.y = -seconds * 0.12;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(renderFrame);
    };

    renderFrame(0);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointer);
      resizeObserver.disconnect();
      disposables.forEach((resource) => resource.dispose());
      renderer.dispose();
      host.dataset.webgl = "false";
    };
  }, [reducedMotion]);

  return (
    <div ref={hostRef} className="ambient-scene" aria-hidden="true">
      <div className="ambient-fallback"><span /><span /><span /></div>
      <canvas ref={canvasRef} />
    </div>
  );
}
