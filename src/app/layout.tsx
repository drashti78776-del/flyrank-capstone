import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/layout/Sidebar";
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
  title: "FlyAgent Space - AI Agent Hub",
  description: "FlyRank AI Internship Capstone Dashboard - Scaffolding Project FE-05",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-space-950 flex flex-col md:flex-row text-zinc-100 font-sans">
        <Sidebar />
        <main className="flex-1 w-full min-h-[calc(100vh-60px)] md:min-h-screen flex flex-col p-4 sm:p-6 md:p-8 overflow-x-hidden max-w-6xl">
          {children}
        </main>
      </body>
    </html>
  );
}
