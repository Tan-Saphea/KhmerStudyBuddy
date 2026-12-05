import { BackLink } from "@/components/ui/BackLink";
import { MathLab } from "@/components/lab/MathLab";

export default function MathLabPage() {
  return (
    <>
      <BackLink />
      <h1 className="text-3xl font-bold">ពិសោធន៍គណិតវិទ្យា</h1>
      <p className="mb-6 text-muted">ប្តូរតម្លៃដោយខ្សែរំកិល ហើយទាញចំណុចលើក្រាបដើម្បីមើលបន្ទាត់ប៉ះ។</p>
      <MathLab />
    </>
  );
}
