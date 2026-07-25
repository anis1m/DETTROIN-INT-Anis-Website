import {
  GraduationCap,
  ShieldCheck,
  BookOpenCheck,
  HeartHandshake,
} from "lucide-react";

const trustItems = [
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    description:
      "Dedicated educators committed to helping every student succeed.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure Campus",
    description:
      "A secure and caring environment where children can learn confidently.",
  },
  {
    icon: BookOpenCheck,
    title: "Modern Learning",
    description:
      "Engaging teaching methods designed for today's young learners.",
  },
  {
    icon: HeartHandshake,
    title: "Holistic Development",
    description:
      "Building academic ability, creativity, confidence and strong values.",
  },
];

export default function TrustIndicators() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
            Why Parents Trust Us
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#123D6A] sm:text-4xl">
            A Foundation for Lifelong Success
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Creating an environment where students feel supported, inspired and
            encouraged to reach their full potential.
          </p>
        </div>

        {/* Trust Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgb(0,0,0,0.10)]"
              >
                {/* Decorative Circle */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F4B400]/10 transition-all duration-300 group-hover:scale-150" />

                {/* Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123D6A] text-white shadow-md transition-all duration-300 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="relative mt-6 text-lg font-bold text-[#123D6A]">
                  {item.title}
                </h3>

                <p className="relative mt-3 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F4B400] transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
