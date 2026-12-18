import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  Check,
  Flame,
  GlassWater,
  HeartPulse,
  LockKeyhole,
  Moon,
  Plus,
  Sparkles,
  Star,
  Target,
  Wind,
} from "lucide-react";

import { Logo } from "@/components/Logo";
import { ProgressRing } from "@/components/ProgressRing";
import { WorkoutBackground } from "@/components/WorkoutBackground";
import { TRACKER_ORDER, TRACKERS } from "@/components/tracker-meta";
import { Button } from "@/components/ui/button";

const title = "Habitspark — Small habits. Brighter days.";
const description =
  "A playful home for your workouts, steps, sleep, meals, heart rate, blood pressure, water and stress — with daily goals, smart alerts and a month of trends.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BLURBS: Record<string, string> = {
  steps: "Add your step count and watch the ring close.",
  water: "One tap for every glass you drink.",
  meal: "Note what you ate and keep an eye on calories.",
  workout: "Runs, gym, yoga — minutes and calories burned.",
  sleep: "Bedtime and wake-up time, hours worked out for you.",
  heart_rate: "Resting or active readings, side by side.",
  blood_pressure: "Top and bottom numbers with a plain-word range.",
  stress: "A quick check-in and a one-minute breathing break.",
};

const EXAMPLE = [
  { label: "Steps", value: "6,240", percent: 78, tone: "text-steps" },
  { label: "Water", value: "5 / 8", percent: 63, tone: "text-water" },
  { label: "Sleep", value: "7.5 h", percent: 94, tone: "text-sleep" },
];

const TICKER = ["Move", "Rest", "Nourish", "Breathe", "Repeat", "Celebrate"];

const STEPS = [
  {
    number: "01",
    title: "Log your day",
    body: "Tap in the numbers that matter — morning steps, lunch, a run, bedtime. It takes seconds.",
  },
  {
    number: "02",
    title: "Watch it add up",
    body: "Rings fill up, alerts pop in with a useful next step, and 30 days of trends show the story.",
  },
  {
    number: "03",
    title: "Find your rhythm",
    body: "Set goals that feel like yours, then let small wins stack into a routine that sticks.",
  },
];

