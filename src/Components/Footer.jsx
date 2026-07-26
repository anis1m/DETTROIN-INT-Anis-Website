import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#092B4D] text-white">
      {/* =====================================================
            MAIN FOOTER
        ====================================================== */}

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* =================================================
                SCHOOL INFORMATION
            ================================================= */}

          <div className="sm:col-span-2 lg:col-span-4 lg:pr-10">
            {/* Logo */}

            <a href="/" className="inline-block">
              <img
                src={`${import.meta.env.BASE_URL}images/footer-logo.jpg`}
                alt="Excellence International School"
                className="h-20 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Excellence International School is committed to providing a
              nurturing learning environment where students develop knowledge,
              confidence, creativity and strong values for the future.
            </p>

            {/* Social Icons */}

            <div className="mt-6 flex items-center gap-3">
              <SocialLink
                href="#"
                label="Facebook"
                icon={<FaFacebookF size={15} />}
              />

              <SocialLink
                href="#"
                label="Instagram"
                icon={<FaInstagram size={17} />}
              />

              <SocialLink
                href="#"
                label="YouTube"
                icon={<FaYoutube size={18} />}
              />
            </div>
          </div>

          {/* =================================================
                QUICK LINKS
            ================================================= */}

          <FooterColumn title="Quick Links">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/about-us">About Us</FooterLink>
            <FooterLink href="/facilities">Facilities</FooterLink>
            <FooterLink href="/gallery">Gallery</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/contact-us">Contact Us</FooterLink>
          </FooterColumn>

          {/* =================================================
                ACADEMICS
            ================================================= */}

          <FooterColumn title="Academics">
            <FooterLink href="/pre-primary">Pre-Primary</FooterLink>

            <FooterLink href="/primary-school">Primary School</FooterLink>

            <FooterLink href="/middle-school">Middle School</FooterLink>

            <FooterLink href="/daycare">Daycare</FooterLink>
          </FooterColumn>

          {/* =================================================
                ADMISSIONS
            ================================================= */}

          <FooterColumn title="Admissions">
            <FooterLink href="/admission-enquiry">Admission Enquiry</FooterLink>

            <FooterLink href="/admission-procedure">
              Admission Procedure
            </FooterLink>

            <FooterLink href="/contact-us">Campus Visit</FooterLink>

            <FooterLink href="/admission-enquiry">Apply Now</FooterLink>
          </FooterColumn>

          {/* =================================================
                CONTACT
            ================================================= */}

          <div className="sm:col-span-2 lg:col-span-3">
            <FooterTitle>Get in Touch</FooterTitle>

            <div className="mt-6 space-y-5">
              {/* Address */}

              <div className="flex items-start gap-3">
                <ContactIcon>
                  <MapPin size={18} />
                </ContactIcon>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F4B400]">
                    Our Campus
                  </p>

                  <p className="mt-1 text-sm leading-6 text-white/65">
                    Excellence International School
                    <br />
                    Aligarh, Uttar Pradesh
                  </p>
                </div>
              </div>

              {/* Phone */}

              <div className="flex items-start gap-3">
                <ContactIcon>
                  <Phone size={17} />
                </ContactIcon>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F4B400]">
                    Call Us
                  </p>

                  <a
                    href="tel:+917055582117"
                    className="mt-1 block text-sm text-white/65 transition hover:text-[#F4B400]"
                  >
                    +91 7055582117
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="flex items-start gap-3">
                <ContactIcon>
                  <Mail size={17} />
                </ContactIcon>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F4B400]">
                    Email Us
                  </p>

                  <a
                    href="mailto:info@excellenceinternationalschool.com"
                    className="mt-1 block break-all text-sm text-white/65 transition hover:text-[#F4B400]"
                  >
                    info@excellenceinternationalschool.com
                  </a>
                </div>
              </div>

              {/* Timing */}

              <div className="flex items-start gap-3">
                <ContactIcon>
                  <Clock size={17} />
                </ContactIcon>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F4B400]">
                    School Hours
                  </p>

                  <p className="mt-1 text-sm text-white/65">
                    Contact school for timings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
              ADMISSION STRIP
          ====================================================== */}

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05]">
          <div className="flex flex-col gap-5 px-6 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                Admissions Open 2026–27
              </p>

              <h3 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
                Give your child an excellent start.
              </h3>

              <p className="mt-1 text-sm text-white/50">
                Connect with our admission team to learn more about the
                admission process.
              </p>
            </div>

            <a
              href="/admission-enquiry"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F4B400] px-6 py-3.5 text-sm font-bold text-[#123D6A] transition-all duration-300 hover:bg-[#ffc21a]"
            >
              Enquire Now
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>

      {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

      <div className="border-t border-white/10 bg-[#072540]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-xs text-white/45 sm:text-sm">
            © {new Date().getFullYear()} Excellence International School. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/45 sm:text-sm">
            <a
              href="/privacy-policy"
              className="transition hover:text-[#F4B400]"
            >
              Privacy Policy
            </a>

            <span className="hidden h-3 w-px bg-white/20 sm:block" />

            <a href="/terms" className="transition hover:text-[#F4B400]">
              Terms & Conditions
            </a>

            <span className="hidden h-3 w-px bg-white/20 sm:block" />

            <a href="/contact-us" className="transition hover:text-[#F4B400]">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
     FOOTER COLUMN
  ========================================================= */

function FooterColumn({ title, children }) {
  return (
    <div className="lg:col-span-2">
      <FooterTitle>{title}</FooterTitle>

      <div className="mt-6 space-y-3">{children}</div>
    </div>
  );
}

/* =========================================================
     FOOTER TITLE
  ========================================================= */

function FooterTitle({ children }) {
  return (
    <div>
      <h3 className="text-base font-extrabold text-white">{children}</h3>

      <div className="mt-3 flex items-center gap-1">
        <span className="h-[2px] w-7 rounded-full bg-[#F4B400]" />
        <span className="h-[2px] w-1.5 rounded-full bg-[#F4B400]" />
      </div>
    </div>
  );
}

/* =========================================================
     FOOTER LINK
  ========================================================= */

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group flex w-fit items-center gap-1.5 text-sm text-white/60 transition-all duration-200 hover:translate-x-1 hover:text-[#F4B400]"
    >
      <ChevronRight
        size={14}
        className="text-[#F4B400]/60 transition group-hover:text-[#F4B400]"
      />

      {children}
    </a>
  );
}

/* =========================================================
     SOCIAL ICON
  ========================================================= */

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F4B400] hover:bg-[#F4B400] hover:text-[#123D6A]"
    >
      {icon}
    </a>
  );
}

/* =========================================================
     CONTACT ICON
  ========================================================= */

function ContactIcon({ children }) {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4B400]/10 text-[#F4B400]">
      {children}
    </div>
  );
}
