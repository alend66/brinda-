import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { L, FLOOR, vis, local } from '../timeline.js';
import { store, clamp, easeOut } from '../store.js';
import { STATS } from '../content.js';

const X = [-4.5, -1.5, 1.5, 4.5];

export default function Towers() {
  const { size } = useThree();
  const root = useRef();
  const bodies = useRef([]);
  const caps = useRef([]);
  const edges = useRef([]);
  const twW = store.mobile ? 0.68 : 0.95;
  const edgeGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(twW, 1, twW)),
    [twW]
  );
  const v = useMemo(() => new THREE.Vector3(), []);
  const xs = store.mobile ? X.map((x) => x * 0.58) : X;

  useFrame((s) => {
    const d = Math.abs(s.camera.position.z - L.towers);
    root.current.visible = d < 55;
    if (!root.current.visible) return;
    const tl = store.tl;
    const i0 = tl.index.numbers;
    const seg = tl.segs[i0];
    const prev = tl.segs[i0 - 1];
    const approach = clamp((store.off - prev.he) / (seg.hs - prev.he));
    const t = s.clock.elapsedTime;
    const sv = vis(tl, store.off, i0, 0.5);
    const padX = store.mobile ? Math.max(42, size.width * 0.12) : 24;
    STATS.forEach((st, i) => {
      const k = easeOut(
        clamp(approach * 1.5 - i * 0.12 + clamp(local(tl, store.off, i0)) * 0.3)
      );
      const h = Math.max(0.001, st.h * k);
      const b = bodies.current[i];
      b.scale.y = h;
      b.position.y = FLOOR + h / 2;
      caps.current[i].position.y = FLOOR + h + 0.03;
      caps.current[i].material.color.setScalar(1.6 + Math.sin(t * 2 + i) * 0.4);
      const e = edges.current[i];
      e.scale.y = h;
      e.position.y = FLOOR + h / 2;

      const el = store.labels.towers[i];
      if (el) {
        v.set(xs[i], FLOOR + h + 0.55, L.towers).project(s.camera);
        const rawX = (v.x * 0.5 + 0.5) * size.width;
        const x = clamp(rawX, padX, size.width - padX);
        const y = clamp((-v.y * 0.5 + 0.5) * size.height, store.mobile ? size.height * 0.24 : 40, size.height * 0.78);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
        el.style.opacity = v.z > 1 ? '0' : String(sv * clamp(k * 1.4));
      }
    });
  });

  return (
    <group ref={root}>
      {STATS.map((st, i) => (
        <group key={i} position={[xs[i], 0, L.towers]}>
          <mesh ref={(el) => (bodies.current[i] = el)}>
            <boxGeometry args={[twW, 1, twW]} />
            <meshPhysicalMaterial
              color="#121214"
              metalness={0.9}
              roughness={0.2}
              clearcoat={1}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh ref={(el) => (caps.current[i] = el)}>
            <boxGeometry args={[twW + 0.02, 0.05, twW + 0.02]} />
            <meshBasicMaterial color={[2, 2, 2]} toneMapped={false} />
          </mesh>
          <lineSegments ref={(el) => (edges.current[i] = el)} geometry={edgeGeo}>
            <lineBasicMaterial color="#d6d6de" transparent opacity={0.55} />
          </lineSegments>
        </group>
      ))}
      <pointLight position={[0, 4, L.towers + 4]} intensity={50} distance={20} color="#e8e8f0" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR + 0.01, L.towers]}>
        <ringGeometry args={[7.5, 7.53, 128]} />
        <meshBasicMaterial
          color={[1.4, 1.4, 1.5]}
          toneMapped={false}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}
