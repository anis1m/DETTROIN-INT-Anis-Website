import { useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

export default function AdmissionEnquiry() {
  const [formData, setFormData] = useState({
    session: "2026-2027",
    name: "",
    email: "",
    phone: "",
    grade: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Call your API here
  };

  return (
    <main className="bg-white">
      {/* =====================================================
          HERO / ENQUIRY SECTION
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F8FAFC]">
        {/* Background decoration */}
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#123D6A]/5 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#F4B400]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div>
              {/* Label */}
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F4B400]" />

                <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#D89F00]">
                  Admissions 2026–27
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#123D6A] sm:text-5xl lg:text-[54px]">
                Begin Your Child's
                <span className="block text-[#F4B400]">
                  Journey to Excellence.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 lg:text-lg">
                Discover a learning environment where academic excellence,
                creativity, confidence and strong values come together to help
                every child reach their potential.
              </p>

              {/* Benefits */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Benefit
                  icon={BookOpenCheck}
                  title="Quality Education"
                  description="Strong academic foundations"
                />

                <Benefit
                  icon={ShieldCheck}
                  title="Safe Environment"
                  description="Caring & secure campus"
                />

                <Benefit
                  icon={Sparkles}
                  title="Holistic Learning"
                  description="Beyond classroom education"
                />

                <Benefit
                  icon={GraduationCap}
                  title="Experienced Faculty"
                  description="Dedicated student guidance"
                />
              </div>

              {/* Divider */}
              <div className="my-8 h-px max-w-2xl bg-gray-200" />

              {/* Contact Options */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                <a
                  href="tel:+917055582117"
                  className="group flex items-center gap-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D6A] text-white transition group-hover:bg-[#F4B400] group-hover:text-[#123D6A]">
                    <Phone size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Admission Helpline</p>

                    <p className="mt-0.5 font-bold text-[#123D6A]">
                      +91 7055582117
                    </p>
                  </div>
                </a>

                <a href="/contact-us" className="group flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4B400]/15 text-[#D89F00]">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Want to visit?</p>

                    <p className="mt-0.5 font-bold text-[#123D6A]">
                      Schedule Campus Visit
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* =================================================
                FORM
            ================================================= */}

            <div className="relative">
              {/* Decoration behind form */}
              <div className="absolute -right-5 -top-5 hidden h-full w-full rounded-[28px] border-2 border-[#F4B400]/20 lg:block" />

              <div className="relative overflow-hidden rounded-[26px] bg-white shadow-[0_20px_60px_rgba(18,61,106,0.14)]">
                {/* Form Header */}
                <div className="relative overflow-hidden bg-[#123D6A] px-6 py-7 sm:px-8">
                  <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#F4B400]/10" />

                  <div className="relative flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4B400] text-[#123D6A]">
                      <GraduationCap size={25} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#F4B400]">
                        Admissions Open
                      </p>

                      <h2 className="mt-1 text-2xl font-extrabold text-white">
                        Quick Enquiry
                      </h2>
                    </div>
                  </div>

                  <p className="relative mt-4 text-sm text-white/60">
                    Fill in your details and our admission team will get in
                    touch with you.
                  </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
                  {/* Session + Grade */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormGroup label="Academic Session">
                      <select
                        name="session"
                        value={formData.session}
                        onChange={handleChange}
                        className={inputStyle}
                      >
                        <option value="2026-2027">2026–2027</option>

                        <option value="2027-2028">2027–2028</option>
                      </select>
                    </FormGroup>

                    <FormGroup label="Applying For">
                      <select
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      >
                        <option value="">Select Grade</option>

                        <option value="pre-primary">Pre-Primary</option>

                        <option value="primary">Primary School</option>

                        <option value="middle">Middle School</option>

                        <option value="daycare">Daycare</option>
                      </select>
                    </FormGroup>
                  </div>

                  {/* Name */}
                  <FormGroup label="Parent / Guardian Name">
                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`${inputStyle} pl-11`}
                        required
                      />
                    </div>
                  </FormGroup>

                  {/* Phone + Email */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormGroup label="Phone Number">
                      <div className="relative">
                        <Phone
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Phone number"
                          className={`${inputStyle} pl-11`}
                          required
                        />
                      </div>
                    </FormGroup>

                    <FormGroup label="Email Address">
                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email address"
                          className={`${inputStyle} pl-11`}
                        />
                      </div>
                    </FormGroup>
                  </div>

                  {/* Message */}
                  <FormGroup label="Message">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us anything you'd like to know..."
                      className={`${inputStyle} resize-none`}
                    />
                  </FormGroup>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4B400] px-6 py-4 text-sm font-extrabold text-[#123D6A] shadow-lg shadow-[#F4B400]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffc21a]"
                  >
                    Submit Admission Enquiry
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  {/* Privacy message */}
                  <div className="flex items-start justify-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-green-600"
                    />

                    <p className="text-center text-xs leading-5 text-gray-400">
                      Your information will only be used to respond to your
                      admission enquiry.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          NEXT STEPS
      ====================================================== */}

      <AdmissionSteps />
    </main>
  );
}

/* =========================================================
   BENEFIT
========================================================= */

function Benefit({ icon: Icon, title, description }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123D6A]/7 text-[#123D6A]">
        <Icon size={21} />
      </div>

      <div>
        <p className="text-sm font-bold text-[#123D6A]">{title}</p>

        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
}

/* =========================================================
   FORM GROUP
========================================================= */

function FormGroup({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold text-[#123D6A]">
        {label}
      </label>

      {children}
    </div>
  );
}

const inputStyle =
  "w-full rounded-xl border border-gray-200 bg-[#F8FAFC] px-4 py-3.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#F4B400] focus:bg-white focus:ring-4 focus:ring-[#F4B400]/10";

/* =========================================================
   ADMISSION STEPS
========================================================= */

function AdmissionSteps() {
  const steps = [
    {
      number: "01",
      title: "Submit Enquiry",
      description: "Share a few details about your child.",
    },
    {
      number: "02",
      title: "Connect With Us",
      description: "Our admission team will contact you.",
    },
    {
      number: "03",
      title: "Visit the Campus",
      description: "Experience our learning environment.",
    },
    {
      number: "04",
      title: "Complete Admission",
      description: "Complete the required admission formalities.",
    },
  ];

  return (
    <section className="border-t border-gray-100 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B400]">
            Simple Admission Process
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#123D6A]">
            Your Journey Starts Here
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-gray-100 bg-[#F8FAFC] p-5"
            >
              <span className="text-xs font-black text-[#F4B400]">
                STEP {step.number}
              </span>

              <h3 className="mt-3 font-bold text-[#123D6A]">{step.title}</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <ArrowRight
                  size={18}
                  className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-[#F4B400] lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
