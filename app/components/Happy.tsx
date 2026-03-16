"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

// ✅ はじめから：ゲームだけ初期化（図鑑は残す）
import { resetGameProgress } from "../lib/progress";

// ✅ ログアウト：Cookie削除（DBは消さない）
import { clearUserIdCookie } from "../lib/auth";

export default function Machine() {
    const router = useRouter();
    const LOGOUT_REDIRECT = "/";

    return (
        <main className="w-full min-h-screen flex justify-center items-center">
        <div className="relative">
            <Image
            src="/images/takoyaki-machine1.png"
            alt="たこ焼き機"
            width={700}
            height={300}
            />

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

            {/* たこ焼きイラスト配置 */}
            <div className="absolute top-[34.5%] left-[18.5%]">
            <Image src="/images/happy4.png" alt="たこ焼き" width={140} height={140} />
            </div>

            <div className="absolute top-[34.5%] left-[39.5%]">
            <Image src="/images/happy5.png" alt="たこ焼き" width={140} height={140} />
            </div>

            <div className="absolute top-[34.5%] right-[19.5%]">
            <Image src="/images/happy6.png" alt="たこ焼き" width={140} height={140} />
            </div>

            <div className="absolute bottom-[18%] left-[18.5%]">
            <Image src="/images/happy5.png" alt="たこ焼き" width={140} height={140} />
            </div>

            <div className="absolute bottom-[18%] left-[39.5%]">
            <Image src="/images/happy6.png" alt="たこ焼き" width={140} height={140} />
            </div>

            <div className="absolute bottom-[18%] right-[19.5%]">
            <Image src="/images/happy4.png" alt="たこ焼き" width={140} height={140} />
            </div>
        </div>
        </main>
    );
}
