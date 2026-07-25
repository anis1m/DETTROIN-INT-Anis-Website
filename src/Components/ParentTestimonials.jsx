import { Quote, Star, ArrowRight, Heart } from "lucide-react";

const testimonials = [
  {
    name: "Parent of Primary Student",
    role: "Excellence International School",
    image: "/images/testimonials/parent-1.jpg",
    rating: 5,
    message:
      "We are very happy with the supportive learning environment at Excellence International School. The teachers are approachable, caring and genuinely focused on our child's overall development.",
  },
  {
    name: "Parent of Middle School Student",
    role: "Excellence International School",
    image: "/images/testimonials/parent-2.jpg",
    rating: 5,
    message:
      "The school provides a wonderful balance between academics and extracurricular activities. We have seen noticeable improvement in our child's confidence and communication skills.",
  },
  {
    name: "Parent of Pre-Primary Student",
    role: "Excellence International School",
    image: "/images/testimonials/parent-3.jpg",
    rating: 5,
    message:
      "The caring atmosphere and attention given to young children made us feel confident about choosing the school. Our child enjoys coming to school and learning every day.",
  },
];

export default function ParentTestimonials() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      {/* Background Decorations */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =========================================
              HEADER
          ========================================== */}

        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Parent Testimonials
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              Trusted by Parents.
              <span className="text-[#F4B400]"> Loved by Students.</span>
            </h2>
          </div>

          <div className="lg:pl-10">
            <p className="max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              The experiences of our families reflect the learning environment,
              care and opportunities we strive to provide for every child at
              Excellence International School.
            </p>
          </div>
        </div>

        {/* =========================================
              TESTIMONIAL CARDS
          ========================================== */}

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              featured={index === 0}
            />
          ))}
        </div>

        {/* =========================================
              BOTTOM CTA
          ========================================== */}

        <div className="relative mt-10 overflow-hidden rounded-[24px] bg-[#123D6A]">
          {/* Decorations */}

          <div className="absolute -right-20 -top-24 h-60 w-60 rounded-full bg-[#F4B400]/10" />

          <div className="absolute -bottom-20 left-20 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative flex flex-col gap-6 px-6 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex items-start gap-4">
              {/* Icon */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4B400] text-[#123D6A]">
                <Heart size={23} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  Become Part of the Excellence Family
                </h3>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-white/65">
                  Discover an environment where your child can learn, explore,
                  build confidence and grow every day.
                </p>
              </div>
            </div>

            <a
              href="/admission-enquiry"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
            >
              Enquire for Admission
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

/* =========================================================
     TESTIMONIAL CARD
  ========================================================= */

function TestimonialCard({ testimonial, featured }) {
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7 ${
        featured
          ? "border-[#123D6A] bg-[#123D6A]"
          : "border-gray-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      }`}
    >
      {/* Large Quote Background */}

      <Quote
        size={100}
        strokeWidth={1}
        className={`absolute -right-3 -top-4 rotate-180 ${
          featured ? "text-white/[0.05]" : "text-[#123D6A]/[0.04]"
        }`}
      />

      {/* Top */}

      <div className="relative flex items-center justify-between">
        {/* Stars */}

        <div className="flex items-center gap-1">
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star
              key={index}
              size={16}
              fill="#F4B400"
              className="text-[#F4B400]"
            />
          ))}
        </div>

        {/* Quote Icon */}

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            featured
              ? "bg-[#F4B400] text-[#123D6A]"
              : "bg-[#123D6A]/10 text-[#123D6A]"
          }`}
        >
          <Quote size={20} fill="currentColor" />
        </div>
      </div>

      {/* Message */}

      <blockquote
        className={`relative mt-6 flex-1 text-sm leading-7 sm:text-[15px] ${
          featured ? "text-white/80" : "text-gray-600"
        }`}
      >
        “{testimonial.message}”
      </blockquote>

      {/* Divider */}

      <div
        className={`my-6 h-px ${featured ? "bg-white/10" : "bg-gray-100"}`}
      />

      {/* Parent */}

      <div className="relative flex items-center gap-3">
        <div
          className={`h-12 w-12 overflow-hidden rounded-full border-2 ${
            featured ? "border-[#F4B400]" : "border-white"
          } shadow-md`}
        >
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h4
            className={`text-sm font-bold ${
              featured ? "text-white" : "text-[#123D6A]"
            }`}
          >
            {testimonial.name}
          </h4>

          <p
            className={`mt-0.5 text-xs ${
              featured ? "text-white/50" : "text-gray-400"
            }`}
          >
            {testimonial.role}
          </p>
        </div>
      </div>

      {/* Bottom Accent */}

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F4B400] transition-all duration-500 group-hover:w-full" />
    </div>
  );
}
