import OpenConsoleButton from "@/components/global/OpenConsoleButton";

export default function Mentor() {
  return (
    <section className="mentor" id="mentor">
      <h2>YOUR AI CAREER COMPANION</h2>
      <p>Ask questions, compare options and break a goal into steps.</p>
      <p className="demo-note">
        Preview: the console currently gives pre-written guidance. The live AI mentor is in
        development.
      </p>
      <OpenConsoleButton className="secondary-btn">OPEN AI CORE</OpenConsoleButton>
    </section>
  );
}
