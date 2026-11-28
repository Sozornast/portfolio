import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Дмитрий Китавин — Нарративный дизайнер",
  description:
    "Портфолио нарративного дизайнера и гейм-дизайнера. 7+ лет опыта в игровом нарративе: worldbuilding, квест-дизайн, диалоги, лор. Lead Narrative Designer, ментор, автор курса по нарративному дизайну.",
  keywords: [
    "нарративный дизайнер",
    "гейм-дизайнер",
    "сценарист игр",
    "narrative designer",
    "game designer",
    "квест-дизайн",
    "worldbuilding",
    "Дмитрий Китавин",
  ],
  authors: [{ name: "Дмитрий Китавин" }],
  openGraph: {
    title: "Дмитрий Китавин — Нарративный дизайнер",
    description:
      "Портфолио нарративного и гейм-дизайнера. 7+ лет опыта в игровом нарративе.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
