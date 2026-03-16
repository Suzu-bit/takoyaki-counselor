"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// はじめから：ゲームだけ初期化（図鑑は残す）
import { resetGameProgress } from "../lib/progress";

// ログアウト：Cookie削除（DBは消さない）
import { clearUserIdCookie } from "../lib/auth";

type TakoyakiItem = {
    slug: string;
    image: string;
    width: number;
    height: number;
    isSolved: boolean;
    };

    type MachineProps = {
    items: TakoyakiItem[];
    interactive?: boolean;
    showButtons?: boolean;
    };

    export default function Machine({
    items,
    interactive = true,
    showButtons = true,
    }: MachineProps) {
    const router = useRouter();
    const LOGOUT_REDIRECT = "/";

    const positions = [
        "top-[34%] left-[18.5%]",
        "top-[34%] left-[39.5%]",
        "top-[34%] right-[19.5%]",
        "bottom-[18%] left-[18.5%]",
        "bottom-[18%] left-[39.5%]",
        "bottom-[18%] right-[19.5%]",
    ];

    const limitedItems = items.slice(0, positions.length);

    return (
        <div className="relative inline-block align-top">
        <Image
            src="/images/takoyaki-machine1.png"
            alt="たこ焼き機"
            width={700}
            height={300}
            className="block"
            priority
        />

        {showButtons && (
            <>
            {/* はじめから：solved & machineOrder だけ初期化（図鑑は残す） */}
            <button
                type="button"
                onClick={async () => {
                try {
                    await resetGameProgress();
                } catch (e) {
                    console.error("resetGameProgress failed:", e);
                }
                router.push("/start");
                }}
                className="
                absolute top-[12%] left-[20%]
                w-30 h-30 bg-lime-500 hover:bg-lime-300
                rounded-full flex items-center justify-center
                shadow-md cursor-pointer active:scale-95 transition
                "
            >
                <span className="font-bold text-2xl tracking-widest text-white">
                はじめから
                </span>
            </button>
            </>
        )}

        {/* ログアウト：Cookie削除してログイン画面へ（DBは消さない） */}
        <button
            type="button"
            onClick={() => {
            try {
                clearUserIdCookie();
            } catch (e) {
                console.error("clearUserIdCookie failed:", e);
            }
            router.push(LOGOUT_REDIRECT);
            }}
            className="
            absolute top-[12%] right-[20.5%]
            w-30 h-30
            bg-red-500 hover:bg-red-400
            rounded-full
            flex items-center justify-center
            shadow-md
            cursor-pointer
            active:scale-95
            transition
            "
        >
            <span className="w-28 font-bold text-2xl tracking-widest text-white text-center">
            ログアウト
            </span>
        </button>

        {limitedItems.map((item, index) => {
            const posClass = positions[index];
            if (!posClass) return null;

            const clickableClasses =
            interactive && !item.isSolved
                ? "cursor-pointer hover:-translate-y-3 hover:scale-105 transition-all duration-300 ease-out"
                : "cursor-default";

            return (
            <div
                key={item.slug}
                className={`absolute ${posClass} ${clickableClasses}`}
                onClick={() => {
                if (!interactive) return;
                if (!item.isSolved) router.push(`/worry/${item.slug}`);
                }}
            >
                <Image
                src={item.image}
                alt={`takoyaki-${item.slug}`}
                width={item.width}
                height={item.height}
                />
            </div>
            );
        })}
        </div>
    );
}
