import localFont from "next/font/local";

export const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-montserrat",
});

/** GE SS Two, used for all Arabic pages. */
export const arabicFont = localFont({
  src: [
    { path: "./fonts/ge-ss-two-light.otf", weight: "300", style: "normal" },
    { path: "./fonts/ge-ss-two-medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/ge-ss-two-bold.otf", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-arabic",
});
