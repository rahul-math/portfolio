import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul S Math | AI Engineer & Full-Stack AI Developer",
  description: "Explore the portfolio of Rahul S Math, a Computer Science Engineering student specializing in Large Language Models (LLMs), Computer Vision, AI workflow automation (n8n, Zapier), and modern Full-Stack development.",
  keywords: [
    "Rahul S Math",
    "AI Engineer",
    "Full-Stack AI Developer",
    "AI Automation",
    "Machine Learning",
    "Computer Vision",
    "YOLO",
    "RAG",
    "n8n",
    "Next.js Portfolio"
  ],
  authors: [{ name: "Rahul S Math" }],
  openGraph: {
    title: "Rahul S Math | AI Engineer & Full-Stack AI Developer",
    description: "Explore the AI-powered applications, machine learning systems, and full-stack solutions built by Rahul S Math.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul S Math | AI Engineer & Full-Stack AI Developer",
    description: "Explore the AI-powered applications, machine learning systems, and full-stack solutions built by Rahul S Math.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-bg-dark text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
