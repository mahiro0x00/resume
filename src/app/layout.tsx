import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahiro Yoshie | Software Engineer",
  description: "まほろば創研株式会社 取締役CTO。設備の予知保全に向けて、ドメイン知識を持つ企業との共創案件や自社プロダクトを開発しています。",
  openGraph: {
    title: "Mahiro Yoshie | Software Engineer",
    description: "まほろば創研株式会社 取締役CTO。設備の予知保全に向けて、ドメイン知識を持つ企業との共創案件や自社プロダクトを開発しています。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
