import Link from "next/link";
import { CAREERS } from "@/data/careers";

export default function CareerUniverse() {
  return (
    <section className="career" id="career">
      <h2>CAREER UNIVERSE</h2>
      <p>
        {CAREERS.length} starting points across technology, engineering, science, design,
        business and education. Take the assessment to see which ones to explore first.
      </p>

      <ul className="career-orbs">
        {CAREERS.map((career) => (
          <li key={career.id}>
            <b>{career.title}</b>
            <small>{career.family}</small>
          </li>
        ))}
      </ul>

      <Link href="/assessment" className="secondary-btn">
        FIND YOUR STARTING POINT
      </Link>
    </section>
  );
}
