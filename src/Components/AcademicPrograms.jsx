import { ArrowRight, Baby, BookOpen, GraduationCap, Heart } from "lucide-react";

const programs = [
  {
    title: "Pre-Primary",
    subtitle: "Building Strong Beginnings",
    description:
      "A joyful and nurturing environment where young learners develop curiosity, communication, creativity and essential foundational skills.",
    image: `${import.meta.env.BASE_URL}images/pre-primary.jpg`,
    icon: Baby,
    age: "Early Years",
    href: "/pre-primary",
  },
  {
    title: "Primary School",
    subtitle: "Learning Through Discovery",
    description:
      "An engaging learning experience focused on strong academic foundations, independent thinking, creativity and confidence.",
    image: `${import.meta.env.BASE_URL}images/primary-school.jpg`,
    icon: BookOpen,
    age: "Primary Years",
    href: "/primary-school",
  },
  {
    title: "Middle School",
    subtitle: "Preparing for the Future",
    description:
      "A progressive academic environment that encourages critical thinking, collaboration, problem-solving and personal responsibility.",
    image: `${import.meta.env.BASE_URL}images/middle-school.jpg`,
    icon: GraduationCap,
    age: "Middle Years",
    href: "/middle-school",
  },
  {
    title: "Daycare",
    subtitle: "A Caring Home Beyond Home",
    description:
      "A safe, comfortable and caring space where children can learn, play, interact and grow under attentive supervision.",
    image: `${import.meta.env.BASE_URL}images/daycare.jpg`,
    icon: Heart,
    age: "Daycare",
    href: "/daycare",
  },
];

export default function AcademicPrograms() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Decorative Background */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {/* Small Heading */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Academic Programs
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              Learning Designed for
              <span className="text-[#F4B400]"> Every Stage</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Our programs provide age-appropriate learning experiences that
              nurture curiosity, build strong foundations and prepare students
              for every step of their educational journey.
            </p>
          </div>

          {/* View Academics Button */}
          <a
            href="/academics"
            className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-[#123D6A]"
          >
            Explore All Academics
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#123D6A] text-white transition-all duration-300 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        {/* ================= PROGRAM CARDS ================= */}

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className="group relative min-h-[410px] overflow-hidden rounded-[24px] bg-[#123D6A]"
              >
                {/* Image */}
                <img
                  src={program.image}
                  alt={`${program.title} at Excellence International School`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#082847] via-[#082847]/60 to-transparent" />

                {/* Number */}
                <span className="absolute right-5 top-4 text-7xl font-black text-white/10">
                  0{index + 1}
                </span>

                {/* Program Type */}
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  <Icon size={15} className="text-[#F4B400]" />
                  {program.age}
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#F4B400]">
                    {program.subtitle}
                  </p>

                  <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                    {program.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/70">
                    {program.description}
                  </p>

                  {/* Learn More */}
                  <a
                    href={program.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#F4B400]"
                  >
                    Explore Program
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>

                {/* Gold Hover Border */}
                <div className="pointer-events-none absolute inset-0 rounded-[24px] border-2 border-transparent transition-colors duration-300 group-hover:border-[#F4B400]/70" />
              </div>
            );
          })}
        </div>

        {/* ================= BOTTOM MESSAGE ================= */}

        <div className="mt-10 rounded-2xl bg-[#F8FAFC] px-6 py-6 sm:flex sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4B400]/15 text-[#D49C00] sm:flex">
              <GraduationCap size={25} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#123D6A]">
                Not sure which program is right for your child?
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Our admission team can help you understand the appropriate
                program and admission process.
              </p>
            </div>
          </div>

          <a
            href="/admission-enquiry"
            className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#123D6A] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2F53] sm:ml-6 sm:mt-0"
          >
            Talk to Admissions
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
