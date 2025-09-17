import type { Metadata } from "next";
import { Alata } from "next/font/google";
import "./globals.css";

const alata = Alata({
  variable: "--font-alata",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "İktisadi Fikirler Derneği",
  description: "Created by İktisadi Fikirler Derneği",
  icons: {
    icon: [
      {
        url: "/logo/IFD LOGO.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/logo/IFD LOGO.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/logo/IFD LOGO.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${alata.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
