import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  Menu, X, ChevronDown, ChevronRight, Phone, Sparkles,
  Briefcase, Landmark, PiggyBank, Info, BookOpen, CheckCircle2, Calculator,
} from "lucide-react";

import { useConsultation } from "../context/ConsultationContext";
import Logo from "./Logo";

const schemeItems = [
  { to: "/scheme", label: "All Schemes", isFeatured: true },
  { to: "/scheme/cgtmse", label: "CGTMSE Scheme" },
  { to: "/scheme/pmegp", label: "PMEGP Scheme" },
  { to: "/scheme/mudra", label: "MUDRA Loan (PMMY)" },
  { to: "/scheme/stand-up", label: "Stand-Up India" },
  { to: "/scheme/startup-india", label: "Startup India Seed Fund" },
  { to: "/scheme/pm-fme", label: "PM-FME Scheme" },
  { to: "/scheme/ahidf", label: "AHIDF Scheme" },
  { to: "/scheme/birac", label: "BIRAC BIG Grant" },
  { to: "/scheme/rkvy-raftaar", label: "RKVY-RAFTAAR" },
  { to: "/scheme/naiff", label: "NAIFF Scheme" },
  { to: "/scheme/cgss", label: "CGSS Guarantee" },
  { to: "/loans", label: "Loans", isEndLink: true },
];

