import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUSH - Youth Streetwear Generator",
  description: "AI-powered streetwear design generator inspired by social trends",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-hush-black text-hush-light">
        {children}
      </body>
    </html>
  );
}
