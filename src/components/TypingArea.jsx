import React, { useMemo } from "react";
import { cn } from "../utils/helpers";
import { motion } from "framer-motion";

export function TypingArea({ words, typed, engineState }) {
    // Break words into characters for individual rendering 
    // Optimization: wrap in useMemo to avoid recalculating character array on every single frame,
    // but typed changes every frame, so we still remap. It's fast enough.
    const characters = words.split("");

    return (
        <div className="w-full max-w-6xl mx-auto">
            <div className="relative font-mono text-2xl sm:text-3xl md:text-4xl leading-relaxed tracking-wide h-64 overflow-hidden mask-fade-out">

                {engineState === "start" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-[2px] z-10 rounded-xl transition-all">
                        <p className="text-lg text-primary animate-pulse font-sans font-medium">Start typing to begin...</p>
                    </div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-gray-400 dark:text-gray-500/70 select-none whitespace-pre-wrap break-words"
                    style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}
                >
                    {characters.map((char, index) => {
                        const isTyped = index < typed.length;
                        const isCorrect = isTyped && typed[index] === char;
                        const isIncorrect = isTyped && typed[index] !== char;
                        const isCurrent = index === typed.length && engineState !== "finish";

                        return (
                            <span
                                key={`${char}-${index}`}
                                className={cn(
                                    "transition-all duration-150 relative text-3xl font-medium",
                                    isCorrect && "text-correct drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]",
                                    isIncorrect && "text-incorrect bg-incorrect/10 rounded-sm drop-shadow-[0_0_8px_rgba(248,113,113,0.3)] border-b-2 border-incorrect/50",
                                    isCurrent && "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-primary after:rounded-full after:shadow-[0_0_8px_rgba(168,85,247,0.8)] after:animate-pulse text-foreground drop-shadow-md",
                                    !isTyped && !isCurrent && "opacity-60"
                                )}
                            >
                                {char}
                            </span>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
}
