import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import Header from "@/components/Header";
import VantaBackground from "@/components/VantaBackground";

// Self-hosted (not next/font/google): Vercel's build environment was
// failing to fetch Open Sans from Google Fonts ("Cannot read properties
// of null" in next/font's google loader), even though the same build
// succeeded elsewhere. Shipping the font file removes that network
// dependency at build time entirely.
const openSans = localFont({
   src: "../fonts/OpenSans-Variable.woff2",
   weight: "400 800",
   variable: "--font-open",
});

export const metadata: Metadata = {
   title: {
      default: "Begzod Jumaniyozov — Backend Developer",
      template: "%s | Begzod Jumaniyozov",
   },
   description:
      "Portfolio of Begzod Jumaniyozov, Middle Backend Developer specializing in APIs, databases, and cloud infrastructure. Explore projects, resume, and contact information.",
   keywords: [
      "Backend Developer",
      "Full-stack",
      "APIs",
      "Databases",
      "PostgreSQL",
      "Next.js",
      "Django",
      "Portfolio",
      "Begzod Jumaniyozov",
   ],
   authors: [{ name: "Begzod Jumaniyozov", url: "https://yourdomain.com" }],
   openGraph: {
      type: "website",
      url: "https://yourdomain.com",
      title: "Begzod Jumaniyozov — Backend Developer",
      description:
         "Middle Backend Developer specializing in APIs, databases, scalable systems, and cloud solutions.",
      siteName: "Begzod Jumaniyozov Portfolio",
      images: [
         {
            url: "https://yourdomain.com/og-image.png",
            width: 1200,
            height: 630,
            alt: "Begzod Jumaniyozov Portfolio Preview",
         },
      ],
   },
   twitter: {
      card: "summary_large_image",
      title: "Begzod Jumaniyozov — Backend Developer",
      description:
         "Portfolio of Begzod Jumaniyozov, Middle Backend Developer specializing in APIs and cloud systems.",
      images: ["https://yourdomain.com/og-image.png"],
      creator: "@yourhandle",
   },
   metadataBase: new URL("https://yourdomain.com"),
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <body className={`${openSans.variable} antialiased`}>
            <VantaBackground />
            <main className={"overflow-auto relative h-screen w-full inset-0 backdrop-blur-[1px] bg-black/90"}>
               <Header />
               {children}
            </main>
         </body>
      </html>
   );
}
