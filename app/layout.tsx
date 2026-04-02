import type { Metadata } from "next";
import { Merriweather, Lato } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap", // ✅ prevents invisible text during font load
});

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap", // ✅ same
});

export const metadata: Metadata = {
  title: "JSB Design System",
  description: "A comprehensive design system for JSB Business Solutions Group — covering typography, color, spacing, and components.",
  keywords: ["design system", "JSB", "business", "UI components"],
  authors: [{ name: "JSB Business Solutions Group" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${merriweather.variable} ${lato.variable}`}
      suppressHydrationWarning // ✅ prevents hydration mismatch warnings
    >
      <body>
        {children}
      </body>
    </html>
  );
}