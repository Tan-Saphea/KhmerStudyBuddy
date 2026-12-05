import Link from "next/link";
import { FlaskConical, Sigma, ChevronRight } from "lucide-react";

const cards = [
  {
    href: "/lab/chemistry",
    title: "ពិសោធន៍គីមី",
    desc: "លាយសារធាតុពីរក្នុងកែវ ហើយមើលពណ៌ ពពុះ ឬកករផ្លាស់ប្តូរ រួចរៀនសមីការគីមី។",
    Icon: FlaskConical,
  },
  {
    href: "/lab/math",
    title: "ពិសោធន៍គណិតវិទ្យា",
    desc: "គូសក្រាបអនុគមន៍ ប្តូរតម្លៃ a, b, c ហើយទាញចំណុចដើម្បីមើលបន្ទាត់ប៉ះ និងដេរីវេ។",
    Icon: Sigma,
  },
];

export default function LabPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">បន្ទប់ពិសោធន៍</h1>
      <p className="mb-6 text-muted">រៀនតាមរយៈការពិសោធន៍ជាក់ស្តែង សុវត្ថិភាព និងគ្មានការចំណាយ។</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ href, title, desc, Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex min-h-56 flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md active:translate-y-0"
          >
            <span className="mb-4 grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Icon size={34} aria-hidden="true" />
            </span>
            <span className="text-2xl font-bold">{title}</span>
            <span className="mt-1 flex-1 text-muted">{desc}</span>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-primary">
              ចូលពិសោធន៍ <ChevronRight size={18} className="transition group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
