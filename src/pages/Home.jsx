import React, { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { StatsPanel } from "../components/StatsPanel";
import { TypingArea } from "../components/TypingArea";
import { ResultModal } from "../components/ResultModal";
import { useTypingEngine, STARTING_TIME } from "../hooks/useTypingEngine";
import { useTheme } from "../hooks/useTheme";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { difficulties } from "../data/words";

export function Home() {
    const { theme, toggleTheme } = useTheme();
    const [bestScore, setBestScore] = useLocalStorage("typetest-best-wpm", 0);
    const [difficulty, setDifficulty] = useState(difficulties.EASY);

    const [soundEnabled, setSoundEnabled] = useLocalStorage("typetest-sound", true);

    const {
        state,
        words,
        typed,
        timeLeft,
        selectedTime,
        errors,
        wpm,
        cpm,
        accuracy,
        history,
        streak,
        resetTest,
        handleKeyDown,
    } = useTypingEngine(difficulty, soundEnabled);

    // Global key listener for typing and quick restart
    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            // Quick restart with Tab
            if (e.key === "Tab") {
                e.preventDefault();
                resetTest();
                return;
            }
            handleKeyDown(e);
        };

        window.addEventListener("keydown", handleGlobalKeyDown);
        return () => window.removeEventListener("keydown", handleGlobalKeyDown);
    }, [handleKeyDown, resetTest]);

    // Update best score when finished
    useEffect(() => {
        if (state === "finish" && wpm > bestScore) {
            setBestScore(wpm);
        }
    }, [state, wpm, bestScore, setBestScore]);

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/30 relative overflow-hidden">
            {/* Background Animated Gradient Mesh */}
            <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen animate-pulse pointer-events-none transition-opacity duration-1000 ${state === 'run' ? 'opacity-30' : 'opacity-100'}`} />
            <div className={`absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary-hover/10 blur-[120px] rounded-full mix-blend-screen animate-pulse pointer-events-none transition-opacity duration-1000 ${state === 'run' ? 'opacity-30' : 'opacity-100'}`} style={{ animationDelay: '2s' }} />

            <div className="max-w-7xl mx-auto px-6 flex flex-col min-h-screen relative z-10 w-full">
                <div className={`transition-opacity duration-700 ${state === "run" ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
                    <Header
                        selectedTime={selectedTime}
                        setSelectedTime={resetTest}
                        difficulty={difficulty}
                        setDifficulty={setDifficulty}
                        engineState={state}
                        soundEnabled={soundEnabled}
                        setSoundEnabled={setSoundEnabled}
                    />
                </div>

                <main className="flex-1 flex flex-col justify-center pb-20">
                    <StatsPanel
                        wpm={wpm}
                        cpm={cpm}
                        accuracy={accuracy}
                        timeLeft={timeLeft}
                        totalTime={selectedTime}
                        streak={streak}
                    />

                    <TypingArea
                        words={words}
                        typed={typed}
                        engineState={state}
                    />
                </main>

                <footer className={`py-6 text-center text-gray-500 dark:text-gray-400 text-sm transition-opacity duration-700 ${state === "run" ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
                    <p>Type characters directly to begin. Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-white/10 rounded-md mx-1 font-mono text-xs">Tab</kbd> to restart.</p>
                </footer>
            </div>

            <ResultModal
                isOpen={state === "finish"}
                wpm={wpm}
                cpm={cpm}
                accuracy={accuracy}
                errors={errors}
                totalCharacters={typed.length}
                bestScore={bestScore}
                history={history}
                onRestart={() => resetTest()}
            />
        </div>
    );
}
