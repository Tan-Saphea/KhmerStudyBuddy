import Link from "next/link";
import { Droplets, FlaskConical, Flame, Wind, Gauge, BatteryCharging, TrendingUp, BarChart3, RotateCcw } from "lucide-react";
import Card from "@/components/ui/Card";
import { LAB_EXPERIMENTS, LAB_SUBJECTS } from "@/lib/data/lab-experiments";

const ICONS = {
  droplets: Droplets, "flask-conical": FlaskConical, flame: Flame, wind: Wind, gauge: Gauge,
  "battery-charging": BatteryCharging, "trending-up": TrendingUp, "bar-chart-3": BarChart3, "rotate-ccw": RotateCcw,
};

export default function LabPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold">បន្ទប់ពិសោធន៍</h1>
        <p className="text-ink/70">ទាយ → ពិសោធន៍ → ពន្យល់ ហើយឆ្លើយសំណួរខ្លី ២ ដើម្បីបាន XP។</p>
      </header>
      {Object.entries(LAB_SUBJECTS).map(([key, s]) => (
        <section key={key} aria-labelledby={`lab-${key}`} className="flex flex-col gap-3">
          <h2 id={`lab-${key}`} className="text-xl font-bold">{s.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {LAB_EXPERIMENTS.filter((e) => e.subject === key).map((e) => {
              const Icon = ICONS[e.icon] ?? FlaskConical;
              return (
                <Link key={e.id} href={`/lab/${e.id}`} className="focus-ring rounded-2xl">
                  <Card className="flex h-full min-h-20 items-center gap-3 transition-colors duration-150 hover:border-primary/60">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6" aria-hidden /></span>
                    <span className="font-bold">{e.titleKm}</span>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
