import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John's Lawn Service | San Antonio Lawn Care",
  description: "Dependable lawn mowing, edging, weed eating, and yard cleanup in San Antonio, Texas. Call John for a quote.",
  openGraph: { title: "John's Lawn Service", description: "A cleaner, better-kept yard in San Antonio, TX.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
