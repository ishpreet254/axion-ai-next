const FEATURES = [
  {
    title: "AI Career Analysis",
    copy: "Understand your strengths and discover suitable career paths.",
  },
  {
    title: "Personality Intelligence",
    copy: "Advanced analysis of interests, behaviour and potential.",
  },
  {
    title: "Future Prediction",
    copy: "AI-powered career recommendations based on your profile.",
  },
  {
    title: "Skill Intelligence",
    copy: "Identify gaps and build your professional roadmap.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <h2>THE INTELLIGENCE ENGINE</h2>

      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <div className="lux-card" key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
