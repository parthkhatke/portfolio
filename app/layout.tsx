import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parth Khatke — Full Stack Developer",
  description:
    "Full Stack Developer. Driven by curiosity, built for scale. Engineering scalable backends and crafting award-winning UIs.",
  openGraph: {
    title: "Parth Khatke — Full Stack Developer",
    description:
      "Full Stack Developer. Driven by curiosity, built for scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#0A0A0A] text-white/90 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
