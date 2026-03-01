import { useState, useEffect, useCallback, useRef } from "react";
import { generateWords } from "../data/words";
import { calculateWPM, calculateCPM, calculateAccuracy } from "../utils/helpers";
import { initAudio, playKeystrokeSound, playErrorSound } from "../utils/audio";

/**
 * State machine for the typing test
 */
export const STARTING_TIME = 30;

export function useTypingEngine(difficulty, soundEnabled = true) {
    const [state, setState] = useState("start"); // 'start' | 'run' | 'finish'
    const [words, setWords] = useState("");
    const [timeLeft, setTimeLeft] = useState(STARTING_TIME);
    const [selectedTime, setSelectedTime] = useState(STARTING_TIME);
    const [typed, setTyped] = useState("");
    const [errors, setErrors] = useState(0);
    const [streak, setStreak] = useState(0);

    // Real-time statistics
    const [wpm, setWpm] = useState(0);
    const [cpm, setCpm] = useState(0);
    const [accuracy, setAccuracy] = useState(100);
    const [history, setHistory] = useState([]); // { second: number, wpm: number, accuracy: number }[]

    // References to track precise state inside intervals/handlers without dependency loops
    const intervalRef = useRef(null);
    const typedRef = useRef(typed);
    typedRef.current = typed;

    // Initialize the test words
    const resetTest = useCallback((newTime = selectedTime) => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        // Generate ~500 chars worth of words to ensure they don't run out during 120s
        setWords(generateWords(100, difficulty));
        setState("start");
        setTimeLeft(newTime);
        setSelectedTime(newTime);
        setTyped("");
        setErrors(0);
        setWpm(0);
        setCpm(0);
        setAccuracy(100);
        setHistory([]);
        setStreak(0);
    }, [difficulty, selectedTime]);

    // Initial load
    useEffect(() => {
        resetTest();
    }, [resetTest]);

    // Start the timer
    const startTimer = useCallback(() => {
        if (state === "run") return;

        setState("run");
        intervalRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current);
                    setState("finish");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, [state]);

    // Handle keystrokes
    const handleKeyDown = useCallback(
        (e) => {
            if (state === "finish") return; // Don't accept input when finished

            const key = e.key;

            // Handle generic valid characters
            if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                if (state === "start") {
                    startTimer();
                    initAudio(); // Initialize audio context on first user interaction
                }

                // Prevent typing beyond the generated words
                if (typedRef.current.length >= words.length) return;

                setTyped((prev) => {
                    const newTyped = prev + key;
                    // Check if error
                    if (words[prev.length] !== key) {
                        setErrors((errs) => errs + 1);
                        setStreak(0); // break streak
                        if (soundEnabled) playErrorSound();
                    } else {
                        setStreak((s) => s + 1); // increment streak
                        if (soundEnabled) playKeystrokeSound();
                    }
                    return newTyped;
                });
            }

            // Handle backspace
            if (key === "Backspace") {
                setStreak(0); // break streak on backspace
                setTyped((prev) => prev.slice(0, -1));
            }
        },
        [state, words, startTimer, soundEnabled]
    );

    // Calculate stats per tick / typed updates
    useEffect(() => {
        if (state !== "run") return;

        const timeElapsed = selectedTime - timeLeft;

        // Total typed correctly so far
        let correctChars = 0;
        for (let i = 0; i < typed.length; i++) {
            if (typed[i] === words[i]) correctChars++;
        }

        const currentWpm = calculateWPM(correctChars, timeElapsed);
        const currentCpm = calculateCPM(correctChars, timeElapsed);
        const currentAcc = calculateAccuracy(correctChars, typed.length);

        setWpm(currentWpm);
        setCpm(currentCpm);
        setAccuracy(currentAcc);

        // Update history tracker if time string changed (to avoid multiple pushes per second on fast typing)
        if (timeElapsed > 0 && (history.length === 0 || history[history.length - 1].second !== timeElapsed)) {
            setHistory(prev => [...prev, { second: timeElapsed, wpm: currentWpm, accuracy: currentAcc }]);
        }

    }, [typed, timeLeft, state, selectedTime, words]);

    // Expose engine properties
    return {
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
    };
}
