import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full Stack QnA System",
  description: "A community Q&A app built with Next.js and Appwrite",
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
