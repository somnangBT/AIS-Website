import type { Metadata } from "next";
import { Kantumruy_Pro } from "next/font/google";
import "./globals.css";

// Khmer first: the site is all Khmer, and system Khmer fonts differ a
// lot between phones — bundling Kantumruy Pro makes it render the same
// on every screen.
const kantumruy = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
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
    <html lang="km" className={`${kantumruy.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
