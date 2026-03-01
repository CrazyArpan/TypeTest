import React from "react";
import { formatTime } from "../utils/helpers";
import { motion } from "framer-motion";

export function StatsPanel({ wpm, cpm, accuracy, timeLeft, totalTime, streak }) {
    const progressPercentage = ((totalTime - timeLeft) / totalTime) * 100;

    return (
        <div className="w-full max-w-6xl mx-auto mb-10 mt-4 relative">
            <div className="grid grid-cols-5 gap-4 sm:gap-6 mb-6 text-center bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-xl shadow-black/20">
                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        Timer
                    </span>
                    <motion.span
                        key={timeLeft}
                        initial={{ opacity: 0.5, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold font-mono text-primary">
                        {formatTime(timeLeft)}
                    </motion.span>
                </div>

                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        WPM
                    </span>
                    <span className="text-3xl font-bold font-mono text-foreground">
                        {wpm}
                    </span>
                </div>

                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        CPM
                    </span>
                    <span className="text-3xl font-bold font-mono text-foreground">
                        {cpm}
                    </span>
                </div>

                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        Accuracy
                    </span>
                    <span className="text-3xl font-bold font-mono text-foreground">
                        {accuracy}%
                    </span>
                </div>

                <div className="flex flex-col relative">
                    <span className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        Streak
                    </span>
                    <span className={`text-3xl font-bold font-mono transition-colors duration-300 ${streak > 25 ? 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]' : 'text-foreground'}`}>
                        {streak}
                    </span>
                    {streak >= 50 && (
                        <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="absolute -top-4 right-4 sm:right-8 text-2xl"
                        >
                            🔥
                        </motion.span>
                    )}
                </div>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10 shadow-inner p-0.5">
                <motion.div
                    className="h-full bg-gradient-to-r from-primary to-primary-hover rounded-full shadow-[0_0_10px_rgba(168,85,247,0.7)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1, ease: "linear" }}
                />
            </div>
        </div>
    );
}
