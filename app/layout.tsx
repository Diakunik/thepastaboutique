import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thepastaboutique.com"),
  title: {
    default: "The Pasta Boutique: Independent Buying Guides for Pasta, Cutlery and Home Ovens",
    template: "%s | The Pasta Boutique",
  },
  description:
    "Independent buying guides and head-to-head comparisons for pasta machines, kitchen knives, pizza ovens and boards, built on official manufacturer specifications.",
  icons: {
    icon: [{ url: "/favicon_black_512.png", type: "image/png" }],
    apple: [{ url: "/favicon_black_512.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=IBM+Plex+Mono:wght@400;500;700&family=Nothing+You+Could+Do&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
