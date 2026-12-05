"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlaskConical, UserRound } from "lucide-react";
import { Logo } from "./Logo";

const items = [
  { href: "/lab", label: "បន្ទប់ពិសោធន៍", Icon: FlaskConical },
  { href: "/profile", label: "ប្រវត្តិរូប", Icon: UserRound },
];

export function NavBar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4" aria-label="ម៉ឺនុយសំខាន់">
        <Link href="/lab" className="flex min-h-11 items-center gap-2 font-bold">
          <Logo size={36} />
          <span className="hidden sm:inline">AI Study Buddy</span>
        </Link>
        <ul className="flex gap-1">
          {items.map(({ href, label, Icon }) => {
            const active = path.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-2 rounded-xl px-3 font-medium transition active:translate-y-px ${
                    active ? "bg-primary/10 text-primary" : "text-muted hover:bg-background hover:text-text"
                  }`}
                >
                  <Icon size={20} aria-hidden="true" /> {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
