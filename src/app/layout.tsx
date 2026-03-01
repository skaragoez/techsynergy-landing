import type { Metadata } from "next";
import { Epilogue, DM_Sans, Inter, Roboto_Flex } from "next/font/google";
import "./globals.css";

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400"],
});

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: "TechSynergy — Nearshore Tech Services",
  description:
    "Innovate, Create, Elevate. Nearshore tech services with multidisciplinary teams for custom software development, QA, AI, UX/UI, mobile, and infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${epilogue.variable} ${dmSans.variable} ${inter.variable} ${robotoFlex.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
