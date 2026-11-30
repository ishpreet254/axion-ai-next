import Link from "next/link";

export default function Footer() {
  return (
    <footer id="about">
      <div className="footer-inner">
        <div>
          <h3>✦ AXION AI</h3>
          <p>Career and learning intelligence.</p>
          <p className="footer-note">
            AXION supports exploration. It does not predict your future, and your choices stay
            yours.
          </p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          <Link href="/assessment">Assessment</Link>
          <a href="#features">Features</a>
          <a href="#mentor">AI Mentor</a>
          <a href="#roadmap">Future path</a>
          <Link href="/account">Account</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
      <p className="footer-copy">© 2026 AXION AI. All rights reserved.</p>
    </footer>
  );
}
