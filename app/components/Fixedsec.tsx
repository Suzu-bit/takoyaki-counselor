"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  children?: ReactNode;
};

export default function Fixedsec({ children }: Props) {
  const router = useRouter();

  return (
    <main className="w-full">
      {/* のれん */}
      <div className="w-full">
        <Image
          src="/images/noren2.png"
          alt="のれん"
          width={1029}
          height={224}
          quality={95}
          className="w-full h-auto"
          sizes="100vw"
        />
      </div>

      {/* 図鑑エリア */}
      <div className="w-full flex justify-center mt-12">
        <div className="w-[1000px] max-w-[95vw]">
          <div className="bg-[#3a3a3a] border-30 rounded-3xl border-red-900">
            <div className="grid grid-cols-5">
              {children}
            </div>
          </div>

          {/* 戻るボタン */}
          <div className="flex justify-end mt-6 mb-6">
            <button
              onClick={() => router.back()}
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
          </div>
        </div>
      </div>
    </main>
  );
}
