import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { portfolioConfig } from "@/config/portfolio";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = `${portfolioConfig.personal.name} | ${portfolioConfig.personal.title}`;
const siteDescription = portfolioConfig.personal.summary;

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${portfolioConfig.personal.name}`,
  },
  description: siteDescription,
  keywords: [
    "Nataraj Lakkundi",
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "React.js Developer",
    "Microservices",
    "Software Engineer Bangalore",
    "Immediate Joiner",
    "Brillio Associate Engineer",
  ],
  authors: [{ name: portfolioConfig.personal.name }],
  creator: portfolioConfig.personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${portfolioConfig.personal.name} Portfolio`,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060913",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#060913] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-blue-100">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
