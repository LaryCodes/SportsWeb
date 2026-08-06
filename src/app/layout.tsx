import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "C Ronaldo Sports | Premium Sports Gear in Karachi",
  description: "C Ronaldo Sports - Your premier destination for football shoes, jerseys, sports kits, and accessories in Karachi. Visit our branches in Lighthouse, DHA, and Gulshan-e-Iqbal.",
  keywords: "C Ronaldo Sports, football shoes Karachi, sports gear Pakistan, jerseys Karachi, sports kits, football equipment",
  openGraph: {
    title: "C Ronaldo Sports | Premium Sports Gear in Karachi",
    description: "Football shoes, jerseys, sports kits and accessories. 3 branches in Karachi. All Pakistan delivery.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#D62828" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
