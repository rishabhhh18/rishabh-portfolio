import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishabh Mathane | Full Stack Developer",
  description:
    "Rishabh Mathane is a Computer Science student and aspiring Full Stack Developer at IIST Indore. SIH 2025 Grand Finalist, passionate about building meaningful digital experiences.",
  keywords: [
    "Rishabh Mathane",
    "Full Stack Developer",
    "Web Developer",
    "Computer Science Student",
    "IIST Indore",
    "SIH 2025 Grand Finalist",
  ],
  authors: [{ name: "Rishabh Mathane" }],
  creator: "Rishabh Mathane",
  openGraph: {
    title: "Rishabh Mathane | Full Stack Developer",
    description:
      "Explore my projects, technical skills and journey as a Full Stack Developer.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
