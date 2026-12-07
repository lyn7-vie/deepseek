import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ContextProvider } from "@/context/Context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeepSeek",
  description: "Full Stack Project",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <ContextProvider>
        <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
          <body className="min-h-full flex flex-col">{children}</body>
        </html>
      </ContextProvider>
    </ClerkProvider>
  );
}
