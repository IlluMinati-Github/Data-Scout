// /frontend/app/components/three/Scene.jsx
'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { useState, useRef } from 'react';

const Scene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 1.5] }}>
      <Stars />
    </Canvas>
  );
};

function Stars(props) {
  const ref = useRef();
  
  // Use a more modern and reliable way to generate a Float32Array
  // and ensure it's a non-empty array before generating points.
  const [sphere] = useState(() => 
    new Float32Array(random.inSphere(new Float32Array(5000 * 3), { radius: 1.5 }))
  );

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00aaff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default Scene;