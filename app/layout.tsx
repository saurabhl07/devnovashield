import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://dev.novashield.in";
const socialImage = "/opengraph-image";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "dev.nova",
  authors: [{ name: "NovaShield Cybertech LLP", url: "https://www.novashield.in/" }],
  creator: "dev.nova",
  publisher: "NovaShield Cybertech LLP",
  category: "Software development",
  title: {
    default: "dev.nova — Product & idea development",
    template: "%s | dev.nova",
  },
  description:
    "A NovaShield child studio for custom AI automation, development products, MVPs, and idea building — from discovery to shipped software.",
  keywords: [
    "MVP development",
    "AI automation development",
    "custom AI agents",
    "product development",
    "software development Pune",
    "startup engineering",
    "dev.nova",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "dev.nova",
    locale: "en_IN",
    title: "dev.nova — Product & idea development",
    description: "Custom AI automation, product discovery, architecture, and production-ready software.",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "dev.nova — custom AI automation, MVP engineering, web and mobile development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "dev.nova — Product & idea development",
    description: "Custom AI automation, product discovery, architecture, and production-ready software.",
    images: [socialImage],
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "dev.nova",
      alternateName: "NovaShield Development Studio",
      url: `${siteUrl}/`,
      image: `${siteUrl}${socialImage}`,
      description:
        "A NovaShield product studio building custom AI automation, MVPs, websites, mobile applications, APIs, and production software.",
      email: "contact@novashield.in",
      telephone: "+91-8308628739",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      parentOrganization: {
        "@type": "Organization",
        name: "NovaShield Cybertech LLP",
        url: "https://www.novashield.in/",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "dev.nova",
      description: "Custom AI automation and product development by NovaShield.",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="dark" suppressHydrationWarning>
      <head>
        <link rel="describedby" href="/llms.txt" type="text/markdown" />
      </head>
      <body className="min-h-screen bg-[#0a0e27] font-sans antialiased text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
