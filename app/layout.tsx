import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OnEntry — Access Infrastructure for Delivery",
  description:
    "OnEntry is the access infrastructure layer for delivery drivers. QR code entry, instant intercom auto-answer, and rotating secure passes — all in one.",
  openGraph: {
    title: "OnEntry",
    description: "Access infrastructure for the last mile.",
    url: "https://onentry.io",
    siteName: "OnEntry",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
