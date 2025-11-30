import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/themeprovider";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SEED",
  description: "web3 Wallet",
  icons: [
    {
      rel: "icon",
      type: "image/png",
      url: "/app/seed-light.png",
      media: "(prefers-color-scheme:light)",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/app/seed-dark.png",
      media: "(prefers-color-scheme:dark)",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <ThemeProvider>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
