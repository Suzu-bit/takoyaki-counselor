'use client';

import Image from 'next/image';
import { useRouter } from "next/navigation"; 
import { useState } from "react";
import Fixed from './components/Fixed';

const API_BASE = "http://localhost/takoyaki-api";

export default function Home() {
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");

  const [nameError, setNameError] = useState(false);
  const [passError, setPassError] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleStart = async () => {
    let hasError = false;
    setAuthError(null);

    if (!name) {
      setNameError(true);
      hasError = true;
    }
    if (!pass) {
      setPassError(true);
      hasError = true;
    }

    if (hasError) {
      setTimeout(() => {
        setNameError(false);
        setPassError(false);
      }, 500);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/auth.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: name,
          password: pass,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        if (json.error === "wrong_password") {
          setAuthError("パスワードがちがうよ！");
        } else {
          setAuthError("ログインできなかったよ…");
        }
        return;
      }

      // ログイン成功 → Cookie保存
      const maxAge = 3650 * 24 * 60 * 60;
      document.cookie = `takoyaki_uid=${encodeURIComponent(json.userId)}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;

      // ゲーム開始
      router.push("/start");

    } catch (e) {
      console.error(e);
      setAuthError("通信エラーが起きたよ…");
    }
  };

  const baseInputClass = `
    w-full h-15 px-4 py-2 rounded-2xl
    border-2 text-lg bg-white
    focus:outline-none focus:ring-2
  `;

  return (
    <main className="min-h-screen bg-[#eedbbd]">

      {/* のれん */}
      <Fixed />

      <div className="flex items-center justify-center gap-4 mt-4">
        <Image
          src="/images/octopus.png"
          alt="タコ"
          width={200}
          height={200}
          className="w-[300px] h-auto"
        />

        <div className="relative">
          <Image
            src="/images/speech-bubble1.png"
            alt="吹き出し"
            width={300}
            height={250}
            className="w-[500px] h-auto"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6">

            {/* 名前 */}
            <div className={`w-full max-w-[320px] ${nameError ? "shake" : ""}`}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="なまえを入れてね！"
                className={`${baseInputClass} text-3xl font-bold ${
                  nameError
                    ? "border-red-500 text-red-600 focus:ring-red-400"
                    : "border-lime-500 focus:ring-lime-400"
                }`}
              />
            </div>

            {/* パスワード */}
            <div className={`w-full max-w-[320px] mt-2 ${passError ? "shake" : ""}`}>
              <input
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="パスワードを入れてね！"
                className={`${baseInputClass} text-3xl font-bold ${
                  passError
                    ? "border-red-500 text-red-600 focus:ring-red-400"
                    : "border-lime-500 focus:ring-lime-400"
                }`}
              />
            </div>

            {/* 認証エラー */}
            {authError && (
              <p className="mt-2 text-red-600 font-bold">{authError}</p>
            )}

            <button 
              onClick={handleStart}
              className="
                mt-6 w-80 h-15
                rounded-2xl text-3xl font-bold tracking-widest
                bg-lime-500 text-white hover:bg-lime-300
              "
            >
              はじめる
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}
