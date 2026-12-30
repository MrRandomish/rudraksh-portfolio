import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;

  float wave(vec3 p) {
    return sin(p.x * 2.4 + uTime * 0.9) * 0.06
         + sin(p.y * 3.1 - uTime * 0.75) * 0.05
         + sin(p.z * 2.7 + uTime * 1.1) * 0.05;
  }

  void main() {
    float n = wave(position);
    vec3 displaced = position + normal * n;
    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vNoise = n;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAG = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.4);

    vec3 deep = vec3(0.06, 0.04, 0.16);
    vec3 violet = vec3(0.55, 0.36, 0.98);
    vec3 cyan = vec3(0.22, 0.74, 0.97);
    vec3 pearl = vec3(0.92, 0.90, 1.0);

    float shift = 0.5 + 0.5 * sin(uTime * 0.5 + vWorldPos.y * 1.8 + vNoise * 9.0);
    vec3 rimCol = mix(violet, cyan, shift);
    vec3 col = mix(deep, rimCol, clamp(fresnel * 1.35 + 0.2, 0.0, 1.0));
    col += pearl * pow(fresnel, 4.5) * 0.85;

    gl_FragColor = vec4(col, 0.98);
  }
`;

export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural HDR studio lighting for real metallic & glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.1, 9.2);

    // Studio lights
    const keyLight = new THREE.DirectionalLight(0xe4dcff, 2.4);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 18, 20);
    rimLight.position.set(-4.5, -2.5, 4);
    scene.add(rimLight);

    const violetGlow = new THREE.PointLight(0x8b5cf6, 22, 18);
    violetGlow.position.set(4, 2, -2);
    scene.add(violetGlow);

    // Sculptural 3D core
    const rig = new THREE.Group();
    scene.add(rig);

    // 1. Inner fluid plasma shader core
    const shaderMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: VERT,
      fragmentShader: FRAG,
    });
    const innerCore = new THREE.Mesh(new THREE.SphereGeometry(1.08, 96, 96), shaderMat);
    rig.add(innerCore);

    // 2. Outer glossy refractive glass shell
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.65,
      ior: 1.45,
      thickness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.42,
    });
    const glassShell = new THREE.Mesh(new THREE.SphereGeometry(1.36, 64, 64), glassMat);
    rig.add(glassShell);

    // 3. Brushed titanium gimbal rings (solid lit PBR metal)
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4e0,
      metalness: 0.94,
      roughness: 0.2,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
    });

    const darkMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x262634,
      metalness: 0.9,
      roughness: 0.28,
      emissive: 0x2e1065,
      emissiveIntensity: 0.35,
    });

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.055, 32, 160), titaniumMat);
    ringA.rotation.x = Math.PI * 0.37;
    ringA.rotation.y = Math.PI * 0.12;
    rig.add(ringA);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.036, 28, 160), darkMetalMat);
    ringB.rotation.x = -Math.PI * 0.24;
    ringB.rotation.y = Math.PI * 0.33;
    rig.add(ringB);

    const ringC = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.018, 20, 160), titaniumMat);
    ringC.rotation.x = Math.PI * 0.52;
    ringC.rotation.z = Math.PI * 0.15;
    rig.add(ringC);

    // 4. Precision chrome satellites
    const satMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4ff,
      metalness: 1.0,
      roughness: 0.08,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.3,
    });
    const sats = [];
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 24), satMat);
      rig.add(s);
      sats.push({ mesh: s, radius: 1.88 + i * 0.28, speed: 0.35 + i * 0.11, phase: i * 1.57 });
    }

    // 5. Restrained depth starfield
    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 26;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xdfd8ff, size: 0.032, transparent: true, opacity: 0.48 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let mx = 0;
    let my = 0;
    let scrollPct = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollPct = window.scrollY / max;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = reduce ? 0 : clock.getElapsedTime();
      shaderMat.uniforms.uTime.value = t;

      const isMobile = window.innerWidth < 900;
      const baseScale = isMobile ? 0.62 : 0.96;
      const scrollFade = Math.max(0.55, 1 - scrollPct * 0.42);
      rig.scale.setScalar(baseScale * scrollFade);

      const targetX = isMobile ? 0 : 2.55 - Math.sin(scrollPct * Math.PI) * 2.55;
      const targetY = Math.sin(t * 0.6) * 0.09 + (isMobile ? -0.35 : 0.05) - scrollPct * 0.4;
      rig.position.x += (targetX - rig.position.x) * 0.05;
      rig.position.y += (targetY - rig.position.y) * 0.05;
      rig.position.z += (-scrollPct * 2.2 - rig.position.z) * 0.05;

      rig.rotation.y += (mx * 0.38 - rig.rotation.y) * 0.04;
      rig.rotation.x += (my * 0.24 - rig.rotation.x) * 0.04;

      ringA.rotation.z = t * 0.24;
      ringB.rotation.z = -t * 0.18;
      ringC.rotation.z = t * 0.1;
      glassShell.rotation.y = t * 0.08;

      for (const s of sats) {
        const a = t * s.speed + s.phase;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a * 0.85) * 0.72,
          Math.sin(a) * s.radius
        );
      }

      stars.rotation.y = t * 0.012 + scrollPct * 0.35;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="hero-canvas" ref={mountRef} aria-hidden="true" />;
}
