import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Hi, I'm Eve — Evelynda Nurita Arvizetty | UI/UX & Creative Designer",
  description:
    "Portfolio of Evelynda Nurita Arvizetty (Eve) — UI/UX Designer & Creative Designer crafting intuitive interfaces, digital experiences, and design systems.",
  keywords: [
    "Eve",
    "Evelynda Nurita Arvizetty",
    "UI/UX Designer",
    "Creative Designer",
    "Evelyn",
    "Futuristic Portfolio",
    "VisionOS Glassmorphism",
  ],
  openGraph: {
    title: "Hi, I'm Eve — Evelynda Nurita Arvizetty | UI/UX & Creative Designer",
    description: "Creating intuitive interfaces and digital experiences blending clarity, functionality, and innovation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
