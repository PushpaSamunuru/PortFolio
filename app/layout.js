import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { professionalTitle } from "./profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `Pushpa Samunuru | ${professionalTitle}`,
  description: "Portfolio of Pushpa Samunuru showcasing machine learning, generative AI, agentic AI, and workflow automation projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
