import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface VaultDomeCanvasProps {
  theme: 'dark' | 'light';
  activeSystem: string | null;
}

export function VaultDomeCanvas({ theme, activeSystem }: VaultDomeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1344;
    const height = container.clientHeight || 412;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 8.6);
    camera.lookAt(0, -0.35, 0);

    const group = new THREE.Group();
    group.position.set(0, -3.55, 0);
    scene.add(group);

    // Wide geodesic wireframe dome matching the comp's horizon curve
    const icoGeo = new THREE.IcosahedronGeometry(5.85, 3);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);

    const primaryColor = theme === 'dark' ? 0x9b7bf7 : 0x6d28d9;
    const pulseColor = theme === 'dark' ? 0xc4b5fd : 0x5b21b6;

    const lineMat = new THREE.LineBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: theme === 'dark' ? 0.22 : 0.2,
    });
    const wireframe = new THREE.LineSegments(wireGeo, lineMat);
    wireframe.scale.set(1.3, 0.86, 0.95);
    group.position.set(0, -3.85, 0);
    group.add(wireframe);

    // Subtle vertex node points on the upper hemisphere
    const posAttr = icoGeo.getAttribute('position');
    const upperVerts: number[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      if (y > 0.6) {
        upperVerts.push(posAttr.getX(i), y, posAttr.getZ(i));
      }
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.Float32BufferAttribute(upperVerts, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: pulseColor,
      size: 0.075,
      transparent: true,
      opacity: theme === 'dark' ? 0.52 : 0.45,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    points.scale.set(1.3, 0.86, 0.95);
    group.add(points);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: MouseEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1344;
      const h = container.clientHeight || 412;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let isVisible = true;
    const start = performance.now();
    const renderFrame = (now: number) => {
      const elapsed = (now - start) * 0.001;
      const speedBoost = activeSystem ? 0.08 : 0.045;
      if (!prefersReduced) {
        group.rotation.y = elapsed * speedBoost + pointerX * 0.08;
        group.rotation.x = pointerY * 0.035;
        ptsMat.opacity = (theme === 'dark' ? 0.58 : 0.42) + Math.sin(elapsed * 2.1) * 0.14;
      }
      renderer?.render(scene, camera);
      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible && !prefersReduced) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.02 }
    );
    visObserver.observe(container);

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      icoGeo.dispose();
      wireGeo.dispose();
      lineMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer?.dispose();
    };
  }, [theme, activeSystem]);

  return (
    <div
      ref={containerRef}
      className="vault-dome-webgl"
      aria-hidden="true"
    />
  );
}
