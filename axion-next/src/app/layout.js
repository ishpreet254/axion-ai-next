import Loader from "@/components/global/Loader";
import { AiConsoleProvider } from "@/components/global/AiConsole";
import "./globals.css";

export const metadata = {
  title: "AXION AI | Career Intelligence",
  description:
    "AXION AI - Intelligent Career Guidance Platform powered by Artificial Intelligence",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Cinzel (display) + Inter (body) — Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        {/* If JavaScript is unavailable, never leave the loader covering the page */}
        <noscript>
          <style>{`.loader{display:none !important;}`}</style>
        </noscript>
        <Loader />
        <AiConsoleProvider>{children}</AiConsoleProvider>
      </body>
    </html>
  );
}
