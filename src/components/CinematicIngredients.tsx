'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

/** A low-cost transparent WebGL garnish layer for the plated-food concept. */
export function CinematicIngredients() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return; // The fully composed plated-dish artwork underneath remains visible.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.4));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 30);
    camera.position.z = 8;
    scene.add(new THREE.HemisphereLight(0xf5ebd1, 0x14251c, 1.7));
    const key = new THREE.DirectionalLight(0xffd18a, 2.2);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const fill = new THREE.PointLight(0xe6f0ce, 8, 12);
    fill.position.set(3, -1, 2);
    scene.add(fill);

    const garnish = new THREE.Group();
    scene.add(garnish);
    const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x596e44, roughness: .58, side: THREE.DoubleSide, transparent: true, opacity: .68 });
    const goldMaterial = new THREE.MeshStandardMaterial({ color: 0xd4ad67, roughness: .38, metalness: .16 });
    const spiceMaterial = new THREE.MeshStandardMaterial({ color: 0x9d4a2f, roughness: .48 });
    const leaves: THREE.Mesh[] = [];
    const leafPlaces = [[-1.85, 1.38, .2], [1.8, 1.18, -.2], [-1.95, -.62, .1], [1.85, -.94, .25], [-1.35, 1.92, -.2], [1.4, 1.82, .15]];
    const leafBaseY = leafPlaces.map(([, y]) => y);
    leafPlaces.forEach(([x, y, z], i) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(.22, 18, 12), leafMaterial);
      leaf.scale.set(i % 2 ? .28 : .22, .74, .07);
      leaf.position.set(x, y, z);
      leaf.rotation.z = i % 2 ? -.72 : .66;
      leaf.rotation.y = i % 2 ? .3 : -.25;
      garnish.add(leaf);
      leaves.push(leaf);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(.009, .013, .42, 7), leafMaterial);
      stem.position.set(x - .12, y - .1, z - .025);
      stem.rotation.z = leaf.rotation.z + .25;
      garnish.add(stem);
    });

    const spices: THREE.Mesh[] = [];
    const spiceBaseY: number[] = [];
    for (let i = 0; i < 9; i++) {
      const spice = new THREE.Mesh(new THREE.SphereGeometry(.027 + (i % 3) * .007, 14, 10), i % 3 === 0 ? spiceMaterial : goldMaterial);
      const angle = (i / 9) * Math.PI * 2;
      const y = Math.sin(angle) * (1.25 + (i % 3) * .12);
      spice.position.set(Math.cos(angle) * (2.25 + (i % 2) * .16), y, .2 + (i % 2) * .12);
      spiceBaseY.push(y);
      garnish.add(spice);
      spices.push(spice);
    }

    const steamCount = 60;
    const steamPositions = new Float32Array(steamCount * 3);
    const phase = new Float32Array(steamCount);
    for (let i = 0; i < steamCount; i++) {
      phase[i] = Math.random();
      steamPositions[i * 3] = (Math.random() - .5) * .52;
      steamPositions[i * 3 + 1] = Math.random() * 1.7 - .5;
      steamPositions[i * 3 + 2] = .55;
    }
    const steamGeometry = new THREE.BufferGeometry();
    steamGeometry.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
    const steamMaterial = new THREE.PointsMaterial({ color: 0xf2e5c7, size: .025, transparent: true, opacity: .2, depthWrite: false, blending: THREE.AdditiveBlending });
    const steam = new THREE.Points(steamGeometry, steamMaterial);
    steam.position.y = .4;
    garnish.add(steam);

    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const clock = new THREE.Clock();
    let visible = true;
    let raf = 0;
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) render(); else cancelAnimationFrame(raf);
    });
    visibility.observe(canvas);
    const render = () => {
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!reduce) {
        leaves.forEach((leaf, i) => {
          leaf.position.y = leafBaseY[i] + Math.sin(t * .48 + i * 1.6) * .035;
          leaf.rotation.z = (i % 2 ? -.72 : .66) + Math.sin(t * .32 + i) * .035;
        });
        spices.forEach((spice, i) => { spice.position.y = spiceBaseY[i] + Math.sin(t * .72 + i * 2) * .045; spice.rotation.x = t * .16 + i; });
        const positions = steamGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < steamCount; i++) {
          const p = (phase[i] + t * .12) % 1;
          positions[i * 3] = Math.sin(p * Math.PI * 2 + phase[i] * 8) * (.08 + p * .12);
          positions[i * 3 + 1] = p * 1.8 - .5;
        }
        steamGeometry.attributes.position.needsUpdate = true;
        steamMaterial.opacity = .12 + (Math.sin(t * .7) + 1) * .045;
      }
      renderer.render(scene, camera);
      if (!reduce) raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      scene.traverse(node => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Points) {
          node.geometry.dispose();
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach(material => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className="cinematic-ingredients-canvas" aria-hidden="true"/>;
}
