import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tapan Talukdar — AI Engineer & Wizard-Agent Builder",
  description:
    "Portfolio of Tapan Talukdar — Final Year CSE student at GCU, T&P Secretary, building LLMs, AI Agents, LangChain systems, and Flutter apps from Northeast India.",
  keywords: [
    "Tapan Talukdar",
    "AI Engineer",
    "LangChain",
    "LLM",
    "AI Agents",
    "Flutter Developer",
    "Northeast India",
    "Portfolio",
  ],
  openGraph: {
    title: "Tapan Talukdar — Wizard-Agent Portfolio",
    description: "AI Engineer building intelligent systems from Northeast India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-void text-white overflow-x-hidden">{children}</body>
    </html>
  );
}
