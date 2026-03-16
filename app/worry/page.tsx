"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Machine from "../components/Machine";
import { takoyaki } from "../components/products";
import VoiceButton from "../components/VoiceButton";

import { loadProgress, saveProgress } from "../lib/progress";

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
    vampire: "/images/happy4.png",
    mummy: "/images/happy6.png",
    altair: "/images/happy4.png",
    vega: "/images/happy4.png",
    valentine: "/images/happy5.png",
    daruma: "/images/happy6.png",
    ricecake: "/images/happy6.png",
    ogre: "/images/happy4.png",
    };

    function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
    }

    export default function Home() {
    const router = useRouter();
    const [solvedSlugs, setSolvedSlugs] = useState<string[]>([]);
    const [orderSlugs, setOrderSlugs] = useState<string[]>([]);

    useEffect(() => {
        (async () => {
        try {
            const data = await loadProgress();

            // DBにデータがある場合
            if (data) {
            setSolvedSlugs(Array.isArray(data.solved) ? data.solved : []);
            const order = Array.isArray(data.machineOrder) ? data.machineOrder : [];
            if (order.length > 0) {
                setOrderSlugs(order);
                return;
            }
            // machineOrder が空なら生成してDB保存
            const nextOrder = shuffleArray(takoyaki).slice(0, 6).map((t) => t.slug);
            setOrderSlugs(nextOrder);
            await saveProgress({
                solved: Array.isArray(data.solved) ? data.solved : [],
                machineOrder: nextOrder,
                picturebookOrder: Array.isArray(data.picturebookOrder) ? data.picturebookOrder : [],
            });
            return;
            }

            // DBにまだ何もない場合（初回）
            const nextOrder = shuffleArray(takoyaki).slice(0, 6).map((t) => t.slug);
            setSolvedSlugs([]);
            setOrderSlugs(nextOrder);
            await saveProgress({
            solved: [],
            machineOrder: nextOrder,
            picturebookOrder: [],
            });
        } catch (e) {
            console.error("failed to load/save progress:", e);
            const fallback = takoyaki.slice(0, 6).map((t) => t.slug);
            setSolvedSlugs([]);
            setOrderSlugs(fallback);
        }
        })();
    }, []);

    const items = orderSlugs
        .map((slug) => takoyaki.find((t) => t.slug === slug))
        .filter((t): t is (typeof takoyaki)[number] => Boolean(t))
        .map((t) => {
        const isSolved = solvedSlugs.includes(t.slug);
        return {
            slug: t.slug,
            image: isSolved ? happyImageMap[t.slug] ?? t.image : t.image,
            width: t.width ?? 120,
            height: t.height ?? 120,
            isSolved,
        };
        });

    return (
        <main className="min-h-screen flex items-center justify-center bg-[#eedbbd] gap-0 pt-3">
        <div className="flex flex-col items-start">
            <div className="relative">
            <Image
                src="/images/speech-bubble2.png"
                alt="吹き出し"
                width={450}
                height={300}
                className="w-[400px] h-auto"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                <p className="px-3 py-2 text-center text-xl font-bold text-black leading-relaxed">
                悩みが解決して笑顔になった<br />
                たこやき達を見てみよう！
                </p>

                {/* 音声再生ボタン */}
                <VoiceButton
                src="/sound/picturebook.mp3"
                ariaLabel="たこやきの説明を再生"
                className="absolute bottom-0 right-6"
                />

                <button
                onClick={() => router.push("/picturebook")}
                className="mt-2 mb-10 w-80 h-13 px-3 py-1 rounded-2xl text-3xl font-bold tracking-widest bg-lime-500 text-white hover:bg-lime-300"
                >
                たこやき図鑑
                </button>
            </div>
            </div>

            <Image
            src="/images/octopus.png"
            alt="タコ"
            width={300}
            height={300}
            className="w-[300px] h-auto ml-10"
            />
        </div>

        <div className="origin-center scale-[0.78] sm:scale-[0.9] lg:scale-100">
            <Machine items={items} />
        </div>
        </main>
    );
}
