import type { Metadata } from "next";
import { Geist, Geist_Mono, Cairo, Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Arabic fonts
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Peter Designs - Creative Graphic Designer",
  description: "Professional graphic design services including branding, logo design, print materials, and social media graphics. Peter Designs specializes in Egyptian and Arab markets with fast turnaround and creative solutions.",
  keywords: ["Peter Designs", "Graphic Designer", "Branding", "Logo Design", "Print Design", "Social Media Graphics", "Creative Design", "Egypt", "Arab Market"],
  authors: [{ name: "Peter Designs" }],
  openGraph: {
    title: "Peter Designs - Creative Graphic Designer",
    description: "Professional graphic design services with bilingual support (English/Arabic) for Egyptian and Arab markets",
    url: "https://peterdesigns.com",
    siteName: "Peter Designs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peter Designs - Creative Graphic Designer",
    description: "Professional graphic design services with bilingual support for Egyptian and Arab markets",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} ${tajawal.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
