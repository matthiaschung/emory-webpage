import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;
  const description =
    "Matthias Chung is an Associate Professor of Mathematics at Emory University working in scientific machine learning, inverse problems, and numerical linear algebra.";

  return {
    title: "Matthias Chung | Mathematics at Emory University",
    description,
    icons: {
      icon: [{ url: "/favicon-tia.svg", type: "image/svg+xml" }],
      shortcut: "/favicon-tia.svg"
    },
    openGraph: {
      title: "Matthias Chung | Mathematics at Emory University",
      description,
      type: "website",
      images: [{ url: imageUrl, width: 1731, height: 909, alt: "Matthias Chung — Mathematics at Emory University" }]
    },
    twitter: {
      card: "summary_large_image",
      title: "Matthias Chung | Mathematics at Emory University",
      description,
      images: [imageUrl]
    }
  };
}

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
