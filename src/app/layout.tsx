import type { Metadata, Viewport } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://club.scriptus-gcet.workers.dev";

export const viewport: Viewport = {
  themeColor: "#161513",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scriptus — Student Public Relations Club | GCET • GEI",
    template: "%s | Scriptus PR Club — GCET",
  },
  description:
    "Portfolio and official website of Scriptus — the autonomous student-led Public Relations Club of Galgotias College of Engineering & Technology (GCET) and Galgotias Educational Institutions (GEI), Greater Noida. Showcasing campus communications, event coordination, student outreach, and club activities.",
  keywords: [
    "GCET",
    "GEI",
    "Galgotias College of Engineering and Technology",
    "Galgotias Educational Institutions",
    "Scriptus",
    "Scriptus PR Club",
    "Public Relations Club GCET",
    "GCET Greater Noida",
    "GCET Clubs and Societies",
    "Galgotias College PR Club",
    "AKTU PR Club",
    "Student Council GCET",
    "GCET Event Approvals",
    "GCET Coordinators",
    "Raghav Sharma GCET",
    "Rashika GCET",
    "Knowledge Park II Greater Noida",
    "Galgotias Campus Life",
    "College Public Relations",
  ],
  authors: [{ name: "Scriptus Public Relations Club", url: SITE_URL }],
  creator: "Scriptus GCET",
  publisher: "Galgotias College of Engineering and Technology (GCET)",
  applicationName: "Scriptus GCET PR Portal",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Scriptus — Public Relations Club | GCET • GEI",
    description:
      "Connecting People. Communicating Purpose. The official Public Relations Club of Galgotias College of Engineering & Technology (GCET) and Galgotias Educational Institutions (GEI).",
    url: SITE_URL,
    siteName: "Scriptus — GCET PR Club",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
        alt: "Scriptus PR Club GCET Emblem",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scriptus — Public Relations Club | GCET • GEI",
    description:
      "Connecting People. Communicating Purpose. Official Public Relations Club of Galgotias College of Engineering & Technology (GCET).",
    images: ["/logo.jpg"],
    creator: "@scriptus_pr",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Scriptus — Student Public Relations Club",
        alternateName: [
          "Scriptus GCET",
          "Scriptus GEI",
          "PR Club GCET",
          "Public Relations Club Galgotias",
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/logo.jpg`,
        email: "Scriptus.gcet@gmail.com",
        description:
          "Autonomous student-led Public Relations Club of Galgotias College of Engineering and Technology (GCET) & Galgotias Educational Institutions (GEI).",
        sameAs: [
          "https://instagram.com/scriptus_pr",
          "https://linkedin.com/company/scriptus-pr",
          "https://twitter.com/scriptus_pr",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#161513] text-[#efe9de] antialiased">
        {children}
      </body>
    </html>
  );
}
