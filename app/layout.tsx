import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { defaultMetadata, generateOrganizationSchema, JsonLd } from "@/lib/seo";
import { AnalyticsScript } from "@/lib/analytics";
import { PageLayout } from "@/components/layout";

/**
 * Metadata configuration
 */
export const metadata: Metadata = defaultMetadata;

/**
 * Viewport configuration
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Root Layout
 *
 * Provides global styles and page structure.
 * Fonts are defined in tokens.css with system font fallbacks.
 * For production, consider adding Google Fonts via next/font/google:
 *
 * import { Inter, JetBrains_Mono } from "next/font/google";
 * const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
 * const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* JSON-LD for Organization */}
        <JsonLd data={generateOrganizationSchema()} />
      </head>
      <body className="font-sans antialiased">
        <PageLayout>{children}</PageLayout>

        {/* Analytics - replace with your Cloudflare token */}
        <AnalyticsScript token={process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN} />
      </body>
    </html>
  );
}
