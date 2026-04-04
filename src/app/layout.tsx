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
  title: "Potato OS — Your own local AI box",
  description:
    "Flash a Raspberry Pi, boot it, chat with local LLMs. OpenAI-compatible API, web portal, and SSH access included.",
  openGraph: {
    title: "Potato OS — Your own local AI box",
    description:
      "Flash a Raspberry Pi, boot it, chat with local LLMs. OpenAI-compatible API included.",
    type: "website",
    url: "https://potato-os.com",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
