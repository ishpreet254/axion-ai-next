const STEPS = [
  { name: "DISCOVER", copy: "Explore your interests and how you like to work." },
  { name: "ANALYZE", copy: "See what each path asks of you and where you stand." },
  { name: "BUILD", copy: "Learn through small, real projects at your own pace." },
  { name: "ACHIEVE", copy: "Show your work and choose your next step." },
];

export default function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <h2>YOUR FUTURE PATH</h2>
      <p>Four stages, revisited as you grow.</p>

      <ol className="timeline">
        {STEPS.map((step, index) => (
          <li key={step.name}>
            <span className="step-dot">{index + 1}</span>
            <h3>{step.name}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