const HIGHLIGHTS = [
  {
    icon: Target,
    tint: "bg-sun",
    title: "Goals that feel like yours",
    body: "Adjust steps, water, calories, sleep and workout targets whenever your routine shifts.",
  },
  {
    icon: Flame,
    tint: "bg-mint",
    title: "A month of perspective",
    body: "Scroll 30 days of records and tap any day to open the full picture for that date.",
  },
  {
    icon: Wind,
    tint: "bg-tangerine",
    title: "Space to slow down",
    body: "Check in with your stress and take a guided one-minute breathing break right in the app.",
  },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-paper font-sans text-ink">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link
          to="/"
          aria-label="Habitspark home"
          className="relative shrink-0 -rotate-1 rounded-2xl border-2 border-ink bg-linear-to-br from-card via-pink/40 to-sun/60 px-3 py-2 shadow-pop-sm transition-transform hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
        >
          <Logo />
          <span className="absolute -right-2 -top-2 flex size-5 rotate-12 items-center justify-center rounded-full border-2 border-ink bg-sun" aria-hidden="true">
            <Sparkles className="size-3 text-ink" />
          </span>
        </Link>
        <nav aria-label="Homepage" className="hidden items-center gap-1 md:flex">
          <a
            href="#features"
            className="rounded-full border-2 border-transparent px-4 py-2 text-sm font-bold transition-colors hover:border-ink hover:bg-card"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border-2 border-transparent px-4 py-2 text-sm font-bold transition-colors hover:border-ink hover:bg-card"
          >
            How it works
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            asChild
            className="rounded-full border-2 border-ink bg-coral px-5 text-sm font-bold text-ink-foreground shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            <Link to="/dashboard">
              Start tracking <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden border-y-2 border-ink bg-sun">
          <WorkoutBackground />
          <div
            aria-hidden="true"
            className="absolute -left-28 top-10 -z-10 size-80 rounded-full bg-coral/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 -z-10 size-96 rounded-full bg-mint/60 blur-3xl"
          />
          <Star
            aria-hidden="true"
            className="absolute left-[7%] top-[16%] hidden size-10 -rotate-12 text-coral lg:block"
          />
          <Star
            aria-hidden="true"
            className="absolute bottom-[12%] right-[46%] hidden size-6 rotate-12 text-berry lg:block"
          />

          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:py-24">
            <div className="min-w-0 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
              <p className="inline-flex max-w-full -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-card px-5 py-2.5 text-sm font-bold uppercase tracking-[0.1em] shadow-pop-sm">
                <Sparkles className="size-4 shrink-0 text-coral" aria-hidden="true" /> Your whole day, one
                bright page
              </p>
              <h1 className="mt-8 font-play text-[clamp(3rem,8.5vw,6.2rem)] font-bold leading-[0.88] tracking-[-0.03em]">
                Small habits.
                <span className="mt-4 block w-fit max-w-full -rotate-1 whitespace-nowrap rounded-[1.75rem] border-2 border-ink bg-coral px-4 py-3 text-[clamp(1.9rem,5.4vw,4rem)] leading-[1.1] text-ink-foreground shadow-pop sm:px-5">
                  Brighter days.
                </span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/90 sm:text-xl">
                Log workouts, steps, sleep, meals, heart rate, blood pressure, water and stress in
                seconds — then watch your rings fill and your month take shape.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-full border-2 border-ink bg-card px-8 text-base font-bold text-ink shadow-pop transition-transform hover:-translate-y-1"
                >
                  <Link to="/dashboard">
                    Start tracking <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-14 rounded-full border-2 border-ink bg-card px-8 text-base font-bold text-ink shadow-pop transition-transform hover:-translate-y-1 hover:bg-card hover:text-ink"
                >
                  <a href="#features">
                    See what&apos;s inside <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <ul className="mt-10 flex flex-wrap gap-3">
                {["8 health trackers", "30-day trends", "Smart alerts"].map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-card px-4 py-2 text-base font-bold shadow-pop-sm"
                  >
                    <Check className="size-4 text-coral" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full min-w-0 max-w-[520px] animate-in fade-in slide-in-from-right-6 duration-700">
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rotate-6 rounded-[3rem] border-2 border-dashed border-ink/40"
              />

              <div className="rotate-2 rounded-[2rem] border-2 border-ink bg-card p-5 shadow-pop sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/60">
                      Example day
                    </p>
                    <h2 className="mt-1.5 font-play text-2xl font-bold">Today&apos;s momentum</h2>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full border-2 border-ink bg-pink px-3 py-1 text-xs font-bold text-ink shadow-pop-sm">
                    On your way
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-3xl border-2 border-ink bg-paper px-2 py-4">
                  {EXAMPLE.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-1.5 text-center"
                    >
                      <ProgressRing percent={item.percent} className={item.tone} size={80}>
                        <span className="text-sm font-bold">{item.percent}%</span>
                      </ProgressRing>
                      <p className="text-xs font-bold">{item.label}</p>
                      <p className="text-[11px] text-ink/60">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border-2 border-ink bg-heart/10 p-4">
                    <HeartPulse className="size-5 text-heart" aria-hidden="true" />
                    <p className="mt-3 text-2xl font-bold">
                      68 <span className="text-xs font-semibold text-ink/60">bpm</span>
                    </p>
                    <p className="mt-0.5 text-xs text-ink/60">Resting heart rate</p>
                  </div>
                  <div className="rounded-2xl border-2 border-ink bg-sleep/10 p-4">
                    <Moon className="size-5 text-sleep" aria-hidden="true" />
                    <p className="mt-3 text-2xl font-bold">
                      7.5 <span className="text-xs font-semibold text-ink/60">hours</span>
                    </p>
                    <p className="mt-0.5 text-xs text-ink/60">Sleep last night</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-ink bg-berry p-4 text-ink-foreground">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-card text-berry">
                    <BellRing className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-foreground/70">
                      Smart nudge
                    </p>
                    <p className="truncate text-sm font-bold">
                      A glass of water keeps you moving.
                    </p>
                  </div>
                  <Plus className="size-4 shrink-0" aria-hidden="true" />
                </div>
              </div>

              <div className="absolute -left-5 -top-8 hidden -rotate-6 items-center gap-2 rounded-2xl border-2 border-ink bg-pink px-3.5 py-2.5 text-ink shadow-pop-sm sm:flex">
                <GlassWater className="size-4" aria-hidden="true" />
                <span className="text-sm font-bold">5 of 8 glasses</span>
              </div>
              <div className="absolute -bottom-8 -right-3 hidden rotate-3 items-center gap-2 rounded-2xl border-2 border-ink bg-berry px-3.5 py-2.5 text-ink-foreground shadow-pop-sm sm:flex">
                <Moon className="size-4" aria-hidden="true" />
                <span className="text-sm font-bold">7.5 h asleep</span>
              </div>
              <div className="absolute -right-6 top-1/3 hidden -rotate-3 items-center gap-2 rounded-full border-2 border-ink bg-pink px-3 py-2 text-ink shadow-pop-sm lg:flex">
                <HeartPulse className="size-4 text-coral" aria-hidden="true" />
                <span className="text-sm font-bold">68 bpm</span>
              </div>
            </div>
          </div>
        </section>

        <div className="overflow-hidden border-b-2 border-ink bg-ink py-3 text-ink-foreground">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? "true" : undefined}
                className="flex items-center gap-8 pr-8 font-play text-sm font-semibold uppercase tracking-[0.3em]"
              >
                {TICKER.map((word) => (
                  <li key={word} className="flex items-center gap-8">
                    {word}
                    <Star className="size-4 shrink-0 text-sun" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <section id="features" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex -rotate-1 rounded-full border-2 border-ink bg-tangerine px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] shadow-pop-sm">
              Your day, connected
            </p>
            <h2 className="mt-5 font-play text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Everything matters. Nothing feels like homework.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">
              Quick check-ins, honest trends and nudges that actually help — all in one bright place.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <article className="rounded-[2rem] border-2 border-ink bg-card p-6 shadow-pop sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-play text-2xl font-bold">Eight trackers. One playful view.</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/65">
                    Your whole wellbeing picture without hopping between five different apps.
                  </p>
                </div>
                <span className="hidden size-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-sun shadow-pop-sm sm:inline-flex">
                  <Target className="size-5" aria-hidden="true" />
                </span>
              </div>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {TRACKER_ORDER.map((kind) => {
                  const meta = TRACKERS[kind];
                  const Icon = meta.icon;
                  return (
                    <li
                      key={kind}
                      className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-paper p-3.5 transition-transform hover:-translate-y-0.5"
                    >
                      <span
                        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink ${meta.tint} ${meta.tone}`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-bold">{meta.title}</h4>
                        <p className="mt-0.5 line-clamp-1 text-xs text-ink/60">{BLURBS[kind]}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>

            <article className="rounded-[2rem] border-2 border-ink bg-berry p-6 text-ink-foreground shadow-pop sm:p-8">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl border-2 border-ink bg-card text-berry">
                <BellRing className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-play text-2xl font-bold">Nudges that know your day.</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/80">
                Smart alerts turn your goals and check-ins into gentle, useful next steps.
              </p>
              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl border-2 border-ink bg-card p-4 text-ink">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-water/15 text-water">
                      <GlassWater className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold">Time for some water?</p>
                      <p className="mt-0.5 text-xs text-ink/60">3 glasses left to reach your goal.</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border-2 border-ink bg-ink/10 p-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-card text-stress">
                      <Wind className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold">A calm minute could help</p>
                      <p className="mt-0.5 text-xs text-ink-foreground/75">
                        Your breathing break is ready.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`rounded-[2rem] border-2 border-ink ${item.tint} p-6 shadow-pop transition-transform hover:-translate-y-1`}
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl border-2 border-ink bg-card">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-play text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-10 border-y-2 border-ink bg-mint"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="inline-flex -rotate-1 rounded-full border-2 border-ink bg-card px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] shadow-pop-sm">
                  Simple by design
                </p>
                <h2 className="mt-5 font-play text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  A healthier rhythm in three steps.
                </h2>
              </div>
              <p className="max-w-md text-ink/75">
                No complicated setup. Begin with one small check-in and build from there.
              </p>
            </div>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {STEPS.map((step) => (
                <li
                  key={step.number}
                  className="rounded-[2rem] border-2 border-ink bg-card p-6 shadow-pop"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-full border-2 border-ink bg-coral font-play text-lg font-bold text-ink-foreground shadow-pop-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-play text-2xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="relative isolate overflow-hidden rounded-[2.5rem] border-2 border-ink bg-coral px-6 py-14 text-center text-ink-foreground shadow-pop sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="absolute -left-24 -top-28 -z-10 size-72 rounded-full bg-sun/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -right-16 -z-10 size-80 rounded-full bg-berry/50 blur-3xl"
            />
            <Star
              aria-hidden="true"
              className="absolute left-[10%] top-[22%] hidden size-8 -rotate-12 text-sun sm:block"
            />
            <Star
              aria-hidden="true"
              className="absolute bottom-[18%] right-[12%] hidden size-6 rotate-12 text-sun sm:block"
            />
            <Sparkles className="mx-auto size-8 text-sun" aria-hidden="true" />
            <h2 className="mx-auto mt-5 max-w-3xl font-play text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Your next small win starts here.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink-foreground/85">
              Make space for your health, one simple check-in at a time.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-9 h-14 rounded-full border-2 border-ink bg-sun px-8 text-base font-bold text-ink shadow-pop transition-transform hover:-translate-y-1"
            >
              <Link to="/dashboard">
                Start tracking today <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-ink-foreground">
              <LockKeyhole className="size-3.5" aria-hidden="true" /> No sign-in needed. Your records stay private.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="inline-flex w-fit rounded-2xl border-2 border-ink-foreground/25 bg-card px-3 py-2 text-ink">
            <Logo />
          </span>
          <p className="max-w-xl text-sm text-ink-foreground/70 sm:text-right">
            Habitspark helps you keep a personal record. It does not give medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
