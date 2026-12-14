import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface VaultDomeCanvasProps {
  theme: 'dark' | 'light';
  activeSystem: string | null;
}

/** Multi-layer interactive Three.js geodesic vault + orbiting data lattice. */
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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 1.4, 8.8);
    camera.lookAt(0, -0.35, 0);

    const vaultGroup = new THREE.Group();
    vaultGroup.position.set(0, -3.75, 0);
    scene.add(vaultGroup);

    const primaryColor = theme === 'dark' ? 0xa78bfa : 0x6d28d9;
    const secondaryColor = theme === 'dark' ? 0xc4b5fd : 0x7c3aed;
    const emeraldColor = theme === 'dark' ? 0x34d399 : 0x0f9d6c;

    // 1. Primary outer geodesic wireframe dome
    const outerIco = new THREE.IcosahedronGeometry(5.85, 3);
    const outerWire = new THREE.WireframeGeometry(outerIco);
    const outerMat = new THREE.LineBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: theme === 'dark' ? 0.36 : 0.28,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    outerMesh.scale.set(1.36, 0.9, 1.0);
    vaultGroup.add(outerMesh);

    // 2. Counter-rotating inner architectural crystal ring
    const innerIco = new THREE.IcosahedronGeometry(4.65, 2);
    const innerWire = new THREE.WireframeGeometry(innerIco);
    const innerMat = new THREE.LineBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: theme === 'dark' ? 0.22 : 0.18,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    innerMesh.scale.set(1.28, 0.85, 0.95);
    vaultGroup.add(innerMesh);

    // 3. Crown luminous equatorial ring
    const ringGeo = new THREE.TorusGeometry(5.7, 0.015, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: emeraldColor,
      transparent: true,
      opacity: theme === 'dark' ? 0.28 : 0.22,
    });
    const equatorRing = new THREE.Mesh(ringGeo, ringMat);
    equatorRing.rotation.x = Math.PI / 2.25;
    equatorRing.position.y = 3.2;
    vaultGroup.add(equatorRing);

    // 4. Illuminated hemisphere lattice vertices
    const posAttr = outerIco.getAttribute('position');
    const upperVerts: number[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      if (y > 0.5) {
        upperVerts.push(posAttr.getX(i), y, posAttr.getZ(i));
      }
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.Float32BufferAttribute(upperVerts, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: secondaryColor,
      size: 0.095,
      transparent: true,
      opacity: theme === 'dark' ? 0.78 : 0.58,
    });
    const domeNodes = new THREE.Points(ptsGeo, ptsMat);
    domeNodes.scale.set(1.36, 0.9, 1.0);
    vaultGroup.add(domeNodes);

    // 5. Orbiting telemetry spark constellation (emerald + bright violet)
    const sparkCount = 140;
    const sparkPositions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const angle = (i / sparkCount) * Math.PI * 2;
      const radius = 5.4 + (i % 7) * 0.28;
      const elevation = 2.4 + Math.sin(i * 1.7) * 2.1;
      sparkPositions[i * 3] = Math.cos(angle) * radius * 1.25;
      sparkPositions[i * 3 + 1] = elevation;
      sparkPositions[i * 3 + 2] = Math.sin(angle) * radius * 0.9;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: emeraldColor,
      size: 0.07,
      transparent: true,
      opacity: theme === 'dark' ? 0.65 : 0.5,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    vaultGroup.add(sparks);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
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
      const speedMult = activeSystem ? 1.55 : 1.0;

      if (!prefersReduced) {
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;

        outerMesh.rotation.y = elapsed * 0.065 * speedMult;
        domeNodes.rotation.y = outerMesh.rotation.y;
        innerMesh.rotation.y = -elapsed * 0.095 * speedMult;
        innerMesh.rotation.z = Math.sin(elapsed * 0.4) * 0.08;
        sparks.rotation.y = elapsed * 0.12 * speedMult;
        equatorRing.rotation.z = elapsed * 0.18;

        vaultGroup.rotation.y = currentX * 0.12;
        vaultGroup.rotation.x = currentY * 0.045;

        ptsMat.opacity = (theme === 'dark' ? 0.64 : 0.46) + Math.sin(elapsed * 2.4) * 0.18;
        sparkMat.opacity = (theme === 'dark' ? 0.52 : 0.4) + Math.cos(elapsed * 1.9) * 0.18;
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
      outerIco.dispose();
      outerWire.dispose();
      outerMat.dispose();
      innerIco.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer?.dispose();
    };
  }, [theme, activeSystem]);

  return <div ref={containerRef} className="vault-dome-webgl" aria-hidden="true" />;
}
