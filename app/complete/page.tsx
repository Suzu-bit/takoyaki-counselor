'use client';

import { useRouter } from 'next/navigation';
import Happy from '../components/Happy';
import Image from 'next/image';
import VoiceButton from "../components/VoiceButton";


export default function Home() {
    const router = useRouter();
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
                        className="w-[400px] h-auto"
                    />

                    <div
                    className="
                        absolute inset-0
                        flex flex-col items-center justify-center
                        text-xl font-bold text-black
                        leading-relaxed text-center
                    "
                    >
                        <p className="max-w-[420px] mx-auto mb-2">
                            たこやき達が笑顔になったね！
                            <br />
                            おいしいたこやきが食べられるよ♪
                            <br />
                            みんなありがとう！
                        </p>

                        {/* 音声再生ボタン */}
                        <VoiceButton
                        src="/sound/happy.mp3"
                        ariaLabel="たこやきの説明を再生"
                        className="absolute bottom-0 right-6"
                        />

                        {/* たこやき図鑑ボタン */}
                        <button
                        type="button"
                        onClick={() => router.push("/picturebook")}
                        className="mb-10 w-80 h-13 px-3 py-1 rounded-2xl text-3xl font-bold tracking-widest bg-lime-500 text-white hover:bg-lime-300"
                        >
                        たこやき図鑑
                        </button>
                    </div>

                </div>


                {/* タコ */}
                <Image
                    src="/images/octopus-happy.png"
                    alt="タコ"
                    width={200}
                    height={200}
                    className="w-[320px] h-auto ml-10"
                />
            </div>

            <div>
                <Happy/>
            </div>
        </main>
    );
}