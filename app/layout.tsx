import type { Metadata } from "next";
import "@fontsource/tajawal/arabic-500.css";
import "@fontsource/tajawal/arabic-800.css";
import "@fontsource/tajawal/latin-500.css";
import "@fontsource/tajawal/latin-800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "شاهد مع الفهد",
  description: "مسلسلات وبرامج رمضان: طاش ما طاش ونادينا وغيرها",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
