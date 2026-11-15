import AssessmentFlow from "@/components/assessment/AssessmentFlow";
import "@/styles/assessment.css";

export const metadata = {
  title: "Assessment | AXION AI",
  description: "A short self-reported assessment that suggests careers worth exploring, with reasons.",
};

export default function AssessmentPage() {
  return <AssessmentFlow />;
}
