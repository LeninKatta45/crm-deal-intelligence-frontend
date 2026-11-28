'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface GlassButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'ghost';
    isLoading?: boolean;
    children: React.ReactNode;
}

export default function GlassButton({
    className,
    variant = 'primary',
    children,
    isLoading,
    ...props
}: GlassButtonProps) {

    const variants = {
        primary: "bg-white/10 text-white border-white/10 hover:bg-white/20 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]",
        secondary: "bg-black/40 text-gray-300 border-white/5 hover:bg-black/60 hover:text-white",
        ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative rounded-full px-8 py-4 text-sm font-medium transition-all duration-300",
                "backdrop-blur-xl border",
                "flex items-center justify-center gap-2",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}

            {/* Inner Glow Polish */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-t from-white/0 via-white/5 to-white/10 pointer-events-none" />
        </motion.button>
    );
}
