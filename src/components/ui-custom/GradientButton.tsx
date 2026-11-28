'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
    children: React.ReactNode;
}

export default function GradientButton({ loading, children, className = '', ...props }: GradientButtonProps) {
    const motionProps = props as any; // Bypass TS conflict between React.HTMLAttributes and Framer Motion
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
                relative px-6 py-4 rounded-xl font-semibold text-white 
                bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] 
                hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-300
                flex items-center justify-center gap-2
                overflow-hidden
                ${className}
            `}
            {...motionProps}
        >
            {/* Energy Ring Effect Overlay */}
            <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />

            {loading ? (
                <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Processing...</span>
                </>
            ) : (
                children
            )}
        </motion.button>
    );
}
