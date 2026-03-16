"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Fixedsec from "../components/Fixedsec";
import { takoyaki } from "../components/products";

import { loadProgress } from "../lib/progress";

export default function Home() {
    const [slugs, setSlugs] = useState<string[]>([]);

    const itemMap = useMemo(() => {
        return new Map(takoyaki.map((t) => [t.slug, t] as const));
    }, []);

    useEffect(() => {
        (async () => {
        try {
            const data = await loadProgress();
            const order = data?.picturebookOrder ?? [];
            const clean = Array.isArray(order)
            ? order.filter((v): v is string => typeof v === "string")
            : [];

            setSlugs(Array.from(new Set(clean)).slice(0, 20));
        } catch (e) {
            console.error("failed to load picturebookOrder from DB:", e);
            setSlugs([]);
        }
        })();
    }, []);

    const items = useMemo(() => {
        return slugs.map((s) => itemMap.get(s)).filter(Boolean).slice(0, 20);
    }, [slugs, itemMap]);

    const cells = Array.from({ length: 20 }, (_, i) => items[i] ?? null);

    return (
        <main className="min-h-screen bg-[#eedbbd]">
        <Fixedsec>
            {cells.map((item, i) => (
            <div
                key={i}
                className="
                aspect-square
                bg-[#3a3a3a]
                border border-black
                flex items-center justify-center
                overflow-hidden
                select-none
                "
            >
                {item && (
                <Image
                    src={item.image}
                    alt={item.slug}
                    width={item.width ?? 140}
                    height={item.height ?? 140}
                    className="w-40 h-auto pointer-events-none select-none"
                />
                )}
            </div>
            ))}
        </Fixedsec>
        </main>
    );
}
