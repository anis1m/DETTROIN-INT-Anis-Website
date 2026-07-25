import {
  Users,
  GraduationCap,
  Trophy,
  CalendarCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    value: "500+",
    label: "Happy Students",
    description: "Learning, growing and discovering their potential.",
    icon: Users,
  },
  {
    value: "30+",
    label: "Experienced Educators",
    description: "Dedicated teachers guiding every learner.",
    icon: GraduationCap,
  },
  {
    value: "20+",
    label: "Activities",
    description: "Sports, arts, events and learning experiences.",
    icon: Trophy,
  },
  {
    value: "10+",
    label: "Years of Excellence",
    description: "Committed to quality education and development.",
    icon: CalendarCheck,
  },
];

export default function AchievementsNumbers() {
  return (
    <section className="relative overflow-hidden bg-[#123D6A] py-16 sm:py-20 lg:py-24">
      {/* Background decorations */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />
      <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

      {/* Decorative dots */}
      <div className="absolute right-10 top-10 hidden grid-cols-6 gap-2 opacity-20 lg:grid">
        {Array.from({ length: 30 }).map((_, index) => (
          <span key={index} className="h-1.5 w-1.5 rounded-full bg-[#F4B400]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#F4B400]" />

            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
              Excellence in Numbers
            </span>

            <span className="h-[2px] w-8 bg-[#F4B400]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Growing Together.
            <span className="text-[#F4B400]"> Achieving More.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            Every milestone reflects our commitment to creating meaningful
            learning experiences and helping students become confident, capable
            and responsible individuals.
          </p>
        </div>

        {/* ================= NUMBERS ================= */}

        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.06] backdrop-blur-sm lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`
                    group relative px-5 py-8 text-center transition-all
                    duration-300 hover:bg-white/[0.08] sm:px-7 sm:py-10
  
                    ${index % 2 === 0 ? "border-r border-white/10" : ""}
  
                    ${index < 2 ? "border-b border-white/10 lg:border-b-0" : ""}
  
                    ${
                      index !== stats.length - 1
                        ? "lg:border-r lg:border-white/10"
                        : "lg:border-r-0"
                    }
                  `}
              >
                {/* Icon */}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4B400]/10 text-[#F4B400] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                {/* Number */}
                <div className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {stat.value}
                </div>

                {/* Label */}
                <h3 className="mt-3 text-sm font-bold text-[#F4B400] sm:text-base">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="mx-auto mt-2 hidden max-w-[210px] text-xs leading-5 text-white/55 sm:block">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* ================= ACHIEVEMENT BANNER ================= */}

        <div className="mt-8 overflow-hidden rounded-[24px] bg-white">
          <div className="flex flex-col items-start justify-between gap-6 px-6 py-7 sm:px-8 lg:flex-row lg:items-center lg:px-10">
            {/* Left */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4B400]/15 text-[#D49C00]">
                <Sparkles size={24} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#123D6A] sm:text-xl">
                  Celebrating Every Achievement
                </h3>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500">
                  From academics and sports to creativity and competitions,
                  every student achievement is a moment worth celebrating.
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="/gallery"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F4B400] px-5 py-3 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
            >
              Explore Achievements
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
