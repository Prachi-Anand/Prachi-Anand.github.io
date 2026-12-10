import { motion } from "motion/react";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import { DoodleStar, HalftoneDots, TapeStrip, SparkleBurst, ScribbleUnderline } from "../components/Doodles";

const ITEMS = [
  {
    icon: Briefcase,
    accent: "--color-accent",
    title: "AI Engineering Intern",
    org: "Grok Digital — Ludhiana, Punjab",
    date: "Jun 2026 – Jul 2026",
    points: [
      "Built a Python/OpenCV pipeline to read analog gauges automatically using modular image-processing components.",
      "Optimized and deployed it on the Qualcomm RB3 Edge AI device for efficient on-device inference.",
    ],
  },
  {
    icon: Briefcase,
    accent: "--color-coral",
    title: "Data Science and AI Intern",
    org: "Indian Institute of Technology — Jammu",
    date: "Jun 2025 – Aug 2025",
    points: ["Developed a machine learning-based Fake Job Detection System to identify fraudulent job postings using classification techniques."],
  },
  {
    icon: GraduationCap,
    accent: "--color-cyan",
    title: "B.Tech in Computer Science (Honors in Data Science and AI)",
    org: "Shri Mata Vaishno Devi University — Katra",
    date: "Aug 2023 – Present",
    points: ["CGPA: 8.22 / 10.0"],
  },
  {
    icon: Award,
    accent: "--color-gold",
    title: "AWS Cloud Practitioner Essentials",
    org: "Certification",
    date: "Jun 2025",
    points: [],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 top-6 h-24 w-40 text-(--color-violet) opacity-30 md:right-10" />
      <DoodleStar className="pointer-events-none absolute left-[4%] top-10 h-5 w-5 text-(--color-gold) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; Journey</p>
        <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
          Experience &amp; education
          <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ITEMS.map(({ icon: Icon, accent, title, org, date, points }, i) => (
            <motion.div
              key={title}
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[6px_8px_0_0_oklch(0.10_0.03_290)] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
            >
              <TapeStrip color={`var(${accent})`} className="absolute -top-3 left-8 z-10" />
              {i === 0 && <SparkleBurst className="pointer-events-none absolute -right-3 -top-3 h-8 w-8 text-(--color-gold)" />}
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: `var(${accent})` }}>
                  <Icon size={18} className="text-(--color-canvas)" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold leading-tight">{title}</h3>
                  <p className="mt-1 text-sm text-(--color-ink)/70">{org}</p>
                  <p className="mt-1 text-xs font-bold" style={{ color: `var(${accent})` }}>{date}</p>
                </div>
              </div>
              {points.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-(--color-ink)/80">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
