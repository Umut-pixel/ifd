"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

const CityGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a); // Dark background

    // Kamera
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 20);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Işıklar
    const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
    scene.add(ambientLight);
    
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    // Grid (city blocks) with height variations
    const gridSize = 20;
    const blockSize = 1;
    const blocks: THREE.Mesh[] = [];

    const blockGeom = new THREE.BoxGeometry(blockSize, 0.2, blockSize);

    for (let x = -gridSize / 2; x < gridSize / 2; x++) {
      for (let z = -gridSize / 2; z < gridSize / 2; z++) {
        // Random height for cyberpunk effect
        const height = 0.2 + Math.random() * 3;
        const blockGeomWithHeight = new THREE.BoxGeometry(blockSize, height, blockSize);
        
        const mat = new THREE.MeshStandardMaterial({
          color: 0x1a1a2e,
          emissive: 0x000000,
          metalness: 0.9,
          roughness: 0.1,
        });
        
        const block = new THREE.Mesh(blockGeomWithHeight, mat);
        block.position.set(x * blockSize, height / 2, z * blockSize);
        (block as any).originalScale = { x: 1, y: 1, z: 1 };
        scene.add(block);
        blocks.push(block);
      }
    }

    // Add neon grid lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    const lineColors: number[] = [];

    // Horizontal lines
    for (let x = -gridSize / 2; x <= gridSize / 2; x++) {
      linePositions.push(x * blockSize, 0, -gridSize / 2 * blockSize);
      linePositions.push(x * blockSize, 0, gridSize / 2 * blockSize);
      lineColors.push(0, 0.3, 1, 0, 0.3, 1); // Blue neon
    }

    // Vertical lines
    for (let z = -gridSize / 2; z <= gridSize / 2; z++) {
      linePositions.push(-gridSize / 2 * blockSize, 0, z * blockSize);
      linePositions.push(gridSize / 2 * blockSize, 0, z * blockSize);
      lineColors.push(0, 0.3, 1, 0, 0.3, 1); // Blue neon
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.6
    });

    const gridLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(gridLines);

    // Raycaster hover
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredBlock: THREE.Mesh | null = null;

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    container.addEventListener("mousemove", onMouseMove);

    // Scroll-triggered camera animation
    gsap.to(camera.position, {
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
      y: 5,
      z: 15,
      ease: "power2.inOut",
    });

    // Grid morph animation (flatten to 2D)
    gsap.to(blocks, {
      scaleY: 0.1,
      scrollTrigger: {
        trigger: container,
        start: "center center",
        end: "bottom top",
        scrub: 1,
      },
      ease: "power2.inOut",
      stagger: 0.001
    });

    // Render loop
    const animate = () => {
      requestAnimationFrame(animate);

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(blocks);

      // Reset all blocks
      blocks.forEach((block) => {
        const mat = block.material as THREE.MeshStandardMaterial;
        mat.emissive.setHex(0x000000);
        mat.color.setHex(0x1a1a2e);
        
        // Reset scale
        if ((block as any).originalScale) {
          block.scale.set(
            (block as any).originalScale.x,
            (block as any).originalScale.y,
            (block as any).originalScale.z
          );
        }
      });

      // Highlight hovered block
      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const mat = hit.material as THREE.MeshStandardMaterial;
        
        // Neon yellow effect
        mat.emissive.setHex(0xffff00);
        mat.color.setHex(0x444400);
        
        // GSAP pulse animation
        if (hoveredBlock !== hit) {
          hoveredBlock = hit;
          gsap.to(hit.scale, {
            x: 1.1,
            y: 1.1,
            z: 1.1,
            duration: 0.2,
            ease: "power2.out",
            yoyo: true,
            repeat: 1
          });
        }
      } else {
        hoveredBlock = null;
      }

      // Animate grid lines
      gridLines.rotation.y += 0.001;

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      container.removeChild(renderer.domElement);
      container.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default CityGrid;
