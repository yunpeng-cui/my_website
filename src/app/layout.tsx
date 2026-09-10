import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Absolute base, so og:image resolves for crawlers rather than pointing at localhost.
  metadataBase: new URL(profile.siteUrl),
  // Browser tab and search-result heading.
  title: profile.fullName,
  description: profile.description,
  openGraph: {
    title: profile.fullName,
    description: profile.description,
    url: "/",
    siteName: profile.fullName,
    type: "website",
    images: [
      {
        url: "/images/avatar.jpg",
        width: 800,
        height: 800,
        alt: `Illustrated avatar of ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: profile.fullName,
    description: profile.description,
    images: ["/images/avatar.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {/* Runs before paint so a dark-mode visitor never sees a white flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark'){document.documentElement.setAttribute('data-theme','dark')}}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
