import type { Metadata } from "next";
import { Noto_Sans_Khmer, Playfair_Display } from "next/font/google";
import "./globals.css";

// Khmer first: the site is all Khmer, and system Khmer fonts differ a
// lot between phones — bundling Noto Sans Khmer makes it render the
// same on every screen. Playfair Display is loaded only for Latin
// display text (the school's English name), for a PUC-style touch.
const notoSansKhmer = Noto_Sans_Khmer({
  variable: "--font-noto-khmer",
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "សាលាអន្តរជាតិ អតិជាតបុត្ត (AIS) — Atijataputta International School",
  description:
    "សាលាអន្តរជាតិ អតិជាតបុត្ត (AIS) នៅខេត្តព្រៃវែង៖ កម្មវិធីភាសាអង់គ្លេសទូទៅ ៩ កម្រិត និងកុំព្យូទ័ររដ្ឋបាល ៥ វគ្គ។ ទូរស័ព្ទ 085 36 12 00។",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km" className={`${notoSansKhmer.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
