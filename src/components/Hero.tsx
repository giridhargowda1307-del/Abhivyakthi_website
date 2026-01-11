import React, { useEffect, useRef, useState } from "react";
import ak from '../images/ak.jpg';
import ak1 from '../images/ak1.jpg';
import hassanamba from '../images/hassanamba.jpg';
import hassanamba1 from '../images/hassanamba1.jpg';
import inc from '../images/inc.jpg';
import inc1 from '../images/inc1.jpg';
import sargam2 from '../images/sargam2.jpg';
import snehada2 from '../images/snehada2.jpg';
import soul from '../images/soul.jpg';
import soul1 from '../images/soul1.jpg';
import swar from '../images/swar.jpg';
import swar1 from '../images/swar1.jpg';
import vtu from '../images/vtu.jpg';
import vtu1 from '../images/vtu1.jpg';

const IMAGES = [ak, ak1, hassanamba, hassanamba1, inc, inc1, sargam2, snehada2, soul, soul1, swar, swar1, vtu, vtu1];

export function Hero() {
    const [index, setIndex] = useState(0);
    const paused = useRef(false);
    const manualTimeout = useRef<number | null>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (!paused.current) {
                setIndex((i) => (i + 1) % IMAGES.length);
            }
        }, 3000);

        return () => {
            clearInterval(interval);
            if (manualTimeout.current) window.clearTimeout(manualTimeout.current);
        };
    }, []);

    const pauseFor = (ms = 3000) => {
        paused.current = true;
        if (manualTimeout.current) window.clearTimeout(manualTimeout.current);
        manualTimeout.current = window.setTimeout(() => {
            paused.current = false;
            manualTimeout.current = null;
        }, ms);
    };

    const goTo = (i: number) => {
        setIndex(i);
        pauseFor();
    };

    const prev = () => {
        setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
        pauseFor();
    };

    const next = () => {
        setIndex((i) => (i + 1) % IMAGES.length);
        pauseFor();
    };

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
            onMouseEnter={() => (paused.current = true)}
            onMouseLeave={() => (paused.current = false)}
        >
            <div className="absolute inset-0">
                {IMAGES.map((src, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                            i === index ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ backgroundImage: `url(${src})` }}
                        aria-hidden
                    />
                ))}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20" aria-hidden />

            {/* Left arrow (end of image - left side) */}
            <button
                onClick={prev}
                aria-label="Previous"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                style={{ color: '#DC143C' }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            {/* Right arrow (end of image - right side) */}
            <button
                onClick={next}
                aria-label="Next"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                style={{ color: '#DC143C' }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </section>
    );
}

declare module '*.jpg';
declare module '*.jpeg';
declare module '*.png';
declare module '*.webp';
declare module '*.svg';
export default Hero;