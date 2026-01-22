'use client';

import React, { useRef, useState, useEffect } from 'react';

interface SpotlightProps {
    className?: string;
    fill?: string;
}

export function Spotlight({ className = '', fill = 'rgba(255, 255, 255, 0.1)' }: SpotlightProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!divRef.current) return;

            const div = divRef.current;
            const rect = div.getBoundingClientRect();

            setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        };

        const handleMouseEnter = () => setOpacity(1);
        const handleMouseLeave = () => setOpacity(0);

        const parent = divRef.current?.parentElement;
        if (parent) {
            parent.addEventListener('mousemove', handleMouseMove);
            parent.addEventListener('mouseenter', handleMouseEnter);
            parent.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            if (parent) {
                parent.removeEventListener('mousemove', handleMouseMove);
                parent.removeEventListener('mouseenter', handleMouseEnter);
                parent.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, []);

    return (
        <div
            ref={divRef}
            className={`pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 ${className}`}
            style={{
                opacity,
                background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${fill}, transparent 40%)`,
            }}
        />
    );
}
