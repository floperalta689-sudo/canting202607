import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Willow & Ember | Modern American Restaurant",
  description:
    "Willow & Ember is a polished modern American restaurant in Portland, Oregon, serving hearth-driven seasonal cooking, craft cocktails, and private dining."
};

export const viewport: Viewport = {
  themeColor: "#15120d"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
