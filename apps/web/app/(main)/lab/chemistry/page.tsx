import { BackLink } from "@/components/ui/BackLink";
import { ChemistryLab } from "@/components/lab/ChemistryLab";

export default function ChemistryPage() {
  return (
    <>
      <BackLink />
      <h1 className="text-3xl font-bold">ពិសោធន៍គីមី</h1>
      <p className="mb-6 text-muted">ចុច ឬទាញសារធាតុពីរចូលក្នុងកែវ ដើម្បីមើលប្រតិកម្ម។</p>
      <ChemistryLab />
    </>
  );
}
