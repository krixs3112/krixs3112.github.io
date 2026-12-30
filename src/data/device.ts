import type { OS } from ".";

const ua = navigator.userAgent;
// iPadOS identifies itself as a Mac, so touch support tells them apart.
const isIPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);

/** A real phone or tablet. Its OS is fixed, so there is nothing to switch. */
export const isMobileDevice = isIPad || /Android|iPhone|iPod/.test(ua);
export const isPhone = /iPhone|iPod|Android.*Mobile/.test(ua);
export const deviceOS: OS = /Android/.test(ua) ? "android" : "ios";
