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
  title: {
    default: "The Proxima Studio — Independent Creative & Technology Studio",
    template: "%s | The Proxima Studio",
  },
  description:
    "The Proxima Studio is an independent creative and technology studio building thoughtful digital experiences, distinctive identities and meaningful products.",
  applicationName: "The Proxima Studio",
  keywords: [
    "The Proxima Studio",
    "Creative Studio",
    "Brand Identity",
    "Web Design",
    "Web Development",
    "Digital Experiences",
  ],
  metadataBase: new URL("https://theproximastudio.com"),
  openGraph: {
    title: "The Proxima Studio",
    description:
      "Independent creative and technology studio. Ideas into meaningful experiences.",
    siteName: "The Proxima Studio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
