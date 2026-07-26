import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Monitor,
  Trophy,
  Bus,
  ShieldCheck,
} from "lucide-react";

const facilities = [
  {
    title: "Smart Classrooms",
    description:
      "Interactive and engaging learning spaces designed to make everyday learning more effective.",
    image: `${import.meta.env.BASE_URL}images/facilities/classroom.jpg`,
    icon: Monitor,
    size: "large",
  },
  {
    title: "Science & Innovation",
    description:
      "Hands-on spaces that encourage curiosity, experimentation and practical learning.",
    image: `${import.meta.env.BASE_URL}images/facilities/science-lab.jpg`,
    icon: FlaskConical,
    size: "normal",
  },
  {
    title: "Library",
    description:
      "A welcoming space that encourages reading, research and independent learning.",
    image: `${import.meta.env.BASE_URL}images/facilities/library.jpg`,
    icon: BookOpen,
    size: "normal",
  },
  {
    title: "Sports & Play",
    description:
      "Dedicated spaces for physical activity, teamwork and healthy development.",
    image: `${import.meta.env.BASE_URL}images/facilities/sports.jpg`,
    icon: Trophy,
    size: "normal",
  },
  {
    title: "Safe Transportation",
    description:
      "Reliable school transportation focused on student comfort and safety.",
    image: `${import.meta.env.BASE_URL}images/facilities/transport.jpg`,
    icon: Bus,
    size: "normal",
  },
];

export default function CampusFacilities() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      {/* Background Decorations */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
              SECTION HEADER
          ====================================================== */}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Campus & Facilities
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              An Environment Designed for
              <span className="text-[#F4B400]"> Learning & Growth</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Our campus provides thoughtfully designed spaces where students
              can learn, explore, collaborate and develop beyond the classroom.
            </p>
          </div>

          <a
            href="/facilities"
            className="group inline-flex w-fit items-center gap-3 text-sm font-bold text-[#123D6A]"
          >
            Explore All Facilities
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#123D6A] text-white transition-all duration-300 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        {/* =====================================================
              FACILITIES GRID
          ====================================================== */}

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* ================= LARGE CLASSROOM CARD ================= */}

          <FacilityCard
            facility={facilities[0]}
            className="min-h-[450px] lg:col-span-7 lg:row-span-2"
          />

          {/* ================= SCIENCE LAB ================= */}

          <FacilityCard
            facility={facilities[1]}
            className="min-h-[280px] lg:col-span-5"
          />

          {/* ================= LIBRARY ================= */}

          <FacilityCard
            facility={facilities[2]}
            className="min-h-[280px] lg:col-span-5"
          />

          {/* ================= SPORTS ================= */}

          <FacilityCard
            facility={facilities[3]}
            className="min-h-[300px] lg:col-span-6"
          />

          {/* ================= TRANSPORT ================= */}

          <FacilityCard
            facility={facilities[4]}
            className="min-h-[300px] lg:col-span-6"
          />
        </div>

        {/* =====================================================
              SAFETY BANNER
          ====================================================== */}

        <div className="relative mt-10 overflow-hidden rounded-2xl bg-[#123D6A] px-6 py-7 sm:px-8 lg:px-10">
          {/* Decoration */}
          <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#F4B400]/10" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F4B400] text-[#123D6A]">
                <ShieldCheck size={28} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  Safety Comes First
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
                  We strive to provide a secure, caring and well-supervised
                  environment so students can focus on learning and enjoying
                  their school experience.
                </p>
              </div>
            </div>

            <a
              href="/contact-us"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#F4B400] hover:text-[#123D6A]"
            >
              Visit Our Campus
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
     FACILITY CARD
  ========================================================= */

function FacilityCard({ facility, className = "" }) {
  const Icon = facility.icon;

  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] bg-[#123D6A] ${className}`}
    >
      {/* Background Image */}

      <img
        src={facility.image}
        alt={`${facility.title} at Excellence International School`}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Image Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-[#082847]/95 via-[#082847]/35 to-transparent" />

      {/* Top Icon */}

      <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
        <Icon size={23} />
      </div>

      {/* Bottom Content */}

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <div className="mb-3 h-[2px] w-10 bg-[#F4B400] transition-all duration-300 group-hover:w-16" />

        <h3 className="text-xl font-extrabold text-white sm:text-2xl">
          {facility.title}
        </h3>

        <p className="mt-2 max-w-lg text-sm leading-6 text-white/70">
          {facility.description}
        </p>

        <a
          href="/facilities"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F4B400]"
        >
          Explore Facility
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* Hover Border */}

      <div className="pointer-events-none absolute inset-0 rounded-[24px] border-2 border-transparent transition-colors duration-300 group-hover:border-[#F4B400]/70" />
    </div>
  );
}
