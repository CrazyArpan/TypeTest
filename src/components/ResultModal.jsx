import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Trophy } from "lucide-react";
import { PerformanceGraph } from "./PerformanceGraph";

export function ResultModal({
    isOpen,
    wpm,
    cpm,
    accuracy,
    errors,
    totalCharacters,
    bestScore,
    history,
    onRestart,
}) {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-background/80 backdrop-blur-md"
                        onClick={onRestart}
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#09090b]/80 border border-white/10 p-8 shadow-[0_0_50px_rgba(168,85,247,0.15)] backdrop-blur-2xl"
                    >
                        {/* Subtle inner top glow */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                        <div className="text-center mb-10 mt-2">
                            <h2 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 mb-3">
                                Test Complete
                            </h2>
                            <p className="text-gray-400 font-medium">
                                Here's how you performed
                            </p>
                        </div>

                        <PerformanceGraph data={history} />

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center flex flex-col items-center justify-center">
                                <span className="text-sm font-medium text-primary uppercase tracking-wider mb-1">
                                    WPM
                                </span>
                                <span className="text-5xl font-black text-primary font-mono tracking-tighter">
                                    {wpm}
                                </span>
                            </div>

                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center flex flex-col items-center justify-center">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                                    Accuracy
                                </span>
                                <span className="text-4xl font-bold text-foreground font-mono">
                                    {accuracy}%
                                </span>
                            </div>

                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center flex flex-col items-center justify-center">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                                    Characters
                                </span>
                                <div className="flex items-center gap-2 font-mono mt-1">
                                    <span className="text-correct font-semibold">{totalCharacters - errors}</span>
                                    <span className="text-gray-500">/</span>
                                    <span className="text-incorrect font-semibold">{errors}</span>
                                </div>
                            </div>

                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center flex flex-col items-center justify-center">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                                    Best Score
                                </span>
                                <div className="flex items-center gap-2 mt-1">
                                    <Trophy size={16} className="text-yellow-500" />
                                    <span className="text-2xl font-bold text-foreground font-mono">
                                        {bestScore}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={onRestart}
                            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-primary to-primary-hover text-white font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group mb-4"
                        >
                            <RefreshCw
                                size={22}
                                className="group-hover:rotate-180 transition-transform duration-500"
                            />
                            Restart Test
                        </button>
                        <p className="text-center text-xs text-gray-500">Press <kbd className="font-mono bg-white/10 rounded px-1.5 py-0.5 mx-1">Tab</kbd> to restart quickly</p>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
