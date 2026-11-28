'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';

function Grid() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Slowly move grid towards camera to simulate infinite forward motion
            // Or just rotate it slightly
            meshRef.current.rotation.z += 0.001;
        }
    });

    const gridMaterial = new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color('#6366F1') }
        },
        vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            varying vec2 vUv;
            uniform vec3 uColor;
            
            void main() {
                // Simple grid pattern
                float strength = 0.0;
                float stepSize = 0.05;
                
                if (mod(vUv.x, stepSize) < 0.002 || mod(vUv.y, stepSize) < 0.002) {
                    strength = 0.1;
                }
                
                // Fade out at edges
                float dist = distance(vUv, vec2(0.5));
                strength *= (1.0 - dist * 2.0);

                if (strength <= 0.0) discard;

                gl_FragColor = vec4(uColor, strength);
            }
        `,
        transparent: true
    });

    return (
        <Plane ref={meshRef} args={[50, 50]} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -5, -10]}>
            <meshBasicMaterial color="#6366F1" wireframe transparent opacity={0.1} />
        </Plane>
    );
}

export default function AnimatedGrid() {
    return (
        <div className="fixed inset-0 -z-10 pointer-events-none opacity-40">
            <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
                <Grid />
            </Canvas>
        </div>
    );
}
