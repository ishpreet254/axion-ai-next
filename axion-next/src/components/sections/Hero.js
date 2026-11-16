import Link from "next/link";
import OpenConsoleButton from "@/components/global/OpenConsoleButton";
import HeroOrbit from "./HeroOrbit";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow reveal" style={{ "--d": "0.1s" }}>
          ✦ AI CAREER EXPLORATION
        </p>

        <h1 className="reveal" style={{ "--d": "0.25s" }}>
          DISCOVER YOUR FUTURE WITH AI
        </h1>

        <p className="hero-description reveal" style={{ "--d": "0.45s" }}>
          Explore your interests, compare career paths and plan practical next steps, with the
          reasons behind every suggestion.
        </p>

        <div className="hero-buttons reveal" style={{ "--d": "0.6s" }}>
          <Link href="/assessment" className="primary-btn">
            TAKE THE ASSESSMENT
          </Link>
          <OpenConsoleButton className="secondary-btn">TALK WITH AI</OpenConsoleButton>
        </div>
      </div>

      <HeroOrbit />
    </section>
  );
}
