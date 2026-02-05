import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mercedes-AMG F1 W11 | The Championship Machine",
  description: "A cinematic scrollytelling experience showcasing the W11.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clsx(orbitron.variable, rajdhani.variable)}>
      <body className="antialiased bg-mercedes-black text-white selection:bg-mercedes-teal selection:text-black font-[family-name:var(--font-rajdhani)]">
        {children}
      </body>
    </html>
  );
}
