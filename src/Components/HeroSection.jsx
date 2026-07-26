import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  Users,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-[#0B2F53]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}images/school-hero.jpg`}
          alt="Students at Excellence International School"
          className="h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#092B4D]/95 via-[#092B4D]/75 to-[#092B4D]/20" />

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#092B4D]/60 to-transparent" />
      </div>

      {/* Decorative Shape */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#F4B400]/10 blur-3xl" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Admission Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#F4B400]" />
            Admissions Open 2026–27
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Where Learning Inspires
            <span className="block text-[#F4B400]">Excellence for Life.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Excellence International School provides a nurturing environment
            where academic learning, creativity, confidence and character come
            together to help every child reach their potential.
          </p>

          {/* Highlights */}
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/90">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#F4B400]" />
              Quality Education
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#F4B400]" />
              Safe Campus
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#F4B400]" />
              Holistic Development
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="/admission-enquiry"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
            >
              Apply for Admission
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-[#123D6A]"
            >
              <CalendarDays size={18} />
              Book a Campus Visit
            </a>
          </div>
        </div>
      </div>

      {/* ================= STATS ================= */}

      <div className="relative z-20 mx-auto -mt-1 max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl lg:grid-cols-4">
          <StatItem
            icon={<BookOpen size={24} />}
            title="Modern"
            subtitle="Learning"
          />

          <StatItem
            icon={<Users size={24} />}
            title="Experienced"
            subtitle="Faculty"
          />

          <StatItem
            icon={<ShieldCheck size={24} />}
            title="Safe & Secure"
            subtitle="Campus"
          />

          <StatItem
            icon={<CheckCircle2 size={24} />}
            title="Holistic"
            subtitle="Development"
            last
          />
        </div>
      </div>
    </section>
  );
}

function StatItem({ icon, title, subtitle, last }) {
  return (
    <div
      className={`group flex items-center gap-4 px-5 py-5 transition hover:bg-gray-50 sm:px-7 ${
        !last ? "border-r border-gray-100" : ""
      }`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123D6A]/10 text-[#123D6A] transition group-hover:bg-[#123D6A] group-hover:text-white">
        {icon}
      </div>

      <div>
        <p className="font-bold leading-tight text-[#123D6A]">{title}</p>
        <p className="mt-1 text-xs text-gray-500 sm:text-sm">{subtitle}</p>
      </div>
    </div>
  );
}
