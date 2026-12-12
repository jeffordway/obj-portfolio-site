// --- Core Next.js Types & Fonts ---
import type { Metadata } from "next";
import { Barlow } from "next/font/google";

// --- Providers & Analytics ---
import { ThemeProvider } from "@/providers/ThemeProvider";
import { siteConfig } from "@/lib/site";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// --- Global Styles ---
import "@/styles/globals.css";

// --- Metadata & SEO ---
export const metadata: Metadata = {
  // Lets Next.js turn relative links (like "/about") into full URLs in meta tags
  metadataBase: new URL(siteConfig.url),
  title: {
    // Each page sets its own title, and " | Jeff Ordway" is added after it
    template: "%s | Jeff Ordway",
    default: "Jeff Ordway",
  },
  description:
    "Hey, I'm Jeff Ordway, a creator with a passion for purpose and a knack for turning faith into action. I build tools to help you live boldly, serve purposefully, and pursue excellence.",
  // Tells search engines the preferred address of each page. "./" means "this page".
  alternates: { canonical: "./" },
  // How links look when shared on LinkedIn, iMessage, Slack, X and so on.
  // The preview picture comes from opengraph-image.tsx in this folder.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
  },
  authors: [{ name: "Jeff Ordway" }],
  creator: "Jeff Ordway",
  publisher: "Jeff Ordway",
  keywords: [
    "design",
    "development",
    "portfolio",
    "web development",
    "app development",
  ],
};

// --- Viewport (Next.js 15+) ---
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// --- Font Configuration ---
const primaryFont = Barlow({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // only the weights the site uses; each extra weight is another download
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// --- Root Layout ---
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${primaryFont.className} ${primaryFont.variable} antialiased`} suppressHydrationWarning>
        {/* Theme & Context Providers */}
        <ThemeProvider>
          {children}
        </ThemeProvider>
        {/* Anonymous, cookie-free visit and speed statistics from Vercel.
            If you add any other tracking tool, update the Privacy Policy page too. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
