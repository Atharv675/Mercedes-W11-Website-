"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center transition-all duration-500",
                scrolled ? "bg-mercedes-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
        >
            <div className="flex items-center gap-4">
                <span className="font-[family-name:var(--font-orbitron)] font-bold text-xl tracking-widest text-white">
                    MERCEDES-AMG <span className="text-mercedes-teal">PETRONAS</span>
                </span>
            </div>

            <button className="hidden md:block group relative px-6 py-2 overflow-hidden border border-mercedes-teal/30 hover:border-mercedes-teal transition-colors rounded-sm">
                <div className="absolute inset-0 bg-mercedes-teal/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative font-[family-name:var(--font-orbitron)] text-sm tracking-widest uppercase">
                    Configurator
                </span>
            </button>
        </motion.nav>
    );
}
