"use client";

import { useSyncExternalStore } from "react";
import type { LocaleCode } from "@/app/components/layout/LanguageSwitcher";

const COOKIE_NAME = "locale";
const DEFAULT_LOCALE: LocaleCode = "en";
const LOCALES: readonly LocaleCode[] = ["en", "nl", "ru", "uk"] as const;

function readCookie(): LocaleCode {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`),
  );
  const value = match?.[1];
  return LOCALES.includes(value as LocaleCode)
    ? (value as LocaleCode)
    : DEFAULT_LOCALE;
}

// Простая подписка: слушаем кастомное событие, которое сами же шлём при смене.
function subscribe(callback: () => void) {
  window.addEventListener("locale-change", callback);
  return () => window.removeEventListener("locale-change", callback);
}

export function useLocale(): LocaleCode {
  return useSyncExternalStore(
    subscribe,
    readCookie, // клиент: актуальное значение из cookie
    () => DEFAULT_LOCALE, // сервер и первая гидрация: стабильное "en"
  );
}

export function setLocaleCookie(next: LocaleCode) {
  document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event("locale-change"));
}
