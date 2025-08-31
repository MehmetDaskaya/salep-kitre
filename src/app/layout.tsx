import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Sabri Güzel Salep ve Kitre Ticarethanesi",
    template: "%s | Sabri Güzel Salep ve Kitre",
  },
  description:
    "Türkiye'nin en kaliteli salep ve kitre ürünleri için güvenilir adresiniz. Geleneksel yöntemlerle üretilen doğal ürünlerimizle hizmetinizdeyiz.",
  keywords: [
    "salep",
    "kitre",
    "türk mutfağı",
    "doğal ürünler",
    "geleneksel yöntemler",
    "ebru sanatı",
    "dondurma",
  ],
  authors: [{ name: "Sabri Güzel" }],
  creator: "Sabri Güzel Salep ve Kitre Ticarethanesi",
  publisher: "Sabri Güzel Salep ve Kitre Ticarethanesi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://sabriguzel.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sabri Güzel Salep ve Kitre Ticarethanesi",
    description:
      "Türkiye'nin en kaliteli salep ve kitre ürünleri için güvenilir adresiniz.",
    url: "https://sabriguzel.com",
    siteName: "Sabri Güzel Salep ve Kitre",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabri Güzel Salep ve Kitre Ticarethanesi",
    description:
      "Türkiye'nin en kaliteli salep ve kitre ürünleri için güvenilir adresiniz.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <meta name="theme-color" content="#d97706" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
