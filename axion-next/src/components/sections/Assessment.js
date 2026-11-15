import Link from "next/link";

export default function Assessment() {
  return (
    <section className="assessment" id="assessment">
      <div className="section-box">
        <h2>KNOW YOUR POTENTIAL</h2>
        <p>
          A short assessment of your interests and how you like to work, with a shortlist of
          careers worth exploring and the reasons behind each one.
        </p>
        <Link href="/assessment" className="primary-btn">
          START ASSESSMENT
        </Link>
      </div>
    </section>
  );
}
