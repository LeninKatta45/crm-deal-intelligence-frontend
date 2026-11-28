'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ParticleBackground() {
    const [particles, setParticles] = useState<{ id: number; style: any }[]>([]);

    useEffect(() => {
        // Create only on client to avoid hydration mismatch
        const newParticles = Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            style: {
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                duration: Math.random() * 20 + 10,
                delay: Math.random() * 5,
            },
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute bg-indigo-500 rounded-full"
                    style={{
                        top: particle.style.top,
                        left: particle.style.left,
                        width: particle.style.width,
                        height: particle.style.height,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0.1, 0.4, 0.1],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: particle.style.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: particle.style.delay
                    }}
                />
            ))}
        </div>
    );
}
