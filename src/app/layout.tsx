import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Prudhvi S Chundru | Generative AI & ML Engineer",
  description:
    "Portfolio of Prudhvi S Chundru — 6+ years building LLM, RAG, and agentic AI systems for enterprise. Dallas, TX.",
  keywords: ["AI Engineer", "ML Engineer", "LLM", "RAG", "LangChain", "Generative AI", "Portfolio"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
