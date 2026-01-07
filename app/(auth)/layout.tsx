import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PastelPixels - Auth",
  description: "PastelPixels website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <ClerkProvider>
        <div className={`${inter.className} h-screen flex justify-center items-center`}>{children}</div>
      </ClerkProvider>
  );
}