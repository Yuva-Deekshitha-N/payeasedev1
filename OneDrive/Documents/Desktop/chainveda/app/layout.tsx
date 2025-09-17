import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// This sets up the Inter font, which is a standard and reliable choice.
const inter = Inter({ subsets: ["latin"] });

// This sets the title and description for your application in the browser tab.
export const metadata: Metadata = {
  title: "ChainVeda",
  description: "Transparent Ayurvedic Supply Chain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* This applies the Inter font to the entire application. */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}

