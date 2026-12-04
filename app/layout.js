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

export const metadata = {
  title: "Kobe Bryant | The Black Mamba",
  description:
    "A tribute to Kobe Bryant, his career, and the Mamba Mentality.",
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
