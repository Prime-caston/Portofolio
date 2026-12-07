import localFont from "next/font/local";
import "./globals.css";

const valorant = localFont({
  src: "./fonts/valorant.ttf",
  variable: "--font-valorant",
  weight: "400",
  display: "swap",
});

const modernWarfare = localFont({
  src: "./fonts/modern-warfare.otf",
  variable: "--font-modern-warfare",
  weight: "400",
  display: "swap",
});

const laghino = localFont({
  src: "./fonts/laghino.otf",
  variable: "--font-laghino",
  weight: "400",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kobe Bryant | The Black Mamba",
  description:
    "A tribute to Kobe Bryant, his career, and the Mamba Mentality.",
  openGraph: {
    type: "website",
    title: "Kobe Bryant | The Black Mamba",
    description:
      "A tribute to Kobe Bryant, his career, and the Mamba Mentality.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kobe Bryant | The Black Mamba",
    description:
      "A tribute to Kobe Bryant, his career, and the Mamba Mentality.",
    images: [
      {
        url: "/opengraph-image.png",
        alt: "Kobe Bryant in a Lakers-themed tribute graphic",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${valorant.variable} ${modernWarfare.variable} ${laghino.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
