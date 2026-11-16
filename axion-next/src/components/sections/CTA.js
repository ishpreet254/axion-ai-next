import Link from "next/link";

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <h2>YOUR FUTURE STARTS NOW</h2>
      <p>Three minutes. No account. A shortlist of paths worth exploring.</p>
      <Link href="/assessment" className="primary-btn">
        TAKE THE ASSESSMENT
      </Link>
    </section>
  );
}
