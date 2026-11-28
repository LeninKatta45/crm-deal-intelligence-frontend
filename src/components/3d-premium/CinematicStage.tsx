'use client';

import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { Suspense } from 'react';
import LightingRig from './LightingRig';
import HeroCube from './HeroCube';
import ParticleField from './ParticleField';

import * as THREE from 'three';

export default function CinematicStage() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                shadows
                dpr={[1, 2]}
                gl={{
                    antialias: true,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    outputColorSpace: THREE.SRGBColorSpace,
                    preserveDrawingBuffer: true
                }}
                camera={{ position: [0, 0, 8], fov: 45 }}
            >
                <Suspense fallback={null}>
                    <LightingRig />

                    <HeroCube />
                    <ParticleField />

                    {/* Post Processing Pipeline */}
                    <EffectComposer disableNormalPass>
                        <Bloom
                            luminanceThreshold={0.65} // Lower threshold to catch more glow
                            mipmapBlur
                            intensity={0.5} // Balanced intensity
                            radius={0.4}
                        />
                        <Noise opacity={0.015} /> {/* Reduced noise for cleaner look */}
                        <Vignette eskil={false} offset={0.1} darkness={0.8} />
                    </EffectComposer>
                </Suspense>
            </Canvas>
        </div>
    );
}
