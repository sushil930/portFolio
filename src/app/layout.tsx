import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devon Kerrigan — AI Full-Stack Systems Gazette",
  description:
    "Editorial black-ink broadsheet portfolio for AI Full-Stack Developer Devon Kerrigan: architecture stack, core skills, selected systems projects, education, and direct inquiry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen text-[#0D0D0D] antialiased">
        {children}
      </body>
    </html>
  );
}
