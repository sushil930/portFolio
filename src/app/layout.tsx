import type { Metadata } from "next";
import { JetBrains_Mono, Public_Sans, Rye, Zilla_Slab } from "next/font/google";
import "./globals.css";

const rye = Rye({
  variable: "--font-rye",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const zillaSlab = Zilla_Slab({
  variable: "--font-zilla-slab",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sushil Patel — AI Full-Stack Developer",
  description:
    "Portfolio of AI Full-Stack Developer Sushil Patel (@sushil930): shipped computer vision, LLM web platforms, native Rust desktop tools, and security engineering projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rye.variable} ${zillaSlab.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FBF2DE] text-[#241418] antialiased">
        {children}
      </body>
    </html>
  );
}
