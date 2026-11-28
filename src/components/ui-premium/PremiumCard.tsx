'use client';

import { cn } from "@/lib/utils";

// Enhanced Premium Card with "Border Beam" effect and Spotlight sweep
export function PremiumCard({
    children,
    className,
    innerClassName,
    glowColor = "#6366F1",
    duration = "8s" // Slower default duration
}: {
    children: React.ReactNode,
    className?: string,
    innerClassName?: string,
    glowColor?: string,
    duration?: string
}) {
    return (
        <div className={cn("relative rounded-3xl p-[3px] overflow-hidden group isolate", className)}>
            {/* 1. Moving Border Beam (The "Spinning" Glow) */}
            <div className="absolute inset-[-100%] animate-[spin_linear_infinite] opacity-100 z-0"
                style={{
                    background: `conic-gradient(from 0deg, transparent 0%, transparent 70%, ${glowColor} 85%, ${glowColor} 90%, transparent 100%)`,
                    animationDuration: duration
                }}
            />

            {/* 2. Inner Card Background (The "Mask") */}
            <div className={cn("relative z-10 h-full w-full bg-[#0A0A0F]/90 backdrop-blur-xl rounded-[22px] overflow-hidden", innerClassName)}>

                {/* Sweep Effect inside the card */}
                <div className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay">
                    <div
                        className="absolute top-0 left-[-150%] w-[80%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] animate-[shine_8s_ease-in-out_infinite] delay-1000"
                    />
                </div>

                {/* Actual Content */}
                <div className="relative z-20 h-full">
                    {children}
                </div>
            </div>

            {/* Ambient Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-current to-transparent opacity-5 blur-3xl pointer-events-none z-0" style={{ color: glowColor }} />
        </div>
    );
}
