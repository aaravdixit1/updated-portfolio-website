import type { Metadata } from "next";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aarav Dixit — Software Engineer & Full-Stack Systems",
  description:
    "Computer Science at Virginia Tech (Expected May 2028). Full-stack systems engineering, backend latency optimization, state machines, and pragmatic AI engineering. Open to Summer 2027 SWE Internships.",
  authors: [{ name: "Aarav Dixit", url: "https://github.com/aaravdixit1" }],
  keywords: [
    "Aarav Dixit",
    "Virginia Tech",
    "Software Engineer",
    "Full-Stack Systems",
    "Summer 2027 SWE Internship",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Python",
  ],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Aarav Dixit — Software Engineer & Full-Stack Systems",
    description:
      "B.S. Computer Science at Virginia Tech (May 2028). Open to Summer 2027 SWE Internships. Explore flagship engineering case studies, systems architecture, and code.",
    url: "https://aaravdixit.dev",
    siteName: "Aarav Dixit Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${instrumentSerif.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased flex flex-col selection:bg-border selection:text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
