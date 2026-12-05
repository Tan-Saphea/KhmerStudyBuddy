import { notFound } from "next/navigation";
import LabRunner from "@/components/lab/LabRunner";
import { getExperiment } from "@/lib/data/lab-experiments";

export default async function ExperimentPage({ params }) {
  const experiment = getExperiment((await params).id);
  if (!experiment) notFound();
  return <LabRunner experiment={experiment} />;
}
