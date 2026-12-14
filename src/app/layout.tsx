import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

/* 2A · Modern samurai: Newsreader display + Inter body/UI */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteDescription =
  "I design and build bilingual websites for service businesses — from brief to launch, with clear next steps for your clients.";

export const metadata: Metadata = {
  metadataBase: new URL("https://daniel-acuna.vercel.app"),
  title: "Daniel Acuña Torres — Websites for service businesses",
  description: siteDescription,
  applicationName: "Daniel Acuña Torres",
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "https://daniel-acuna.vercel.app",
    siteName: "Daniel Acuña Torres",
    title: "Daniel Acuña Torres — Websites for service businesses",
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Daniel Acuña Torres — Websites for service businesses",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Acuña Torres — Websites for service businesses",
    description: siteDescription,
    images: ["/twitter-image"],
  },
};

const themeBoot = `(function(){try{var h=localStorage.getItem("da-hour");if(h==="dawn"||h==="daylight"||h==="dusk"||h==="midnight"){document.documentElement.setAttribute("data-hour",h);}else{document.documentElement.setAttribute("data-hour","midnight");}}catch(e){document.documentElement.setAttribute("data-hour","midnight");}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-hour="midnight"
      className={`${newsreader.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
