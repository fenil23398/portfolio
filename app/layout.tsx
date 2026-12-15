import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Kalam } from "next/font/google";
import { profile, jobs, skills, venture } from "./content";
import "./globals.css";

const sans = Bricolage_Grotesque({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const hand = Kalam({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "Fenil Shah is a frontend-focused full-stack engineer with 6+ years building trading, DeFi and fintech products in React, Next.js, TypeScript and Node.js. Founding frontend engineer at KernelDAO, now building Kaliber.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: "Fenil Shah, frontend-focused full-stack engineer",
  description,
  keywords: [
    "Fenil Shah",
    "Frontend Engineer",
    "Full Stack Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Web3",
    "DeFi",
    "Solana",
    "EVM",
    "Kaliber",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Fenil Shah, frontend-focused full-stack engineer",
    description,
    type: "profile",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1220" },
  ],
};

// Runs before first paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  email: `mailto:${profile.email}`,
  jobTitle: "Frontend-focused Full Stack Engineer",
  description: profile.summary,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: venture.name, url: venture.href },
  alumniOf: [
    ...jobs.map((j) => ({ "@type": "Organization", name: j.company, url: j.href })),
  ],
  knowsAbout: skills.flatMap((s) => s.items.split(", ")),
  sameAs: profile.links.filter((l) => l.href.startsWith("https://")).map((l) => l.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
