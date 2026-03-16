"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
    src: string;          
    ariaLabel?: string;
    className?: string;
};

export default function VoiceButton({ src, ariaLabel = "音声を再生", className = "" }: Props) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
    // Audio生成
    audioRef.current = new Audio(src);
    audioRef.current.preload = "auto";

    const a = audioRef.current;

    const onEnded = () => setPlaying(false);
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);

    a.addEventListener("ended", onEnded);
    a.addEventListener("pause", onPause);
    a.addEventListener("play", onPlay);

    return () => {
        a.pause();
        a.currentTime = 0;
        a.removeEventListener("ended", onEnded);
        a.removeEventListener("pause", onPause);
        a.removeEventListener("play", onPlay);
        audioRef.current = null;
    };
    }, [src]);

    const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;

    try {
        if (a.paused) {
            a.currentTime = 0; 
            await a.play();
        } else {
        a.pause();
        a.currentTime = 0;
        }
    } catch (e) {
        console.error("Audio play failed:", e);
    }
    };

    return (
    <button
        type="button"
        onClick={toggle}
        aria-label={ariaLabel}
        className={`
        inline-flex items-center justify-center
        w-10 h-10 rounded-full
        bg-white/90 hover:bg-white
        border-2 border-lime-500
        shadow-md active:scale-95 transition
        ${className}
        `}
    >
        <span className="text-xl">{playing ? "⏸️" : "🔊"}</span>
    </button>
    );
}
