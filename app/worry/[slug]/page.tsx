"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { takoyaki } from "../../components/products";

export default function WorryDetail() {
    const router = useRouter();
    const params = useParams<{ slug: string }>();
    const slug = decodeURIComponent((params.slug ?? "")).trim();

    const item = takoyaki.find((t) => t.slug === slug)!;

    return (
        <main className="min-h-screen bg-[#eedbbd] flex items-center justify-center">
        <div className="flex flex-col items-center gap-15">
            {/* たこ焼き＋吹き出し */}
            <div className="flex items-center">
            {/* たこ焼き */}
            <Image
                src={item.image}
                alt={item.slug}
                width={item.width ?? 220}
                height={item.height ?? 220}
                className="w-[350px] h-auto"
            />

            {/* 吹き出し */}
            <div className="relative">
                <Image
                src="/images/speech-bubble1.png"
                alt="吹き出し"
                width={420}
                height={220}
                className="w-[420px] h-auto"
                />
                <p
                className="
                    absolute 
                    w-3/4
                    top-1/2 left-1/2 
                    -translate-x-1/2 -translate-y-1/2
                    text-xl font-bold text-black
                    leading-relaxed px-6
                "
                >
                {item.explain}
                </p>
            </div>
            </div>

            {/* ボタン */}
            <div className="flex gap-6">
            {/* 戻る → たこ焼き機の画面（/worry） */}
            <button
                onClick={() => router.push("/worry")}
                className="
                bg-red-500 hover:bg-red-400
                text-white text-2xl font-bold
                px-12 py-5
                rounded-2xl
                border-[5px] border-white
                shadow-md
                active:scale-95 transition
                "
            >
                もどる
            </button>

            {/* 解決する → 選択肢ページへ（/worry/[slug]/choices） */}
            <button
                onClick={() => router.push(`/worry/${slug}/choices`)}
                className="
                bg-lime-500 hover:bg-lime-300
                text-white text-2xl font-bold
                px-12 py-5
                rounded-2xl
                border-[5px] border-white
                shadow-md
                active:scale-95 transition
                "
            >
                解決する
            </button>
            </div>
        </div>
        </main>
    );
}
