import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Same font files the original portfolio embeds (variable, latin subset).
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const hankenGrotesk = localFont({
  src: "./fonts/HankenGrotesk-latin.woff2",
  variable: "--font-hanken-grotesk",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-latin.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yumna Khan | Software Engineer",
  description:
    "Yumna Khan is a full-stack software engineer building production systems end to end, from React and Next.js to FastAPI, async pipelines and Azure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
