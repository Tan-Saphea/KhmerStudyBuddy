import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Study Buddy — ដៃគូសិក្សា AI",
  description: "រៀនឆ្លាតជាមួយ AI ជាភាសាខ្មែរ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="km">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&family=Kantumruy+Pro:wght@400;500;700&family=Noto+Sans+Khmer:wght@400;500;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
