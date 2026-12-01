
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Cynbit | Technology That Moves Business Forward",
    template: "%s | Cynbit",
  },
  description:
    "Cynbit builds intelligent software, AI-powered systems and digital experiences that help businesses solve real problems and grow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
