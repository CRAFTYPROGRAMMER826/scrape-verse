import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/shared/Sidebar";

// Note the variable names here (--font-inter, --font-jetbrains-mono) are
// deliberately NOT "--font-sans"/"--font-mono" — those are the names
// Tailwind's @theme block consumes as ITS tokens. Naming this the same
// would make globals.css's `--font-sans: var(--font-sans)` self-referential
// and silently resolve to nothing.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Inference Radar",
  description: "AI provider pricing and change intelligence",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} flex min-h-screen bg-gray-50 font-sans text-gray-900 antialiased`}
      >
        <Sidebar />
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}