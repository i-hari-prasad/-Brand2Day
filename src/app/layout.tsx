import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/layout/Preloader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { VoiceAssistant } from "@/components/ui/VoiceAssistant";

const montserrat = Montserrat({
  variable: "--font-sans-custom",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading-custom",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brand2Day | Bold Agency",
  description: "We Build Brands That Move.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-[var(--color-electric-blue)] selection:text-white">
        <CustomCursor />
        <Preloader />
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </SmoothScroll>
        <VoiceAssistant />
      </body>
    </html>
  );
}
