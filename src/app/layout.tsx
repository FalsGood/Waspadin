import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Waspadin: Cek Penipuan Lowongan Kerja & Bantuan Dana",
  description:
    "Platform perlindungan pelajar dan pencari kerja dari loker bodong dan beasiswa palsu. Cek dulu sebelum kirim data.",
  verification: {
    google: "yOORrZPeZIyCH5E2B0bzKrVQSk0baL3BXr9scA1O4us",
  },
  openGraph: {
    siteName: "Waspadin",
    title: "Waspadin: Cek Penipuan Lowongan Kerja & Bantuan Dana",
    description:
      "Platform perlindungan pelajar dan pencari kerja dari loker bodong dan beasiswa palsu. Artikel edukasi dari OJK, BSSN, Kemnaker, dan Kemkominfo.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#0F172A] antialiased selection:bg-[#FFE14D]/60 selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
