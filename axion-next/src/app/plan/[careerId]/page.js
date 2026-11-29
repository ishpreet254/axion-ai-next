import { notFound } from "next/navigation";
import PlanBuilder from "@/components/plan/PlanBuilder";
import { CAREERS } from "@/data/careers";
import { MISSIONS } from "@/data/missions";
import "@/styles/assessment.css";
import "@/styles/plan.css";

export function generateStaticParams() {
  return CAREERS.map((c) => ({ careerId: c.id }));
}

export async function generateMetadata({ params }) {
  const { careerId } = await params;
  const career = CAREERS.find((c) => c.id === careerId);
  return { title: career ? `${career.title} plan | AXION AI` : "Plan | AXION AI" };
}

export default async function PlanPage({ params }) {
  const { careerId } = await params;
  const career = CAREERS.find((c) => c.id === careerId);
  if (!career) notFound();
  return <PlanBuilder career={career} mission={MISSIONS[career.id] ?? null} />;
}
