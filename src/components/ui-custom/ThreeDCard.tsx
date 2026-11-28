'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

interface ThreeDCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function ThreeDCard({ children, className = '' }: ThreeDCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const rY = ((mouseX / width) - 0.5) * 20; // Max rotation 10 deg
        const rX = ((mouseY / height) - 0.5) * -20;

        setRotateX(rX);
        setRotateY(rY);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            ref={ref}
            className={`relative transform-style-3d perspective-1000 ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX,
                rotateY,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
                transformStyle: 'preserve-3d',
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
                style={{
                    transform: 'translateZ(50px)',
                }}
            />
            {children}
        </motion.div>
    );
}
