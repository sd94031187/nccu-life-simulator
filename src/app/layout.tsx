import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "政大人的一生｜NCCU Life Simulator",
  description:
    "現代日系輕小說 × 精緻桌遊卡牌風格的國立政治大學校園人生文字模擬遊戲。熬過木柵暴雨、達賢搶位與八學期修羅場，走出屬於你的政大傳說！",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-nccu-paper font-sans text-nccu-ink antialiased selection:bg-nccu-burgundy/20 selection:text-nccu-burgundy-deep">
        {children}
      </body>
    </html>
  );
}
