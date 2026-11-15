const STEPS = ["DISCOVER", "ANALYZE", "BUILD", "ACHIEVE"];

export default function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <h2>YOUR FUTURE PATH</h2>

      <div className="timeline">
        {STEPS.map((step, index) => (
          <div key={step}>
            {String(index + 1).padStart(2, "0")}
            <br />
            {step}
          </div>
        ))}
      </div>
    </section>
  );
}
