import type { Viewport } from "next";
import "./globals.css";
import { JsonLd } from "@/components/site/JsonLd";
import { buildRootMetadata, buildSiteJsonLd } from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <JsonLd data={buildSiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