const navLinks = [
  // { to: "/", label: "Home", icon: Home },
  { to: "/services", label: "Services", icon: Briefcase },
  {
    id: "schemes",
    isDropdown: true,
    to: "/scheme",
    label: "Schemes",
    icon: Landmark,
    items: schemeItems,
  },
  // { to: "/loans", label: "Loans", icon: PiggyBank },
  {
    id: "resources",
    isDropdown: true,
    label: "Resources",
    icon: BookOpen,
    items: [
      { to: "/blogs", label: "Blogs" },
      { to: "/newsletter", label: "Newsletter" },
      { to: "/careers", label: "Careers" },
    ],
  },
  { to: "/about", label: "About Us", icon: Info },
  // { to: "/careers", label: "Careers", icon: Briefcase },
  { to: "/contact", label: "Contact", icon: Phone },
  { to: "/emi-calculator", label: "EMI Calculator", icon: Calculator, isOutlineButton: true },
  { to: "/check-eligibility", label: "Check Eligibility", icon: CheckCircle2, isHighlight: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState({
    resources: true,
    schemes: false,
  });

  const navRef = useRef(null);
  const timeoutRef = useRef(null);
  const keepDrawerOpenRef = useRef(false);

  const { pathname } = useLocation();
  const { openConsultationModal } = useConsultation();

  const isResourceActive =
    pathname.startsWith("/blog") ||
    pathname === "/newsletter" ||
    pathname === "/resources" ||
    pathname === "/blogs" ||
    pathname === "/careers";

  const isSchemeActive =
    pathname.startsWith("/scheme") ||
    pathname === "/loans";

  // Scroll shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus after route change
  useEffect(() => {
    // Keep the mobile drawer open when a Schemes/Resources heading opened the page
    if (keepDrawerOpenRef.current) keepDrawerOpenRef.current = false;
    else setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Desktop hover handlers (Schemes & Resources dropdowns)
  const handleDropdownEnter = (id) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(id);
  };

  const handleDropdownLeave = (id) => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown((current) => (current === id ? null : current));
    }, 180);
  };

  const toggleMobileSection = (id) => {
    setMobileAccordion((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Mobile heading tap: open its page and expand its list
  const handleMobileHeading = ({ id, to }) => {
    keepDrawerOpenRef.current = pathname !== to;
    setMobileAccordion((prev) => ({ ...prev, [id]: true }));
  };

  const isSubItemActive = (to) => {
    if (to === "/blogs") {
      return pathname.startsWith("/blog") || pathname === "/blogs";
    }
    return pathname === to;
  };

  const handleConsultation = (source) => openConsultationModal(source);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"
        }`}
    >
      <div className="w-full mx-auto">

        {/*  DESKTOP NAVBAR  */}
        <div className="hidden lg:grid grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">

          {/* Logo — spans both rows */}
          <div className="row-span-2 flex items-center justify-start bg-white py-3 pr-4 pl-6">
            <Logo variant="light" size="md" className="shrink-0" />
          </div>

          {/* Top utility strip */}
          <div
            className="relative flex items-center justify-between min-h-[40px] pl-10 pr-2 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgb(9, 30, 66) 0%, rgb(14, 45, 99) 45%, rgb(7, 23, 51) 100%)",
              clipPath: "polygon(2.5% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <div className="flex items-center gap-2 pl-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[10px] font-semibold tracking-[1.4px] text-orange-500 uppercase">
                Pan-India Business Support
              </span>
            </div>

            <div className="flex items-center gap-5 pr-5">
              <a
                href="tel:+919319013789"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white text-xs font-medium transition-colors"
              >
                <Phone size={13} />+91 93190 13789
              </a>
              <span className="h-4 w-px bg-white/30" />
              {/* <button
                type="button"
                onClick={() => handleConsultation("Navbar Consultation")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#083F9B] shadow-sm transition-all duration-200 hover:bg-[#F1F7FD] hover:shadow-md cursor-pointer"
              >
                <Sparkles size={13} className="text-[#F65408]" />
                Book a Consultation
              </button> */}
            </div>
          </div>

          {/* Main desktop navigation */}
          <nav
            ref={navRef}
            className="flex items-center justify-end gap-1 min-h-[67px] bg-white pl-3 pr-5"
          >
            {navLinks.map((item) => {
              if (item.isDropdown) {
                const isThisOpen = openDropdown === item.id;
                const isTriggerActive =
                  item.id === "schemes" ? isSchemeActive : isResourceActive;

                const Trigger = item.to ? Link : "button";

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleDropdownEnter(item.id)}
                    onMouseLeave={() => handleDropdownLeave(item.id)}
                    onFocus={() => handleDropdownEnter(item.id)}
                  >
                    <Trigger
                      {...(item.to ? { to: item.to } : { type: "button", onClick: () => setOpenDropdown(item.id) })}
                      aria-expanded={isThisOpen}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${isTriggerActive || isThisOpen
                        ? "text-[#F65408]"
                        : "text-[#52647A] hover:text-[#0961C8] hover:bg-[#F7F9FC]"
                        }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isThisOpen ? "rotate-180" : ""}`}
                      />
                    </Trigger>

                    {isThisOpen && item.id === "schemes" && (
                      <div className="absolute top-full left-0 pt-2 w-[430px] z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-[#E8EDF4] p-2 grid grid-cols-2 gap-1">
                          {item.items.map((subItem) => {
                            const isSubActive = isSubItemActive(subItem.to);
                            if (subItem.isFeatured) {
                              return (
                                <Link
                                  key={subItem.to}
                                  to={subItem.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`col-span-2 flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-bold border-b border-[#E8EDF4] mb-1 transition-colors ${isSubActive
                                    ? "text-[#F65408]"
                                    : "text-[#101E36] hover:text-[#083F9B] hover:bg-[#F7F9FC]"
                                    }`}
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <Landmark size={14} className="text-[#0961C8]" />
                                    {subItem.label}
                                  </span>
                                  <ChevronRight size={14} className="text-[#718096]" />
                                </Link>
                              );
                            }

                            if (subItem.isEndLink) {
                              return (
                                <Link
                                  key={subItem.to}
                                  to={subItem.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`col-span-2 flex items-center justify-between px-3.5 py-2.5 mt-1 pt-2.5 border-t border-[#E8EDF4] rounded-lg text-xs font-bold transition-colors ${isSubActive
                                    ? "text-[#F65408]"
                                    : "text-[#101E36] hover:text-[#083F9B] hover:bg-[#F7F9FC]"
                                    }`}
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <PiggyBank size={14} className="text-[#F65408]" />
                                    {subItem.label}
                                  </span>
                                  <ChevronRight size={14} className="text-[#718096]" />
                                </Link>
                              );
                            }

                            return (
                              <Link
                                key={subItem.to}
                                to={subItem.to}
                                onClick={() => setOpenDropdown(null)}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${isSubActive
                                  ? "text-[#F65408]"
                                  : "text-[#52647A] hover:text-[#083F9B] hover:bg-[#F7F9FC]"
                                  }`}
                              >
                                {subItem.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {isThisOpen && item.id === "resources" && (
                      <div className="absolute top-full left-0 pt-2 min-w-[175px] z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-[#E8EDF4] p-1.5 flex flex-col gap-1">
                          {item.items.map((subItem) => {
                            const isSubActive = isSubItemActive(subItem.to);
                            return (
                              <Link
                                key={subItem.to}
                                to={subItem.to}
                                onClick={() => setOpenDropdown(null)}
                                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${isSubActive
                                  ? "text-[#F65408]"
                                  : "text-[#52647A] hover:text-[#083F9B] hover:bg-[#F7F9FC]"
                                  }`}
                              >
                                {subItem.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    item.isHighlight
                      ? `ml-1.5 relative isolate overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap text-white border border-[#EA580C] bg-gradient-to-r from-[#EA580C] to-[#F97316] shadow-sm transition-colors duration-500 before:content-[''] before:absolute before:inset-0 before:z-0 before:scale-x-0 before:origin-left before:bg-gradient-to-r before:from-[#C94308] before:to-[#9F3106] before:transition-transform before:duration-500 before:ease-in-out hover:before:scale-x-100`
                      : item.isOutlineButton
                        ? `ml-1 relative isolate overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap border border-[#DCEBFA] bg-[#F1F7FD] text-[#083F9B] transition-colors duration-500 before:content-[''] before:absolute before:inset-0 before:z-0 before:scale-x-0 before:origin-left before:bg-gradient-to-r before:from-[#083F9B] before:to-[#071D42] before:transition-transform before:duration-500 before:ease-in-out hover:before:scale-x-100 hover:text-white hover:border-[#083F9B] ${isActive ? "bg-[#0961C8] text-white border-[#0961C8]" : ""
                        }`
                        : `px-3 py-2 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-all duration-200 ${isActive
                          ? "text-[#F65408]"
                          : "text-[#52647A] hover:text-[#FF991C] hover:bg-[#F7F9FC]"
                        }`
                  }
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.isHighlight && <CheckCircle2 size={14} />}
                    {item.isOutlineButton && <Calculator size={14} />}
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* ── MOBILE HEADER ── */}
        <div className="flex items-center justify-between gap-2 py-2.5 lg:hidden px-4">
          <Logo variant="light" size="md" className="shrink-0" />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* <button
              type="button"
              onClick={() => handleConsultation("Mobile Quick Consult")}
              className="px-2.5 sm:px-3.5 py-2 rounded-full bg-[#0961C8] text-white text-[11px] sm:text-xs font-bold shadow-sm flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors hover:bg-[#083F9B] whitespace-nowrap"
            >
              <Sparkles size={12} className="text-white shrink-0" />
              <span>Book a Consultation</span>
            </button> */}

            <button
              type="button"
              className="p-2 rounded-xl text-[#101E36] bg-[#F7F9FC] hover:bg-[#E8EDF4] border border-[#E8EDF4] transition-colors cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={open}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE DRAWER ── */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[#E8EDF4] px-5 py-5 space-y-2 shadow-xl max-h-[85vh] overflow-y-auto">
          <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest px-3 mb-3">
            Navigation
          </p>

          {navLinks.map((item) => {
            // Dropdown accordions (Govt. Schemes & Resources)
            if (item.isDropdown) {
              const Icon = item.icon;
              const isSectionOpen = !!mobileAccordion[item.id];
              const isSectionActive =
                item.id === "schemes" ? isSchemeActive : isResourceActive;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#E8EDF4] overflow-hidden bg-[#F7F9FC]"
                >
                  {item.to ? (
                    <div
                      className={`flex items-stretch text-sm font-semibold transition-all ${isSectionActive ? "text-[#F65408]" : "text-[#52647A]"
                        }`}
                    >
                      <Link
                        to={item.to}
                        onClick={() => handleMobileHeading(item)}
                        className="flex-1 flex items-center gap-3 pl-4 py-3.5"
                      >
                        <Icon size={17} className={isSectionActive ? "text-[#F65408]" : "text-[#0961C8]"} />
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleMobileSection(item.id)}
                        aria-expanded={isSectionOpen}
                        aria-label={`Toggle ${item.label} menu`}
                        className="px-4 cursor-pointer"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${isSectionOpen ? "rotate-180 text-[#0961C8]" : "text-[#718096]"
                            }`}
                        />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleMobileSection(item.id)}
                      aria-expanded={isSectionOpen}
                      className={`w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold transition-all cursor-pointer ${isSectionActive ? "text-[#F65408]" : "text-[#52647A]"
                        }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={17} className={isSectionActive ? "text-[#F65408]" : "text-[#0961C8]"} />
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${isSectionOpen ? "rotate-180 text-[#0961C8]" : "text-[#718096]"
                          }`}
                      />
                    </button>
                  )}

                  {isSectionOpen && (
                    <div className="bg-white border-t border-[#E8EDF4] px-3 py-2 space-y-1">
                      {item.items.map((subItem) => {
                        const isSubActive = isSubItemActive(subItem.to);
                        return (
                          <Link
                            key={subItem.to}
                            to={subItem.to}
                            onClick={() => setOpen(false)}
                            className={`block px-3 py-2.5 rounded-lg text-xs transition-all ${subItem.isFeatured || subItem.isEndLink ? "font-bold" : "font-semibold"
                              } ${subItem.isEndLink ? "border-t border-[#E8EDF4] mt-1 pt-2.5" : ""} ${isSubActive
                                ? "text-[#F65408]"
                                : "text-[#52647A] hover:bg-[#F7F9FC]"
                              }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Regular + highlight links
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  item.isHighlight
                    ? `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm`
                    : item.isOutlineButton
                      ? `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all border ${isActive
                        ? "bg-[#0961C8] text-white border-[#0961C8] shadow-sm"
                        : "bg-[#F1F7FD] text-[#083F9B] border-[#DCEBFA]"
                      }`
                      : `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${isActive
                        ? "text-[#F65408]"
                        : "text-[#52647A] hover:bg-[#F7F9FC]"
                      }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={17}
                    className={item.isHighlight ? "text-white" : pathname === item.to ? "text-[#F65408]" : "text-[#718096]"}
                  />
                  <span>{item.label}</span>
                </div>
                <ChevronRight
                  size={15}
                  className={item.isHighlight ? "text-white" : "text-[#94A3B8]"}
                />
              </NavLink>
            );
          })}

          {/* Mobile footer actions */}
          <div className="pt-4 mt-3 border-t border-[#E8EDF4] flex flex-col gap-2">
            <a
              href="tel:+919319013789"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F7F9FC] hover:bg-[#F1F7FD] text-[#101E36] text-sm font-bold border border-[#E8EDF4] transition-colors"
            >
              <Phone size={16} className="text-[#0961C8]" />
              +91 93190 13789
            </a>
            {/* <button
              type="button"
              onClick={() => {
                setOpen(false);
                handleConsultation("Mobile Navigation");
              }}
              className="w-full py-3 rounded-xl bg-[#0961C8] hover:bg-[#083F9B] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles size={15} className="text-white" />
              Book a Consultation
            </button> */}
          </div>
        </div>
      )}
    </header>
  );
}