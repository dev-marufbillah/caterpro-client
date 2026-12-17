'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

/** A deliberately small, real WebGL still-life: produce, a copper pan and rising steam. */
export function KitchenAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return; // The candlelit photograph underneath remains the complete fallback.
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
    camera.position.set(0, 0, 10);
    const ambient = new THREE.HemisphereLight(0xffedd3, 0x15271f, 1.35);
    scene.add(ambient);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const key = new THREE.PointLight(0xffc57b, 15, 18);
    key.position.set(-1, 3, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe7f2d8, 1.35);
    fill.position.set(4, 1, 5);
    scene.add(fill);

    const rig = new THREE.Group();
    rig.position.set(2.2, -.05, -.25);
    rig.rotation.set(-.08, -.22, -.13);
    scene.add(rig);

    const copper = new THREE.MeshStandardMaterial({ color: 0x8d5632, metalness: .76, roughness: .28 });
    const panBody = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.04, .22, 64), new THREE.MeshStandardMaterial({ color: 0x17231e, metalness: .42, roughness: .35 }));
    panBody.position.set(.12, -.62, -.1);
    rig.add(panBody);
    const panRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, .055, 12, 72), copper);
    panRim.rotation.x = Math.PI / 2;
    panRim.position.set(.12, -.49, -.1);
    rig.add(panRim);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(.075, .11, 1.22, 20), new THREE.MeshStandardMaterial({ color: 0x26342d, metalness: .6, roughness: .3 }));
    handle.rotation.z = -Math.PI / 2 + .12;
    handle.position.set(1.48, -.62, -.1);
    rig.add(handle);
    const handleCap = new THREE.Mesh(new THREE.SphereGeometry(.105, 18, 12), copper);
    handleCap.position.set(2.08, -.55, -.1);
    rig.add(handleCap);

    const produce = new THREE.Group();
    rig.add(produce);
    const tomatoMat = new THREE.MeshStandardMaterial({ color: 0x9f382b, roughness: .38, metalness: .01 });
    const tomato = new THREE.Mesh(new THREE.SphereGeometry(.37, 40, 28), tomatoMat);
    tomato.scale.set(1.03, .82, .96);
    tomato.position.set(-.54, .05, .5);
    produce.add(tomato);
    const calyx = new THREE.Group();
    calyx.position.set(-.54, .34, .5);
    calyx.rotation.x = -.18;
    const calyxStem = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, .16, 10), new THREE.MeshStandardMaterial({ color: 0x657e46, roughness: .68 }));
    calyxStem.position.y = .055;
    calyx.add(calyxStem);
    const calyxMat = new THREE.MeshStandardMaterial({ color: 0x687a3e, roughness: .65, side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const sepal = new THREE.Mesh(new THREE.ConeGeometry(.09, .2, 5), calyxMat);
      sepal.position.set(Math.cos(i * Math.PI * .4) * .09, -.005, Math.sin(i * Math.PI * .4) * .09);
      sepal.rotation.z = Math.cos(i * Math.PI * .4) * .65;
      sepal.rotation.x = Math.sin(i * Math.PI * .4) * .65;
      calyx.add(sepal);
    }
    produce.add(calyx);
    const tomato2 = new THREE.Mesh(new THREE.SphereGeometry(.25, 28, 20), new THREE.MeshStandardMaterial({ color: 0xd56a39, roughness: .31 }));
    tomato2.position.set(.26, .35, .25);
    produce.add(tomato2);
    const carrot = new THREE.Mesh(new THREE.ConeGeometry(.24, 1.12, 32), new THREE.MeshStandardMaterial({ color: 0xc76c2f, roughness: .48 }));
    carrot.rotation.z = Math.PI * .49;
    carrot.rotation.x = -.18;
    carrot.position.set(.32, .82, .18);
    produce.add(carrot);
    const lemon = new THREE.Mesh(new THREE.SphereGeometry(.31, 28, 20), new THREE.MeshStandardMaterial({ color: 0xe4c46c, roughness: .42 }));
    lemon.scale.set(1.28, .82, .84);
    lemon.position.set(-.05, -.17, .72);
    produce.add(lemon);

    const herb = new THREE.Group();
    herb.position.set(-.9, .53, .25);
    herb.rotation.z = -.48;
    produce.add(herb);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x657e46, roughness: .68 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.018, .025, 1.15, 8), stemMat);
    stem.rotation.z = -.25;
    herb.add(stem);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x6e8b50, roughness: .55, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const side = i % 2 ? 1 : -1;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 10), leafMat);
      leaf.scale.set(.38, 1, .13);
      leaf.position.set(side * (.12 + (i % 3) * .025), -.43 + i * .14, .02);
      leaf.rotation.z = side * -.75;
      herb.add(leaf);
    }

    // A fine, translucent steam ribbon made from independently drifting points.
    const count = 170;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      phases[i] = Math.random();
      positions[i * 3] = (Math.random() - .5) * .62;
      positions[i * 3 + 1] = Math.random() * 2.5 - .25;
      positions[i * 3 + 2] = (Math.random() - .5) * .16;
    }
    const steamGeometry = new THREE.BufferGeometry();
    steamGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const steamMaterial = new THREE.PointsMaterial({ color: 0xffe8c6, size: .035, transparent: true, opacity: .34, depthWrite: false, blending: THREE.AdditiveBlending });
    const steam = new THREE.Points(steamGeometry, steamMaterial);
    steam.position.set(.05, .4, .25);
    rig.add(steam);

    const clock = new THREE.Clock();
    let raf = 0;
    let inView = true;
    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.6));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width < 600 ? 43 : 34;
      camera.position.x = 0;
      rig.position.x = width < 600 ? 1.25 : 3.0;
      rig.position.y = width < 600 ? .92 : -.05;
      rig.scale.setScalar(width < 600 ? .48 : .82);
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) draw(); else cancelAnimationFrame(raf);
    }, { threshold: 0 });
    visibility.observe(canvas);

    const draw = () => {
      if (!inView) return;
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        rig.position.y = (window.innerWidth < 600 ? .92 : -.05) + Math.sin(t * .48) * .07;
        rig.rotation.y = -.22 + Math.sin(t * .22) * .035;
        tomato.rotation.z = Math.sin(t * .65) * .045;
        produce.position.y = Math.sin(t * .56) * .035;
        const arr = steamGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < count; i++) {
          const p = (phases[i] + t * .17) % 1;
          arr[i * 3] = Math.sin(p * Math.PI * 2 + phases[i] * 11) * (.12 + p * .22);
          arr[i * 3 + 1] = p * 2.6 - .05;
          arr[i * 3 + 2] = Math.cos(p * Math.PI * 2) * .06;
        }
        steamGeometry.attributes.position.needsUpdate = true;
        steamMaterial.opacity = .18 + (Math.sin(t * .8) + 1) * .075;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      visibility.disconnect();
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Points) {
          node.geometry.dispose();
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="kitchen-atmosphere" aria-hidden="true" />;
}
