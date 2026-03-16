// app/lib/auth.ts
const USER_COOKIE = "takoyaki_uid";

export function getUserIdFromCookie() {
    const m = document.cookie.match(new RegExp(`(?:^|; )${USER_COOKIE}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : null;
}

export function setUserIdCookie(userId: string) {
    const maxAge = 3650 * 24 * 60 * 60;
    document.cookie = `${USER_COOKIE}=${encodeURIComponent(userId)}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
}

export function clearUserIdCookie() {
    document.cookie = `${USER_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
}
