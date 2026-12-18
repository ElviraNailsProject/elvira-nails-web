import localFont from "next/font/local";

/**
 * Типографика публичного сайта. Соответствует брифу заказчика и дизайну.
 *
 * Те же TTF-файлы лежат в `public/admin/fonts/`, потому что CMS подключает
 * их напрямую через CSS `@font-face`. `next/font` копирует и оптимизирует
 * их в `_next/static/media/` только для публичного сайта.
 *
 * Требования заказчика:
 *   • Serif для заголовков  → Cormorant Garamond
 *   • Sans-serif для текста → Manrope
 *   • Не смешивать несколько serif / sans-serif одновременно
 */
export const cormorant = localFont({
  src: [
    {
      path: "../../public/admin/fonts/cormorant-garamond-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/admin/fonts/cormorant-garamond-500.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const manrope = localFont({
  src: [
    {
      path: "../../public/admin/fonts/manrope-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/admin/fonts/manrope-500.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});
