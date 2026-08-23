import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata = {
  title: "Real Estate Development | تطوير عقاري",
  description:
    "Premium residential developer in Saudi Arabia. We imagine, develop, build, and deliver refined homes with long-term value.",
  keywords: ["real estate", "residential", "Saudi Arabia", "luxury homes", "تطوير عقاري"],
  openGraph: {
    title: "Real Estate Development",
    description: "Premium residential developer in Saudi Arabia.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        {/* Google Fonts — loaded via link tag to avoid Turbopack @import issue */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@300;400;500;600&family=Alexandria:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
