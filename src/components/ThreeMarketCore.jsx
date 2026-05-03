import { Box } from "@chakra-ui/react";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeMarketCore = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const coreGeometry = new THREE.IcosahedronGeometry(1.42, 2);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x170d26,
      roughness: 0.28,
      metalness: 0.76,
      emissive: 0x2a0b4f,
      emissiveIntensity: 0.42,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(coreGeometry),
      new THREE.LineBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.62 })
    );
    core.add(wire);

    const ringMaterial = new THREE.LineBasicMaterial({ color: 0x19c8ff, transparent: true, opacity: 0.74 });
    [1.95, 2.45, 2.95].forEach((radius, index) => {
      const curve = new THREE.EllipseCurve(0, 0, radius, radius * (0.52 + index * 0.08), 0, Math.PI * 2);
      const points = curve.getPoints(144).map((point) => new THREE.Vector3(point.x, point.y, 0));
      const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), ringMaterial.clone());
      ring.rotation.x = Math.PI / 2.4 + index * 0.34;
      ring.rotation.y = index * 0.65;
      group.add(ring);
    });

    const particleGeometry = new THREE.SphereGeometry(0.055, 16, 16);
    const particleMaterials = [0xb6ff3b, 0xff7a1a, 0x19c8ff, 0xff4f1f].map(
      (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.42 })
    );
    const particles = [];
    for (let i = 0; i < 44; i += 1) {
      const particle = new THREE.Mesh(particleGeometry, particleMaterials[i % particleMaterials.length]);
      particle.userData = {
        radius: 2.15 + Math.random() * 1.52,
        speed: 0.22 + Math.random() * 0.48,
        angle: Math.random() * Math.PI * 2,
        tilt: -0.78 + Math.random() * 1.56,
      };
      particles.push(particle);
      group.add(particle);
    }

    const grid = new THREE.GridHelper(9, 28, 0xff7a1a, 0x321a49);
    grid.position.y = -2.05;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    scene.add(grid);

    const keyLight = new THREE.PointLight(0xff7a1a, 6.4, 12);
    keyLight.position.set(3.2, 3.5, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x19c8ff, 5.4, 12);
    rimLight.position.set(-3.5, -1.2, 3.8);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight(0xffffff, 0.42));

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / Math.max(clientHeight, 1);
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      group.rotation.y = elapsed * 0.18;
      group.rotation.x = Math.sin(elapsed * 0.35) * 0.08;
      core.rotation.y = elapsed * 0.42;
      core.rotation.x = elapsed * 0.21;
      grid.position.z = (elapsed * 0.42) % 1;

      particles.forEach((particle) => {
        const { radius, speed, angle, tilt } = particle.userData;
        const next = angle + elapsed * speed;
        particle.position.set(Math.cos(next) * radius, Math.sin(next * 1.3 + tilt) * 0.78, Math.sin(next) * radius * 0.48);
      });

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      mount.removeChild(renderer.domElement);
      coreGeometry.dispose();
      coreMaterial.dispose();
      particleGeometry.dispose();
      particleMaterials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, []);

  return <Box ref={mountRef} position="absolute" inset="0" pointerEvents="none" />;
};

export default ThreeMarketCore;
