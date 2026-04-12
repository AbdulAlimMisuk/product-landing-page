import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ApiProvider } from "@/provider/ApiContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deen Push Chopper - GenZ BD Shop",
  description: "আপনার রান্নাঘরের কাজকে সহজ ও দ্রুত করুন প্রিমিয়াম 'Deen Push Chopper' দিয়ে",
  icons: {
    icon: "/genz.ico",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><ApiProvider>{children}</ApiProvider></body>
    </html>
  );
}
