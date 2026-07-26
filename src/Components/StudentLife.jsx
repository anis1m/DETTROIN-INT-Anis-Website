import {
  ArrowRight,
  Trophy,
  Palette,
  Music,
  Users,
  PartyPopper,
  MapPinned,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    title: "Sports & Fitness",
    description:
      "Encouraging teamwork, discipline and healthy competition through sports and physical activities.",
    image: `${import.meta.env.BASE_URL}images/student-life/sports.jpg`,
    icon: Trophy,
    href: "/student-life/sports",
  },
  {
    title: "Art & Creativity",
    description:
      "Giving students opportunities to express ideas, imagination and creativity through visual arts.",
    image: `${import.meta.env.BASE_URL}images/student-life/art.jpg`,
    icon: Palette,
    href: "/student-life/art",
  },
  {
    title: "Music & Dance",
    description:
      "Building confidence and creative expression through music, rhythm, dance and performances.",
    image: `${import.meta.env.BASE_URL}images/student-life/music-dance.jpg`,
    icon: Music,
    href: "/student-life/music-dance",
  },
  {
    title: "Clubs & Activities",
    description:
      "Engaging activities that help students discover interests, collaborate and develop new skills.",
    image: `${import.meta.env.BASE_URL}images/student-life/activities.jpg`,
    icon: Users,
    href: "/student-life/activities",
  },
  {
    title: "Events & Celebrations",
    description:
      "Creating memorable experiences through school events, celebrations, competitions and performances.",
    image: `${import.meta.env.BASE_URL}images/student-life/events.jpg`,
    icon: PartyPopper,
    href: "/student-life/events",
  },
  {
    title: "Educational Trips",
    description:
      "Extending learning beyond the classroom through meaningful visits, excursions and real-world experiences.",
    image: `${import.meta.env.BASE_URL}images/student-life/trips.jpg`,
    icon: MapPinned,
    href: "/student-life/trips",
  },
];

export default function StudentLife() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Background Decoration */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}

        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F4B400]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Student Life
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#123D6A] sm:text-4xl lg:text-[42px]">
              Learning Goes
              <span className="text-[#F4B400]"> Beyond the Classroom</span>
            </h2>
          </div>

          <div className="lg:pl-10">
            <p className="max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              School life is about more than academics. Our students have
              opportunities to explore their interests, discover new talents,
              build friendships and develop confidence through meaningful
              experiences.
            </p>
          </div>
        </div>

        {/* ================= FEATURED SECTION ================= */}

        <div className="mt-12 grid overflow-hidden rounded-[28px] bg-[#123D6A] lg:grid-cols-2">
          {/* Image */}

          <div className="relative min-h-[350px] overflow-hidden lg:min-h-[480px]">
            <img
              src={`${
                import.meta.env.BASE_URL
              }images/student-life/student-life-main.jpg`}
              alt="Student life at Excellence International School"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#123D6A]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#123D6A]/20" />

            {/* Badge */}

            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
              <Sparkles size={15} className="text-[#F4B400]" />
              Explore • Discover • Grow
            </div>
          </div>

          {/* Content */}

          <div className="relative flex items-center p-7 sm:p-10 lg:p-12">
            {/* Decoration */}

            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#F4B400]/10" />

            <div className="relative">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Beyond Academics
              </span>

              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Discover Interests.
                <br />
                Build Confidence.
                <br />
                <span className="text-[#F4B400]">Create Memories.</span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                From sports and creative arts to school events and educational
                experiences, students are encouraged to participate, explore
                their potential and enjoy every part of school life.
              </p>

              <a
                href="/student-life"
                className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
              >
                Explore Student Life
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* ================= ACTIVITIES ================= */}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <a
                key={activity.title}
                href={activity.href}
                className="group relative min-h-[330px] overflow-hidden rounded-[22px]"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#082847]/95 via-[#082847]/40 to-transparent" />

                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
                  <Icon size={23} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-3 h-[2px] w-8 bg-[#F4B400] transition-all duration-300 group-hover:w-14" />

                  <h3 className="text-xl font-extrabold text-white">
                    {activity.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {activity.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#F4B400]">
                    Discover More
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#F8FAFC] px-6 py-7 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4B400]/15 text-[#D49C00] sm:flex">
              <Sparkles size={24} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#123D6A]">
                Experience life at Excellence
              </h3>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500">
                Visit our campus to discover the learning environment,
                activities and experiences available to our students.
              </p>
            </div>
          </div>

          <a
            href="/gallery"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#123D6A] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2F53]"
          >
            View School Gallery
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
