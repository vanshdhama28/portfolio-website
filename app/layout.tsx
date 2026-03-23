import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vansh Dhama | Portfolio",
  description: "Scrollytelling portfolio of Vansh Dhama, an aspiring full stack developer and AI innovator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.className} antialiased selection:bg-white/30 selection:text-white`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
