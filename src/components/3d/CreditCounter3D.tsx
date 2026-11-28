'use client';

import { Canvas } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';

function Counter({ count }: { count: number | string }) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Text
                fontSize={1.5}
                color="#FFFFFF"
                anchorX="center"
                anchorY="middle"
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            >
                {count}
                <meshStandardMaterial attach="material" color="#6366F1" emissive="#6366F1" emissiveIntensity={0.5} />
            </Text>
        </Float>
    );
}

export default function CreditCounter3D({ count }: { count: number | string }) {
    return (
        <div className="h-16 w-32 relative">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Counter count={count} />
            </Canvas>
        </div>
    );
}
