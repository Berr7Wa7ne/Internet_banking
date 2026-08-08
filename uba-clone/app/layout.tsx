import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

// Matches the extracted font-family stack: Lato-Regular/Medium/Bold, roboto, OpenSans, Arial fallback
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Internet Banking",
  description: "Internet Banking Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#e5e5e5]">{children}</body>
    </html>
  );
}