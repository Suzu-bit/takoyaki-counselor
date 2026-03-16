'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';  
import Machine from "../components/Machine";
import { takoyaki } from "../components/products";
import VoiceButton from "../components/VoiceButton";

// Machine に渡す型
type MachineItem = {
    slug: string;
    image: string;
    width: number;
    height: number;
    isSolved: boolean;
    };

    export default function Home() {
    const router = useRouter(); 

    // ▼ Machine に渡す6個のタコ焼きデータ
    const machineItems: MachineItem[] = takoyaki.map((t) => ({
        slug: t.slug,
        image: t.image,
        width: t.width ?? 200,
        height: t.height ?? 200,
        isSolved: false, 
    }));

    return (
        <main className="flex items-center justify-center bg-[#eedbbd]">

        {/* 吹き出し */}
        <div className="">
            <div className="relative">

            {/* 吹き出し画像 */}
            <Image
                src="/images/speech-bubble2.png"
                alt="吹き出し"
                width={200}
                height={200}
                className="w-[450px] h-auto"
            />

            {/* 吹き出し中身 */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4">

                <p className="w-100 px-3 py-2 text-center text-xl font-bold text-black">
                たこやき達にはなにやらお悩みがあるみたい！<br />
                このままじゃ美味しいたこやきが食べられない...。<br />
                みんなの力で解決してあげよう！
                </p>

                {/*　音声再生ボタン　*/}
                <VoiceButton
                src="/sound/first.mp3"
                ariaLabel="たこやきの説明を再生"
                className="absolute bottom-0 right-6"
                />

                {/* 解決するボタン */}
                <button
                onClick={() => router.push("/worry")}  // ★ そのまま使える
                className="mt-2 w-80 h-13 px-3 py-1 rounded-2xl text-3xl font-bold tracking-widest bg-lime-500 text-white hover:bg-lime-300"
                >
                解決する
                </button>

                {/* たこやき図鑑ボタン */}
                <button
                type="button"
                onClick={() => router.push("/picturebook")}
                className="mt-2 mb-10 w-80 h-13 px-3 py-1 rounded-2xl text-3xl font-bold tracking-widest bg-lime-500 text-white hover:bg-lime-300"
                >
                たこやき図鑑
                </button>
            </div>
            </div>

            {/* タコ */}
            <Image
            src="/images/octopus.png"
            alt="タコ"
            width={200}
            height={200}
            className="w-[300px] h-auto ml-10"
            />
        </div>

        {/* たこ焼き機 */}
        <div>
            <Machine items={machineItems} interactive={false} showButtons={false} />
        </div>

        </main>
    );
}
