import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "AgroIntelX - AI-Powered Farming Assistant",
  description:
    "Multimodal AI framework for crop recommendation, disease diagnosis, and multilingual farming assistance",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${montserrat.variable} antialiased`}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
