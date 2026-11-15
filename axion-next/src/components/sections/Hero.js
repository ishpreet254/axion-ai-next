import OpenConsoleButton from "@/components/global/OpenConsoleButton";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">✦ ARTIFICIAL INTELLIGENCE CAREER SYSTEM</p>

        <h1>
          DISCOVER <span>YOUR FUTURE</span> WITH AI
        </h1>

        <p className="hero-description">
          AXION AI analyzes your personality, skills, interests and ambitions to create a
          personalized career intelligence roadmap.
        </p>

        <div className="hero-buttons">
          <a href="#features" className="primary-btn">
            BEGIN JOURNEY
          </a>
          <OpenConsoleButton className="secondary-btn">TALK WITH AI</OpenConsoleButton>
        </div>
      </div>

      {/* Holographic AI core */}
      <div className="hologram" id="ai-hologram" aria-hidden="true">
        <div className="ai-core" id="ai-core">
          <div className="core-text">AI</div>
        </div>
        <div className="holo-ring ring-one" />
        <div className="holo-ring ring-two" />
        <div className="holo-ring ring-three" />
      </div>
    </section>
  );
}
