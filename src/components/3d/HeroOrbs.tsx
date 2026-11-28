'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

function FloatingOrb({ position, color, speed, scale }: any) {
    const meshRef = useRef<THREE.Mesh>(null);
    const timeOffset = useMemo(() => Math.random() * 100, []);

    useFrame((state) => {
        if (meshRef.current) {
            const time = state.clock.getElapsedTime();
            // Organic floating movement using sin/cos
            meshRef.current.position.y = position[1] + Math.sin(time * speed + timeOffset) * 0.5;
            meshRef.current.position.x = position[0] + Math.cos(time * speed * 0.5 + timeOffset) * 0.2;
            meshRef.current.rotation.x = time * 0.1;
            meshRef.current.rotation.y = time * 0.1;
        }
    });

    return (
        <Sphere ref={meshRef} args={[scale, 32, 32]} position={position}>
            <meshPhysicalMaterial
                color={color}
                metalness={0.1}
                roughness={0.2}
                transmission={0.9} // Glass-like
                thickness={0.5}
                transparent
                opacity={0.8}
            />
        </Sphere>
    );
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#6366F1" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#8B5CF6" />

            <FloatingOrb position={[-3, 2, -5]} color="#6366F1" speed={0.5} scale={1} />
            <FloatingOrb position={[3, -1, -3]} color="#8B5CF6" speed={0.4} scale={1.2} />
            <FloatingOrb position={[-1, -2, -6]} color="#6366F1" speed={0.6} scale={0.8} />
            <FloatingOrb position={[2, 3, -8]} color="#8B5CF6" speed={0.3} scale={1.5} />
            <FloatingOrb position={[0, 0, -10]} color="#6366F1" speed={0.2} scale={2} />

            <EffectComposer>
                <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={0.5} />
            </EffectComposer>
        </>
    );
}

export default function HeroOrbs() {
    return (
        <div className="absolute inset-0 -z-10 bg-[#0A0A0F]">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <Scene />
            </Canvas>
        </div>
    );
}
