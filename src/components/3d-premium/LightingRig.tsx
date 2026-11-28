'use client';

import { Environment } from '@react-three/drei';

export default function LightingRig() {
    return (
        <>
            {/* Key Light - Warm main source */}
            {/* Key Light - Sharp white/blue light from top-right */}
            <spotLight
                position={[10, 10, 10]}
                angle={0.2}
                penumbra={0.5}
                intensity={3}
                castShadow
                shadow-mapSize={[2048, 2048]}
                color="#ffffff"
            />

            {/* Fill Light - Deep Purple from bottom-left */}
            <pointLight
                position={[-10, -10, -10]}
                intensity={1}
                color="#4c1d95"
                distance={20}
            />

            {/* Rim Light 1 - Strong Indigo Edge */}
            <spotLight
                position={[-5, 5, -5]}
                angle={0.4}
                penumbra={0.2}
                intensity={5}
                color="#6366f1" // Bright Indigo
            />

            {/* Structured Light - Bottom Up Glow */}
            <spotLight
                position={[0, -8, 0]}
                angle={0.6}
                penumbra={1}
                intensity={4}
                color="#a855f7" // Purple glow
                castShadow={false}
            />

            {/* Environment for realistic reflections */}
            <Environment preset="city" />
        </>
    );
}
