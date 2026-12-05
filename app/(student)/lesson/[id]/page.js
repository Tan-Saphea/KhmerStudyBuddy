import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bot, PenLine } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import RichText from "@/components/learn/RichText";
import { findLesson, listLessons } from "@/lib/services/quiz";

const linkBtn = "btn-chunky focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2 font-bold";

export default async function LessonPage({ params }) {
  const { id } = await params;
  const info = listLessons().find((l) => l.id === id);
  const lesson = info && findLesson(info.courseId, id);
  if (!lesson) notFound();

  return (
    <div className="flex flex-col gap-5">
      <Link href={`/learn?course=${lesson.courseId}`} className="focus-ring inline-flex min-h-11 items-center gap-2 self-start rounded-xl font-semibold text-primary">
        <ArrowLeft className="size-5" aria-hidden />ត្រឡប់ទៅមេរៀន
      </Link>
      <header className="flex flex-col gap-2">
        <Badge tone="neutral" className="self-start">{lesson.chapter}</Badge>
        <h1 className="text-2xl font-bold">{lesson.titleKm}</h1>
        <p className="text-ink/70">{lesson.titleEn}</p>
      </header>
      <Card className="flex flex-col gap-2 border-2 border-primary/30 bg-primary/5">
        <h2 className="font-bold text-primary">សង្ខេប</h2>
        <RichText text={lesson.summaryKm} />
      </Card>
      <Card><RichText text={lesson.contentKm} /></Card>
      <div className="sticky bottom-20 flex flex-wrap gap-2 md:bottom-4">
        <Link href={`/quiz?lesson=${lesson.id}`} className={`${linkBtn} flex-1 bg-primary text-white`}>
          <PenLine className="size-5" aria-hidden />ធ្វើលំហាត់
        </Link>
        <Link href={`/tutor?course=${lesson.courseId}&lesson=${lesson.id}`} className={`${linkBtn} flex-1 border-2 border-line bg-surface text-ink`}>
          <Bot className="size-5" aria-hidden />សួរគ្រូ AI
        </Link>
      </div>
    </div>
  );
}
