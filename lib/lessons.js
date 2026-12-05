import bank from "@/lib/data/quiz-bank.json";
import math12 from "@/lib/data/math12-lessons.json";

// Math 12 follows the real 6-chapter, 14-lesson curriculum. Other courses still use the sample bank.
export const ALL_LESSONS = [...math12.lessons, ...bank.lessons.filter((l) => l.courseId !== "math12")];
