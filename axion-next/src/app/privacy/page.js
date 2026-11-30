import Link from "next/link";
import "@/styles/assessment.css";
import "@/styles/account.css";

export const metadata = { title: "Privacy | AXION AI" };

export default function PrivacyPage() {
  return (
    <main className="axa">
      <header className="axa-top">
        <Link href="/" className="axa-back">
          ← AXION AI
        </Link>
        <span className="axa-version">Privacy notice · draft</span>
      </header>

      <section className="axa-card axa-prose">
        <p className="axa-eyebrow">✦ PLAIN-LANGUAGE SUMMARY</p>
        <h1>PRIVACY</h1>
        <p className="axa-notice">
          This is a draft written for a project in development. It must be reviewed by a lawyer who knows Indian
          privacy law (including the Digital Personal Data Protection Act, 2023) before real users&rsquo; data is
          collected at scale. It is not legal advice and does not claim compliance.
        </p>

        <h2>What AXION collects</h2>
        <ul>
          <li>
            <b>Assessment answers:</b> kept in your browser while you use the page. They are not saved or sent to us.
          </li>
          <li>
            <b>Learning plans:</b> saved on your device. If you create an optional account, your plan progress and
            notes are also stored so you can use them on other devices.
          </li>
          <li>
            <b>Account:</b> only your email address (to sign you in with a one-time code). We do not ask for your
            name, age, phone number or address. Accounts are for people 18 and over.
          </li>
          <li>
            <b>AI mentor:</b> the question you type is sent to an AI service to produce an answer. Please don&rsquo;t
            include personal details. AXION does not store your questions or answers or write them to logs.
          </li>
        </ul>

        <h2>What AXION does not do</h2>
        <ul>
          <li>It does not sell your data or show ads.</li>
          <li>It does not make decisions about your education or job. Results are suggestions to explore.</li>
        </ul>

        <h2>Your choices</h2>
        <ul>
          <li>Use everything without an account.</li>
          <li>With an account, download your data or delete your account and saved plans at any time on the <Link href="/account">Account</Link> page.</li>
          <li>Clear your browser&rsquo;s site data to remove plans saved on your device.</li>
        </ul>

        <h2>Contact</h2>
        <p>[Add the site owner&rsquo;s contact email here before launch.]</p>
      </section>
    </main>
  );
}
