import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/footer/footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { JsonLd } from "@/components/ui/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#160D27" },
    { media: "(prefers-color-scheme: light)", color: "#F7F5FA" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Vriddhi Media — Performance Marketing & Business Growth Systems",
    template: "%s | Vriddhi Media",
  },
  description: SITE.description,
  keywords: SITE.defaultKeywords,
  icons: {
    icon: "/brand/apple-touch-icon.png",
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Vriddhi Media — Performance Marketing & Business Growth Systems",
    description: SITE.description,
    images: [{ url: "/brand/apple-touch-icon.png", width: 512, height: 512, alt: "Vriddhi Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vriddhi Media — Performance Marketing & Business Growth Systems",
    description: SITE.description,
    images: ["/brand/apple-touch-icon.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = window.localStorage.getItem('vriddhi-media-theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <CookieNotice />
          <Footer />
          <FloatingContact />
        </ThemeProvider>
      </body>
    </html>
  );
}
