import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayushi Mishra And Associates - Premier Law Firm",
  description: "Leading law firm providing exceptional legal services with integrity, expertise, and personalized attention. Contact us for consultation on corporate law, litigation, and legal advisory services.",
  keywords: "law firm, legal services, attorney, lawyer, corporate law, litigation, legal consultation",
  authors: [{ name: "Ayushi Mishra And Associates" }],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' }
    ],
    apple: [
      { url: '/apple-icon.svg', type: 'image/svg+xml', sizes: '180x180' }
    ],
    shortcut: '/favicon.ico'
  },
  openGraph: {
    title: "Ayushi Mishra And Associates - Premier Law Firm",
    description: "Leading law firm providing exceptional legal services with integrity, expertise, and personalized attention.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
