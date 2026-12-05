import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackLink({ href = "/lab", children = "បន្ទប់ពិសោធន៍" }: { href?: string; children?: React.ReactNode }) {
  return (
    <Link href={href} className="mb-4 inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline">
      <ArrowLeft size={18} aria-hidden="true" /> {children}
    </Link>
  );
}
