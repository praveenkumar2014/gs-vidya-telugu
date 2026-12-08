import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { GsHeader } from "@/components/GsHeader";
import { GsFooter } from "@/components/GsFooter";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu",
});

export const metadata: Metadata = {
  title: "GS Vidya — Open-Source Telugu Community & Video Learning",
  description:
    "Original open-source Telugu learning community, classroom, interactive WebVTT caption studio, and live sessions under GS branding.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="te"
      className={`${plusJakarta.variable} ${notoTelugu.variable}`}
    >
      <body className="font-sans antialiased selection:bg-amber-400/30 selection:text-amber-100">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[340px] w-[420px] rounded-full bg-cyan-500/10 blur-3xl" />
        </div>
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <GsHeader />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </main>
            <GsFooter />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
