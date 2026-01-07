import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ToasterProvider from "@/lib/provider/ToasterProvider";

export const metadata: Metadata = {
  title: "PastelPixels",
  description: "PastelPixels Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background">
        <ClerkProvider>
            <ToasterProvider />
            <Navbar />
            {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
