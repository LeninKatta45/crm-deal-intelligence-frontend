'use client';

import { useRef, useLayoutEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

export default function HeroCube() {
    const meshRef = useRef<THREE.Group>(null);
    const [isExploded, setIsExploded] = useState(false);

    const animateCube = (targetIsExploded: boolean) => {
        if (!meshRef.current) return;
        const duration = 1.5;
        const ease = "power4.inOut";
        meshRef.current.children.forEach((child: any) => {
            const { originalPos } = child.userData;
            if (originalPos) {
                const explodeFactor = 3.5;
                gsap.to(child.position, {
                    x: targetIsExploded ? originalPos[0] * explodeFactor : originalPos[0],
                    y: targetIsExploded ? originalPos[1] * explodeFactor : originalPos[1],
                    z: targetIsExploded ? originalPos[2] * explodeFactor : originalPos[2],
                    duration: duration,
                    ease: ease,
                    stagger: { amount: 0.5, from: "center" }
                });
                gsap.to(child.rotation, {
                    x: targetIsExploded ? Math.random() * Math.PI : 0,
                    y: targetIsExploded ? Math.random() * Math.PI : 0,
                    duration: duration,
                    ease: ease,
                });
            }
        });
    };

    useLayoutEffect(() => {
        if (meshRef.current) {
            // Initial Float/Entrance Animation - Re-enabled with safe defaults
            gsap.fromTo(meshRef.current.scale,
                { x: 0, y: 0, z: 0 },
                { x: 1, y: 1, z: 1, duration: 2, ease: "elastic.out(1, 0.5)" }
            );
            gsap.from(meshRef.current.rotation, {
                y: Math.PI * 2,
                x: Math.PI,
                duration: 2.5,
                ease: "power3.out",
                onComplete: () => {
                    setTimeout(() => {
                        setIsExploded(true);
                        animateCube(true);
                    }, 500);
                }
            });
        }
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;
        // Continuous rotation influenced by mouse
        const x = state.pointer.x * 0.2; // Reduced sensitivity for heavy feel
        const y = state.pointer.y * 0.2;
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, x + (state.clock.getElapsedTime() * 0.1), 0.05);
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -y, 0.05);
    });

    const toggleExplode = (e: any) => {
        e.stopPropagation();
        const newState = !isExploded;
        setIsExploded(newState);
        animateCube(newState);
    };

    const cubes = [];
    // Increased size
    const size = 1.0;
    const gap = 0.1;
    const offset = size + gap;

    for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
                const position = [x * offset, y * offset, z * offset];
                cubes.push(
                    <RoundedBox
                        key={`${x}-${y}-${z}`}
                        args={[size, size, size]}
                        radius={0.1}
                        smoothness={4} // Higher smoothness for better highlights
                        position={position as [number, number, number]}
                        userData={{ originalPos: position }} // Store original pos for re-assembly
                        castShadow
                        receiveShadow
                    >
                        <meshStandardMaterial
                            color="#111111" // Darker base
                            emissive="#222222"
                            emissiveIntensity={0.2}
                            roughness={0.1} // Increased roughness to reduce fireflies
                            metalness={1.0} // Fully metallic
                        // Removed clearcoat/transmission to simplify and fix artifacts
                        />
                    </RoundedBox>
                );
            }
        }
    }

    return (
        <Float
            speed={2}
            rotationIntensity={0.2}
            floatIntensity={0.5}
            floatingRange={[-0.2, 0.2]}
        >
            <group
                ref={meshRef}
                onClick={toggleExplode}
                onPointerOver={() => document.body.style.cursor = 'pointer'}
                onPointerOut={() => document.body.style.cursor = 'auto'}
            >
                {cubes}
            </group>
        </Float>
    );
}
