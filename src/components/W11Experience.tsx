"use client";

import { motion, AnimatePresence } from "framer-motion";
import { carData } from "@/data/carData";
import { useMemo } from "react";
import clsx from "clsx";

interface W11ExperienceProps {
    progress: number;
}

export default function W11Experience({ progress }: W11ExperienceProps) {
    // Determine Phase
    const phase = useMemo(() => {
        if (progress < 0.33) return "hero";
        if (progress < 0.66) return "aero";
        return "power";
    }, [progress]);

    const variants = {
        hidden: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
        visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
        exit: { opacity: 0, scale: 1.05, filter: "blur(10px)" }
    };

    const transition = { duration: 0.8, ease: "easeInOut" as const };

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-12 md:p-24 overflow-hidden">

            {/* HUD Lines - Always visible but maybe animated */}
            <div className="absolute inset-0 border-[1px] border-white/5 rounded-3xl m-4 pointer-events-none" />
            <div className="absolute top-12 right-12 flex gap-4">
                <div className="h-1 w-24 bg-mercedes-teal/20" />
                <div className="h-1 w-12 bg-mercedes-teal/50" />
            </div>

            <AnimatePresence mode="wait">
                {phase === "hero" && (
                    <motion.div
                        key="hero"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={transition}
                        className="flex flex-col h-full justify-center items-start"
                    >
                        <h1 className="font-[family-name:var(--font-orbitron)] text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                            {carData.hero.title}
                        </h1>
                        <h2 className="font-[family-name:var(--font-orbitron)] text-2xl md:text-3xl text-mercedes-teal tracking-[0.2em] mb-8">
                            {carData.hero.subtitle}
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-mercedes-teal to-transparent" />
                    </motion.div>
                )}

                {phase === "aero" && (
                    <motion.div
                        key="aero"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={transition}
                        className="flex flex-col h-full justify-center items-start md:items-start"
                    >
                        <div className="bg-black/40 backdrop-blur-sm p-8 border-l-2 border-mercedes-teal">
                            <h3 className="font-[family-name:var(--font-orbitron)] text-4xl mb-2 text-white">
                                {carData.features.aero.title}
                            </h3>
                            <p className="font-[family-name:var(--font-rajdhani)] text-xl md:text-2xl text-gray-300 max-w-lg leading-relaxed">
                                {carData.features.aero.description}
                            </p>
                        </div>
                    </motion.div>
                )}

                {phase === "power" && (
                    <motion.div
                        key="power"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={transition}
                        className="flex flex-col h-full justify-center items-end text-right"
                    >
                        <div className="bg-black/40 backdrop-blur-sm p-8 border-r-2 border-mercedes-teal text-right">
                            <h3 className="font-[family-name:var(--font-orbitron)] text-4xl mb-2 text-white">
                                Power Unit
                            </h3>
                            <div className="flex flex-col gap-2">
                                <div className="text-6xl font-bold font-[family-name:var(--font-rajdhani)] text-mercedes-teal">
                                    {carData.specs.horsepower}
                                </div>
                                <div className="text-2xl text-gray-400 font-[family-name:var(--font-orbitron)]">
                                    {carData.specs.engine}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Persistent Bottom Data */}
            <div className="flex justify-between items-end">
                <div className="font-[family-name:var(--font-rajdhani)] text-gray-500 text-sm">
                    SCROLL TO EXPLORE
                </div>
                <div className="font-[family-name:var(--font-rajdhani)] text-mercedes-teal text-xl">
                    {(progress * 100).toFixed(0)}%
                </div>
            </div>
        </div>
    );
}
