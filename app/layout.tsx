import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "GTM Engineering @ Base Power — Ayub Yousaf",
  description:
    "A business brief on Base Power's GTM system: where it is today, what it needs to become, and how to get there.",
  openGraph: {
    title: "GTM Engineering @ Base Power",
    description: "The constraint isn't demand. It's velocity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
        style={{ background: "var(--bg-base)" }}
      >
        {children}
      </body>
    </html>
  );
}
