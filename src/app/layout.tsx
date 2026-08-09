import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '@/src/app/globals.css';
import Footer from '@/src/components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Linguagens de Programação",
  description: "Uma linha do tempo pela história das linguagens de programação",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} flex flex-col min-h-screen bg-surface-dark text-white`}>
        
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer />
        
      </body>
    </html>
  );
}
