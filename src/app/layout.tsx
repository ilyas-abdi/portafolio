
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ilyas Abdi Ahmed | Full Stack Developer",
  description:
    "Portfolio of Ilyas Abdi Ahmed, Full Stack Developer building modern web applications and digital experiences.",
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
