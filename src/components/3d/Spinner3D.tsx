'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Torus } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function SpinningTorus() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x += delta * 2;
            ref.current.rotation.y += delta * 2;
        }
    });

    return (
        <Torus ref={ref} args={[1, 0.4, 16, 100]}>
            <meshStandardMaterial color="#6366F1" wireframe />
        </Torus>
    );
}

export default function Spinner3D() {
    return (
        <div className="h-24 w-24">
            <Canvas>
                <ambientLight />
                <pointLight position={[10, 10, 10]} />
                <SpinningTorus />
            </Canvas>
        </div>
    );
}
