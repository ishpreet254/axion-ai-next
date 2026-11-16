import Loader from "@/components/global/Loader";
import { AiConsoleProvider } from "@/components/global/AiConsole";
import "@fontsource-variable/cinzel";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata = {
  title: "AXION AI | Career Intelligence",
  description:
    "AXION AI helps you explore your interests, compare career paths and plan practical next steps.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        {/* If JavaScript is unavailable, never leave the loader covering the page */}
        <noscript>
          <style>{`.loader{display:none !important;}`}</style>
        </noscript>
        <div className="cosmos" aria-hidden="true" />
        <Loader />
        <AiConsoleProvider>{children}</AiConsoleProvider>
      </body>
    </html>
  );
}
