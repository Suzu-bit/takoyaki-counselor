// app/lib/progress.ts
export type ProgressData = {
    solved: string[];
    machineOrder: string[];
    picturebookOrder: string[];
    };

    const API_BASE = "http://localhost/takoyaki-api";
    const USER_COOKIE = "takoyaki_uid";

    /* Cookie取得 */
    function getCookie(name: string) {
    if (typeof document === "undefined") return null;
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : null;
    }

    /* ❌ Cookieを勝手に作らない */
    export function getUserId(): string {
    const id = getCookie(USER_COOKIE);
    if (!id) {
        // ログインしていない状態
        throw new Error("NOT_LOGGED_IN");
    }
    return id;
    }

    /* 進捗ロード */
    export async function loadProgress(): Promise<ProgressData | null> {
    const userId = getUserId();
    const res = await fetch(
        `${API_BASE}/load.php?userId=${encodeURIComponent(userId)}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("LOAD_FAILED");
    }

    const json = await res.json();
    return json.data ?? null;
    }

    /* 進捗セーブ */
    export async function saveProgress(data: ProgressData): Promise<void> {
    const userId = getUserId();
    const res = await fetch(`${API_BASE}/save.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...data }),
    });

    if (!res.ok) {
        throw new Error("SAVE_FAILED");
    }
    }

    /* 進捗リセット（はじめから用） */
    export async function resetProgress(): Promise<void> {
    const userId = getUserId();
    const res = await fetch(`${API_BASE}/reset.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });

    if (!res.ok) {
        throw new Error("RESET_FAILED");
    }
}

export async function resetGameProgress(): Promise<void> {
    const userId = getUserId();
    const res = await fetch(`${API_BASE}/reset_game.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });

    if (!res.ok) {
        throw new Error("RESET_GAME_FAILED");
    }
}
