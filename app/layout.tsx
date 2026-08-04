import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const sansThai = Noto_Sans_Thai({
  variable: "--font-sans-thai",
  subsets: ["thai", "latin"],
  display: "swap",
});

const serifThai = Noto_Serif_Thai({
  variable: "--font-serif-thai",
  subsets: ["thai", "latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const siteUrl = new URL(`${protocol}://${host}`);
  const title = "Bee Green Organic | ด้วยความรัก จากธรรมชาติ";
  const description =
    "ผลิตภัณฑ์จากส่วนผสมที่เลือกอย่างใส่ใจ เป็นธรรมชาติ และเข้าถึงได้สำหรับทุกคน";

  return {
    metadataBase: siteUrl,
    title,
    description,
    icons: {
      icon: "/bee-green-logo.jpg",
      shortcut: "/bee-green-logo.jpg",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "th_TH",
      images: [{ url: new URL("/og.png", siteUrl).toString(), width: 1734, height: 907 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og.png", siteUrl).toString()],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${sansThai.variable} ${serifThai.variable}`}>
        {children}
      </body>
    </html>
  );
}
