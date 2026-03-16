"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { takoyaki } from "../../../components/products";

import { loadProgress, saveProgress } from "../../../lib/progress";

const happyImageMap: Record<string, string> = {
    sad: "/images/happy4.png",
    angry: "/images/happy4.png",
    shy: "/images/happy5.png",
    tired: "/images/happy5.png",
    sulk: "/images/happy6.png",
    hard: "/images/happy6.png",
    snowman: "/images/happy4.png",
    santa: "/images/happy4.png",
    blueegg: "/images/happy5.png",
    yellowegg: "/images/happy5.png",
    mummy: "/images/happy6.png",
    altair: "/images/happy4.png",
    vega: "/images/happy4.png",
    valentine: "/images/happy5.png",
    daruma: "/images/happy6.png",
    ricecake: "/images/happy6.png",
    ogre: "/images/happy4.png",
    };

    export default function WorryChoices() {
    const router = useRouter();
    const params = useParams<{ slug: string }>();
    const slug = decodeURIComponent((params.slug ?? "")).trim();

    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [isSmiling, setIsSmiling] = useState(false);
    const [isLocked, setIsLocked] = useState(false);

    // 効果音
    const okAudioRef = useRef<HTMLAudioElement | null>(null);
    const ngAudioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;

        okAudioRef.current = new Audio(
        "/sound/Quiz-Ding_Dong03-4(Single).mp3"
        );
        ngAudioRef.current = new Audio(
        "/sound/Quiz-Buzzer02-1(Mid).mp3"
        );

        // モバイル等での遅延対策
        okAudioRef.current.preload = "auto";
        ngAudioRef.current.preload = "auto";

        return () => {
        okAudioRef.current = null;
        ngAudioRef.current = null;
        };
    }, []);

    const playOk = () => {
        const a = okAudioRef.current;
        if (!a) return;
        try {
        a.currentTime = 0;
        void a.play();
        } catch {}
    };

    const playNg = () => {
        const a = ngAudioRef.current;
        if (!a) return;
        try {
        a.currentTime = 0;
        void a.play();
        } catch {}
    };

    const item = takoyaki.find((t) => t.slug === slug);

    if (!item) {
        return (
        <main className="min-h-screen bg-[#eedbbd] flex items-center justify-center">
            <p className="text-xl font-bold">データが見つかりませんでした</p>
        </main>
        );
    }

    const correctIndexMap: Record<string, number> = {
        sad: 0,
        shy: 1,
        sulk: 3,
        tired: 0,
        hard: 2,
        angry: 2,
        snowman: 3,
        santa: 0,
        blueegg: 1,
        yellowegg: 3,
        mummy: 2,
        altair: 2,
        vega: 1,
        valentine: 3,
        daruma: 0,
        ricecake: 2,
        ogre: 0,
    };

    const correctIndex = correctIndexMap[slug] ?? 0;
    const choices = [item.choice1, item.choice2, item.choice3, item.choice4];

    const handleClick = (index: number) => {
        if (isLocked) return;

        setSelectedIndex(index);
        const isCorrect = index === correctIndex;

        // 効果音
        if (isCorrect) playOk();
        else playNg();

        // 不正解
        if (!isCorrect) return;

        setIsLocked(true);

        setTimeout(() => {
        setIsSmiling(true);

        (async () => {
            try {
            const current = (await loadProgress()) ?? {
                solved: [],
                machineOrder: [],
                picturebookOrder: [],
            };

            const solvedSet = new Set(current.solved);
            solvedSet.add(slug);
            const solvedArray = Array.from(solvedSet);

            const machineOrder = current.machineOrder.includes(slug)
                ? current.machineOrder
                : [...current.machineOrder, slug];

            const picturebookOrder = current.picturebookOrder.includes(slug)
                ? current.picturebookOrder
                : [...current.picturebookOrder, slug];

            await saveProgress({
                solved: solvedArray,
                machineOrder,
                picturebookOrder,
            });

            const totalCount = 6;
            const solvedCount = solvedArray.length;

            setTimeout(() => {
                if (solvedCount >= totalCount) router.push("/complete");
                else router.push("/worry");
            }, 2000);
            } catch (e) {
            console.error("DB save failed:", e);
            setTimeout(() => router.push("/worry"), 2000);
            }
        })();
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-[#eedbbd] flex items-center justify-center">
        <div className="flex flex-col items-center gap-10">
            <div className="flex items-start gap-12">
            <div className="flex flex-col items-center">
                <div className="relative">
                <Image
                    src="/images/speech-bubble3.png"
                    alt="吹き出し"
                    width={360}
                    height={200}
                    className="w-[360px] h-auto mt-8"
                />
                <p className="absolute inset-0 flex items-center justify-center text-xl font-bold text-black leading-relaxed px-8">
                    {item.explain}
                </p>
                </div>

                <Image
                src={isSmiling ? happyImageMap[slug] : item.image}
                alt={item.slug}
                width={item.width ?? 200}
                height={item.height ?? 200}
                className="w-[300px] h-auto"
                />
            </div>

            <div className="flex flex-col items-center justify-center gap-7 w-[420px] min-h-[630px]">
                {choices.map((choice, idx) => {
                const isSelected = selectedIndex === idx;
                const showIcon = selectedIndex !== null && isSelected;
                const isCorrect = idx === correctIndex;
                const iconSrc = isCorrect ? "/images/maru.png" : "/images/batsu.png";

                let buttonColor = "bg-lime-500 hover:bg-lime-300";
                if (selectedIndex !== null && isSelected) {
                    buttonColor = isCorrect ? "bg-red-400" : "bg-blue-300";
                }

                return (
                    <div key={idx} className="relative w-full">
                    {showIcon && (
                        <Image
                        src={iconSrc}
                        alt={isCorrect ? "正解" : "不正解"}
                        width={100}
                        height={100}
                        className="absolute -top-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                        />
                    )}

                    <button
                        onClick={() => handleClick(idx)}
                        className={`
                        w-full text-left px-6 py-3 text-white
                        rounded-2xl border-4 border-white
                        text-xl font-bold shadow-md transition
                        hover:brightness-105 ${buttonColor}
                        `}
                    >
                        {choice}
                    </button>
                    </div>
                );
                })}

                <button
                onClick={() => router.push(`/worry/${slug}`)}
                className="
                    mt-10 bg-red-500 hover:bg-red-400
                    text-white text-2xl font-bold
                    px-12 py-4 rounded-2xl
                    border-[5px] border-white
                    shadow-md active:scale-95 transition
                "
                >
                もどる
                </button>
            </div>
            </div>
        </div>
        </main>
    );
}
