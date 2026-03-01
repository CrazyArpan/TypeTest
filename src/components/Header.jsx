import React from "react";
import { Type, Volume2, VolumeX } from "lucide-react";
import { difficulties } from "../data/words";

export function Header({
    selectedTime,
    setSelectedTime,
    difficulty,
    setDifficulty,
    engineState,
    soundEnabled,
    setSoundEnabled
}) {
    return (
        <header className="w-full flex justify-between items-center py-6 mb-8 border-b border-white/10 dark:border-white/5 transition-colors duration-300">
            <div className="flex items-center gap-3 group cursor-pointer">
                <div className="bg-gradient-to-br from-primary to-primary-hover p-2 rounded-xl text-white shadow-lg shadow-primary/30 transition-all duration-300 group-hover:scale-105 group-hover:shadow-primary/50">
                    <Type size={24} className="stroke-[2.5]" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 font-mono transition-all">
                    type<span className="text-primary drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">test</span>
                </h1>
            </div>

            <div className="flex items-center gap-6">
                {/* Only show options if race is not in progress */}
                {engineState !== "run" && (
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSoundEnabled(!soundEnabled)}
                            className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-foreground hover:bg-white/10 transition-all duration-300 hover:scale-105"
                            title={soundEnabled ? "Mute Sounds" : "Enable Sounds"}
                        >
                            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                        </button>
                        {/* Timer Options */}
                        <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10 shadow-inner">
                            {[30, 60, 120].map((time) => (
                                <button
                                    key={time}
                                    onClick={() => setSelectedTime(time)}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${selectedTime === time
                                        ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                                        : "text-gray-400 hover:text-foreground hover:bg-white/10"
                                        }`}
                                >
                                    {time}s
                                </button>
                            ))}
                        </div>

                        {/* Difficulty Options */}
                        <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10 shadow-inner hidden sm:flex">
                            <button
                                onClick={() => setDifficulty(difficulties.EASY)}
                                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${difficulty === difficulties.EASY
                                    ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                                    : "text-gray-400 hover:text-foreground hover:bg-white/10"
                                    }`}
                            >
                                Easy
                            </button>
                            <button
                                onClick={() => setDifficulty(difficulties.MEDIUM)}
                                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${difficulty === difficulties.MEDIUM
                                    ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                                    : "text-gray-400 hover:text-foreground hover:bg-white/10"
                                    }`}
                            >
                                Medium
                            </button>
                            <button
                                onClick={() => setDifficulty(difficulties.HARD)}
                                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${difficulty === difficulties.HARD
                                    ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                                    : "text-gray-400 hover:text-foreground hover:bg-white/10"
                                    }`}
                            >
                                Hard
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
