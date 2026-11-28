import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "מזל טוב סולומון — החיים, בגוף ראשון",
  description: "מזל טוב סולומון, מחברת ״משוגעת״. כתיבה, מפגשים אישיים ומכתב אישי לנשים שמחזיקות הכול.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-512.png", type: "image/png", sizes: "512x512" }],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
