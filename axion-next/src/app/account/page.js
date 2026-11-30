import Link from "next/link";
import AccountPanel from "@/components/account/AccountPanel";
import "@/styles/assessment.css";
import "@/styles/account.css";

export const metadata = { title: "Account | AXION AI" };

export default function AccountPage() {
  return (
    <main className="axa">
      <header className="axa-top">
        <Link href="/" className="axa-back">
          ← AXION AI
        </Link>
        <Link href="/privacy" className="axa-version">
          Privacy notice
        </Link>
      </header>
      <AccountPanel />
    </main>
  );
}
