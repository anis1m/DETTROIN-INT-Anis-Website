import {
  GraduationCap,
  Users,
  ShieldCheck,
  FlaskConical,
  Trophy,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Academic Excellence",
    description:
      "A strong academic foundation with engaging learning experiences that encourage curiosity, critical thinking and confidence.",
  },
  {
    icon: Users,
    number: "02",
    title: "Experienced Faculty",
    description:
      "Dedicated and caring educators who guide, support and inspire every student throughout their learning journey.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Safe & Secure Campus",
    description:
      "A welcoming and secure environment designed to help children learn, explore and grow with confidence.",
  },
  {
    icon: FlaskConical,
    number: "04",
    title: "STREAM Learning",
    description:
      "Hands-on learning that brings together science, technology, reading, engineering, arts and mathematics.",
  },
  {
    icon: Trophy,
    number: "05",
    title: "Sports & Activities",
    description:
      "Opportunities beyond academics that encourage teamwork, creativity, leadership and physical development.",
  },
  {
    icon: HeartHandshake,
    number: "06",
    title: "Values & Life Skills",
    description:
      "Helping students develop responsibility, empathy, communication skills and values that prepare them for life.",
  },
];

export default function WhyChooseExcellence() {
  return (
    <section className="relative overflow-hidden bg-[#123D6A] py-16 sm:py-20 lg:py-24">
      {/* Decorative backgrounds */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

      {/* Decorative dots */}
      <div className="absolute right-10 top-10 hidden grid-cols-6 gap-2 opacity-20 lg:grid">
        {Array.from({ length: 30 }).map((_, index) => (
          <span key={index} className="h-1.5 w-1.5 rounded-full bg-[#F4B400]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= HEADING ================= */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#F4B400]" />

            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
              Why Choose Excellence?
            </span>

            <span className="h-[2px] w-8 bg-[#F4B400]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Everything Your Child Needs to
            <span className="text-[#F4B400]"> Learn & Thrive</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            We combine academics, creativity, values and meaningful experiences
            to create an environment where every learner can discover their
            strengths and reach their potential.
          </p>
        </div>

        {/* ================= FEATURE CARDS ================= */}

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#F4B400]/40 hover:bg-white"
              >
                {/* Number */}
                <span className="absolute right-5 top-3 text-6xl font-black text-white/[0.05] transition-colors duration-300 group-hover:text-[#123D6A]/[0.05]">
                  {feature.number}
                </span>

                {/* Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4B400] text-[#123D6A] shadow-lg shadow-black/10 transition-all duration-300 group-hover:rotate-3 group-hover:scale-105">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="relative mt-6 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#123D6A]">
                  {feature.title}
                </h3>

                {/* Gold line */}
                <div className="mt-3 h-[2px] w-10 bg-[#F4B400] transition-all duration-300 group-hover:w-16" />

                {/* Description */}
                <p className="relative mt-4 text-sm leading-6 text-white/65 transition-colors duration-300 group-hover:text-gray-600">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#F4B400]/0 transition-all duration-300 group-hover:bg-[#F4B400]/10" />
              </div>
            );
          })}
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.07] px-6 py-6 backdrop-blur-sm sm:flex-row sm:px-8">
          <div>
            <h3 className="text-xl font-bold text-white">
              Discover the Excellence difference.
            </h3>

            <p className="mt-1 text-sm text-white/60">
              Visit our campus and experience our learning environment.
            </p>
          </div>

          <a
            href="/contact-us"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
          >
            Schedule a Visit
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
