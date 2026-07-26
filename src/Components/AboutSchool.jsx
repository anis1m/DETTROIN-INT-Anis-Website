import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Users,
  Sparkles,
} from "lucide-react";

export default function AboutSchool() {
  const highlights = [
    "Student-Centered Learning",
    "Experienced & Caring Educators",
    "Strong Values & Character Building",
    "Creative & Engaging Environment",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      {/* Decorative Background */}
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#F4B400]/5 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#123D6A]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* =================================================
                LEFT - IMAGES
            ================================================= */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src={`${import.meta.env.BASE_URL}images/about-school.jpg`}
                alt="Excellence International School campus"
                className="h-[420px] w-full object-cover sm:h-[500px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#123D6A]/25 to-transparent" />
            </div>

            {/* Secondary Image */}
            <div className="absolute -bottom-8 -right-2 hidden w-[230px] overflow-hidden rounded-2xl border-[6px] border-white bg-white shadow-xl sm:block lg:-right-6">
              <img
                src={`${import.meta.env.BASE_URL}images/about-students.jpg`}
                alt="Students learning at Excellence International School"
                className="h-[160px] w-full object-cover"
              />
            </div>

            {/* Excellence Badge */}
            <div className="absolute -left-2 top-8 rounded-2xl bg-[#123D6A] px-5 py-4 text-white shadow-xl sm:-left-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4B400] text-[#123D6A]">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <p className="text-lg font-extrabold">Excellence</p>
                  <p className="text-xs text-white/70">In Every Learner</p>
                </div>
              </div>
            </div>

            {/* Dots Decoration */}
            <div className="absolute -bottom-7 left-6 -z-10 grid grid-cols-5 gap-2">
              {Array.from({ length: 20 }).map((_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-1.5 rounded-full bg-[#F4B400]/60"
                />
              ))}
            </div>
          </div>

          {/* =================================================
                RIGHT - CONTENT
            ================================================= */}
          <div className="lg:pl-3">
            {/* Small Heading */}
            <div className="flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                About Our School
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              Empowering Young Minds to
              <span className="text-[#F4B400]"> Learn, Grow & Excel</span>
            </h2>

            {/* Intro */}
            <p className="mt-6 text-base leading-7 text-gray-600">
              Excellence International School is committed to creating a
              nurturing and inspiring learning environment where every child is
              encouraged to discover their strengths, explore new ideas and
              develop a lifelong love for learning.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Through a balanced approach to academics, creativity, values and
              personal development, we help students build the knowledge,
              confidence and character they need for the future.
            </p>

            {/* Highlights */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#F4B400]"
                  />

                  <span className="text-sm font-semibold text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Mini Info Cards */}
            <div className="mt-8 flex flex-wrap gap-4 border-y border-gray-200 py-5">
              <div className="flex items-center gap-3 pr-5 sm:border-r sm:border-gray-200">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123D6A]/10 text-[#123D6A]">
                  <Users size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#123D6A]">Student First</p>
                  <p className="text-xs text-gray-500">Learning Approach</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4B400]/15 text-[#D49C00]">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="font-bold text-[#123D6A]">Beyond Academics</p>
                  <p className="text-xs text-gray-500">Overall Development</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="/about-us"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D6A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#123D6A]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2F53]"
              >
                Discover Our Story
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
