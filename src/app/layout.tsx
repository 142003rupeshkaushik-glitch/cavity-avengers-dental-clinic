import type { Metadata, Viewport } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { business } from "@/config/business";
import { siteUrl } from "@/config/site";
import { featuredTreatments, treatmentsByCategory } from "@/config/treatments";
import { clinicSchema, websiteSchema } from "@/lib/seo/schema";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} | Dentist in Mohan Garden, Uttam Nagar`,
    template: `%s | ${business.name}`,
  },
  description:
    "Cavity Avengers Dental Clinic is a dental clinic at Pipal Chowk, Mohan Garden, Uttam Nagar, West Delhi. Call +91 90150 90371 or send an appointment enquiry online.",
  applicationName: business.name,
  formatDetection: { telephone: false },
  // Placeholder for Google Search Console: set GOOGLE_SITE_VERIFICATION in the environment.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#F0EFE0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = treatmentsByCategory().map((g) => ({ id: g.id, name: g.name, items: g.items.map(({ name, slug }) => ({ name, slug })) }));
  const footerTreatments = featuredTreatments().map(({ name, slug }) => ({ name, slug }));
  return (
    <html lang="en-IN" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <MotionProvider>
          <Header groups={nav} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer treatments={footerTreatments} />
          <WhatsAppButton />
        </MotionProvider>
        <JsonLd data={[clinicSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
