import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONYES AI — One AI. Endless Possibilities.",
  description: "Meet ONYES, your AI workspace for ideas, learning, writing and creating."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}