import {
  ArrowRight,
  CalendarDays,
  Phone,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export default function AdmissionCTA() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[30px] bg-[#123D6A]">
          {/* Background Image */}
          <img
            src={`${import.meta.env.BASE_URL}images/admission-cta.jpg`}
            alt="Excellence International School"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Strong readable overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#092B4D]/95 via-[#092B4D]/80 to-[#092B4D]/35" />

          {/* Decorative Circle */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[50px] border-[#F4B400]/10" />

          {/* ================= MAIN CONTENT ================= */}

          <div className="relative grid min-h-[520px] items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.35fr_0.65fr] lg:px-14 lg:py-16">
            {/* ================= LEFT ================= */}

            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#123D6A]/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                <GraduationCap size={16} className="text-[#F4B400]" />
                Admissions Open 2026–27
              </div>

              {/* Heading */}
              <h2 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Give Your Child the
                <span className="block text-[#F4B400]">
                  Right Start for the Future.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Join Excellence International School and give your child a
                nurturing environment where learning, creativity, confidence and
                character grow together.
              </p>

              {/* Benefits */}
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Benefit text="Quality Education" />
                <Benefit text="Safe Environment" />
                <Benefit text="Holistic Development" />
              </div>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/admission-enquiry"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
                >
                  Apply for Admission
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#123D6A]"
                >
                  <CalendarDays size={18} />
                  Book Campus Visit
                </a>
              </div>
            </div>

            {/* ================= RIGHT CONTACT CARD ================= */}

            <div className="hidden lg:flex lg:justify-end">
              <div className="w-full max-w-[310px] rounded-[24px] border border-white/20 bg-[#092B4D]/80 p-7 shadow-2xl backdrop-blur-md">
                {/* Phone Icon */}
                <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#F4B400] p-3 text-[#123D6A]">
                  <Phone size={24} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                  Need Help?
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-white">
                  Talk to Our Admission Team
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/65">
                  Have questions about admissions, programs or campus visits?
                  Our team will be happy to assist you.
                </p>

                {/* Divider */}
                <div className="my-5 h-px bg-white/10" />

                {/* Phone Number */}
                <p className="text-xs text-white/50">Call us today</p>

                <a
                  href="tel:+917055582117"
                  className="mt-1 block text-xl font-extrabold text-white transition hover:text-[#F4B400]"
                >
                  +91 7055582117
                </a>

                {/* Call Button */}
                <a
                  href="tel:+917055582117"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-[#F4B400] hover:text-[#123D6A]"
                >
                  <Phone size={16} />
                  Call Admission Team
                </a>
              </div>
            </div>
          </div>

          {/* ================= MOBILE CONTACT ================= */}

          <div className="relative border-t border-white/10 bg-[#092B4D]/80 px-6 py-5 backdrop-blur-md lg:hidden">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4B400] text-[#123D6A]">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-xs text-white/50">
                    Have admission questions?
                  </p>

                  <p className="font-bold text-white">+91 7055582117</p>
                </div>
              </div>

              <a
                href="tel:+917055582117"
                className="rounded-lg bg-white/10 px-5 py-2.5 text-center text-sm font-bold text-white"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefit({ text }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-white">
      <CheckCircle2 size={17} className="shrink-0 text-[#F4B400]" />

      {text}
    </div>
  );
}
