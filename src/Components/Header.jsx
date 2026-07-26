import { useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const toggleMobileDropdown = (menu) => {
    setMobileDropdown((current) => (current === menu ? null : menu));
  };

  return (
    <header className="w-full bg-white">
      {/* ================= TOP BAR ================= */}
      <div className="hidden bg-[#123D6A] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-sm">
          {/* Contact */}
          <div className="flex items-center gap-6">
            <a
              href="tel:+917055582117"
              className="flex items-center gap-2 transition hover:text-yellow-300"
            >
              <Phone size={15} />
              +91 7055582117
            </a>

            <a
              href="mailto:info@excellenceinternationalschool.com"
              className="flex items-center gap-2 transition hover:text-yellow-300"
            >
              <Mail size={15} />
              info@excellenceinternationalschool.com
            </a>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook">
              <FaFacebookF
                size={17}
                className="transition hover:text-yellow-300"
              />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram
                size={17}
                className="transition hover:text-yellow-300"
              />
            </a>

            <a href="#" aria-label="YouTube">
              <FaYoutube
                size={18}
                className="transition hover:text-yellow-300"
              />
            </a>
          </div>
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <a href="/" className="flex shrink-0 items-center">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.jpg`}
              alt="Excellence International School"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden items-center gap-1 lg:flex">
            <NavLink href="/">Home</NavLink>

            <NavLink href="/about-us">About</NavLink>

            {/* Academics */}
            <Dropdown title="Academics">
              <DropdownLink href="/pre-primary">Pre-Primary</DropdownLink>
              <DropdownLink href="/primary-school">Primary School</DropdownLink>
              <DropdownLink href="/middle-school">Middle School</DropdownLink>
              <DropdownLink href="/daycare">Daycare</DropdownLink>
            </Dropdown>

            {/* Admissions */}
            <Dropdown title="Admissions">
              <DropdownLink href="/admission-enquiry">
                Admission Enquiry
              </DropdownLink>

              <DropdownLink href="/admission-procedure">
                Admission Procedure
              </DropdownLink>
            </Dropdown>

            <NavLink href="/facilities">Facilities</NavLink>
            <NavLink href="/gallery">Gallery</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/contact-us">Contact</NavLink>

            {/* Apply Button */}
            <a
              href="/admission-enquiry"
              className="ml-3 rounded-lg bg-[#F4B400] px-5 py-3 text-sm font-bold text-[#123D6A] transition hover:bg-[#dda300]"
            >
              Apply Now
            </a>
          </div>

          {/* ================= MOBILE RIGHT ================= */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="/admission-enquiry"
              className="rounded-md bg-[#F4B400] px-3 py-2 text-xs font-bold text-[#123D6A] sm:px-4 sm:text-sm"
            >
              Apply Now
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-[#123D6A] hover:bg-gray-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white lg:hidden">
            <div className="mx-auto max-w-7xl px-4 py-4">
              <MobileLink href="/">Home</MobileLink>
              <MobileLink href="/about-us">About Us</MobileLink>

              {/* Academics */}
              <MobileDropdownButton
                title="Academics"
                open={mobileDropdown === "academics"}
                onClick={() => toggleMobileDropdown("academics")}
              />

              {mobileDropdown === "academics" && (
                <div className="mb-2 ml-4 border-l-2 border-[#F4B400] pl-4">
                  <MobileSubLink href="/pre-primary">Pre-Primary</MobileSubLink>
                  <MobileSubLink href="/primary-school">
                    Primary School
                  </MobileSubLink>
                  <MobileSubLink href="/middle-school">
                    Middle School
                  </MobileSubLink>
                  <MobileSubLink href="/daycare">Daycare</MobileSubLink>
                </div>
              )}

              {/* Admissions */}
              <MobileDropdownButton
                title="Admissions"
                open={mobileDropdown === "admissions"}
                onClick={() => toggleMobileDropdown("admissions")}
              />

              {mobileDropdown === "admissions" && (
                <div className="mb-2 ml-4 border-l-2 border-[#F4B400] pl-4">
                  <MobileSubLink href="/admission-enquiry">
                    Admission Enquiry
                  </MobileSubLink>

                  <MobileSubLink href="/admission-procedure">
                    Admission Procedure
                  </MobileSubLink>
                </div>
              )}

              <MobileLink href="/facilities">School Facilities</MobileLink>
              <MobileLink href="/gallery">Gallery</MobileLink>
              <MobileLink href="/blog">Blog</MobileLink>
              <MobileLink href="/contact-us">Contact Us</MobileLink>

              {/* Mobile CTA */}
              <a
                href="/admission-enquiry"
                className="mt-4 flex w-full items-center justify-center rounded-lg bg-[#F4B400] px-4 py-3 font-bold text-[#123D6A]"
              >
                Apply for Admission
              </a>

              {/* Mobile Contact */}
              <div className="mt-5 border-t border-gray-100 pt-4">
                <a
                  href="tel:+917055582117"
                  className="flex items-center gap-2 py-2 text-sm text-gray-600"
                >
                  <Phone size={16} className="text-[#123D6A]" />
                  +91 7055582117
                </a>

                <a
                  href="mailto:info@excellenceinternationalschool.com"
                  className="flex items-center gap-2 py-2 text-sm text-gray-600"
                >
                  <Mail size={16} className="text-[#123D6A]" />
                  info@excellenceinternationalschool.com
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

/* =========================================================
   DESKTOP COMPONENTS
========================================================= */

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="rounded-md px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-[#123D6A]"
    >
      {children}
    </a>
  );
}

function Dropdown({ title, children }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 rounded-md px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-[#123D6A]"
      >
        {title}

        <ChevronDown
          size={15}
          className="transition duration-200 group-hover:rotate-180"
        />
      </button>

      {/* Dropdown */}
      <div className="invisible absolute left-0 top-full z-50 min-w-[220px] translate-y-2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
          {children}
        </div>
      </div>
    </div>
  );
}

function DropdownLink({ href, children }) {
  return (
    <a
      href={href}
      className="block border-l-2 border-transparent px-5 py-3 text-sm font-medium text-gray-600 transition hover:border-[#F4B400] hover:bg-blue-50 hover:text-[#123D6A]"
    >
      {children}
    </a>
  );
}

/* =========================================================
   MOBILE COMPONENTS
========================================================= */

function MobileLink({ href, children }) {
  return (
    <a
      href={href}
      className="block border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 transition hover:text-[#123D6A]"
    >
      {children}
    </a>
  );
}

function MobileDropdownButton({ title, open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between border-b border-gray-100 py-3 text-sm font-semibold text-gray-700"
    >
      {title}

      <ChevronDown
        size={17}
        className={`transition duration-200 ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
}

function MobileSubLink({ href, children }) {
  return (
    <a
      href={href}
      className="block py-2.5 text-sm text-gray-600 transition hover:text-[#123D6A]"
    >
      {children}
    </a>
  );
}
