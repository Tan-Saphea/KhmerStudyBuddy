"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, BarChart3, Bot, PenLine, FlaskConical } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/learn", label: "មេរៀន", icon: BookOpen },
  { href: "/quiz", label: "លំហាត់", icon: PenLine, FlaskConical },
  { href: "/lab", label: "ពិសោធន៍", icon: FlaskConical },
  { href: "/progress", label: "ការរីកចម្រើន", icon: BarChart3 },
  { href: "/tutor", label: "គ្រូ AI", icon: Bot },
];

export default function Nav({ variant }) {
  const pathname = usePathname();
  const mobile = variant === "mobile";
  return (
    <nav
      aria-label="ម៉ឺនុយមេ"
      className={mobile ? "flex justify-around" : "flex flex-col gap-1"}
    >
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`focus-ring flex min-h-11 items-center gap-3 rounded-2xl px-4 py-2 font-semibold transition-colors duration-150 ${
              mobile ? "flex-col gap-0.5 px-3 text-sm" : ""
            } ${active ? "bg-primary/10 text-primary" : "text-ink/70 hover:bg-line/60"}`}
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
