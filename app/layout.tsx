import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dev.novashield.in"),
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
    title: "dev.nova — Product & idea development",
    description: "Custom AI automation, product discovery, architecture, and production-ready software.",
  },
  twitter: {
    card: "summary",
    title: "dev.nova — Product & idea development",
    description: "Custom AI automation, product discovery, architecture, and production-ready software.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#0a0e27] font-sans antialiased text-white">
        {children}
      </body>
    </html>
  );
}
