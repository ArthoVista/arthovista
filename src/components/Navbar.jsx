import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, Phone, Sparkles, Home, Briefcase, Landmark, PiggyBank, Info, BookOpen, CheckCircle2 } from "lucide-react";

import { useConsultation } from "../context/ConsultationContext";
import Logo from "./Logo";

const navLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/government-schemes", label: "Govt. Schemes", icon: Landmark },
  { to: "/loans", label: "Loans", icon: PiggyBank },
  {
    isDropdown: true,
    label: "Resources",
    icon: BookOpen,
    items: [
      { to: "/blogs", label: "Blogs" },
      { to: "/newsletter", label: "Newsletter" },
    ],
  },
  { to: "/about", label: "About Us", icon: Info },
  { to: "/careers", label: "Careers", icon: Briefcase },
  { to: "/contact", label: "Contact", icon: Phone },
  { to: "/check-eligibility", label: "Check Eligibility", icon: CheckCircle2, isHighlight: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(true);

  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  const { pathname } = useLocation();
  const { openConsultationModal } = useConsultation();

  const isResourceActive =
    pathname.startsWith("/blog") ||
    pathname === "/newsletter" ||
    pathname === "/resources" ||
    pathname === "/blogs";

  // Scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menus after route change
  useEffect(() => {
    setOpen(false); setDropdownOpen(false);
  }, [pathname]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Desktop dropdown hover handlers
  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  // Consultation action
  const handleConsultation = (source) => {
    openConsultationModal(source);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300
         ${scrolled ? "shadow-md" : "shadow-sm"
        }`}>
      <div className="w-full mx-auto">
        {/*  DESKTOP NAVBAR  */}
        <div className="hidden lg:grid grid-cols-[250px_minmax(0,1fr)]
         xl:grid-cols-[280px_minmax(0,1fr)]">

          {/* LEFT: LOGO SPANNING BOTH ROWS */}
          <div className="row-span-2 flex items-center justify-start bg-white py-3 pr-4 pl-6">
            <Logo variant="light" size="md" className="shrink-0" />
          </div>

          {/* RIGHT: TOP UTILITY STRIP */}
          <div className="relative flex items-center justify-between min-h-[40px] pl-10 pr-2 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgb(9, 30, 66) 0%, rgb(14, 45, 99) 45%, rgb(7, 23, 51) 100%)",
              clipPath: "polygon(2.5% 0, 100% 0, 100% 100%, 0 100%)",
            }}>

            {/* LEFT SIDE: BUSINESS SUPPORT TEXT */}

            <div className="flex items-center gap-2 pl-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />

              <span className="text-[10px] font-semibold tracking-[1.4px] text-orange-500 uppercase">
                Pan-India Business Support
              </span>
            </div>

            {/* RIGHT SIDE: CONTACT + CTA */}

            <div className="flex items-center gap-5 pr-5">

              <a href="tel:+919899902568"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white text-xs font-medium transition-colors">
                <Phone size={13} />+91 98999 02568</a>

              <span className="h-4 w-px bg-white/30" />

              <button type="button" onClick={() =>
                handleConsultation("Navbar Free Consultation")
              }
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#083F9B] shadow-sm transition-all duration-200 hover:bg-[#F1F7FD] hover:shadow-md cursor-pointer"
              >
                <Sparkles size={13} className="text-[#F65408]" />Free Consultation</button>

            </div>
          </div>

          {/* RIGHT: MAIN NAVIGATION */}

          <nav className="flex items-center justify-end gap-1 min-h-[67px] bg-white pl-3 pr-5">
            {navLinks.map((item) => {
              if (item.isDropdown) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button type="button" onClick={() =>
                      setDropdownOpen((prev) => !prev)
                    }
                      aria-expanded={dropdownOpen} className={`inline-flex items-center gap-1 px-3
                         py-2 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-all
                          duration-200 cursor-pointer ${isResourceActive ? "text-[#0961C8] bg-[#F1F7FD]" : "text-[#52647A] hover:text-[#0961C8] hover:bg-[#F7F9FC]"
                        }`}>
                      {item.label}

                      {/* <ChevronDown size={13} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}/> */}
                    </button>

                    {dropdownOpen && (
                      <div className="absolute top-full left-0 pt-2 min-w-[170px] z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-[#E8EDF4] p-1.5 flex flex-col gap-1">

                          {item.items.map((subItem) => {
                            const isSubActive =
                              (subItem.to === "/blogs" &&
                                (pathname.startsWith("/blog") ||
                                  pathname === "/blogs")) ||
                              pathname === subItem.to;

                            return (
                              <Link key={subItem.to} to={subItem.to} onClick={() =>
                                setDropdownOpen(false)
                              }
                                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${isSubActive
                                  ? "bg-[#F1F7FD] text-[#0961C8]"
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
                <NavLink key={item.to} to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-all duration-200 ${isActive
                      ? "text-[#0961C8] bg-[#F1F7FD]"
                      : "text-[#52647A] hover:text-[#FF991C] hover:bg-[#F7F9FC]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}

          </nav>
        </div>
      return (
        <NavLink key={item.to} to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            item.isHighlight
              ? `ml-1.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-[#091E42] text-white shadow-sm"
                    : "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm hover:opacity-95"
                }`
              : `px-3 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "text-[#0961C8] bg-[#F1F7FD]"
                    : "text-[#52647A] hover:text-[#FF991C] hover:bg-[#F7F9FC]"
                }`
          }
        >
          {item.isHighlight && <CheckCircle2 size={14} />}
          {item.label}
        </NavLink>
      );
    })}

  </nav>
</div>

        {/*  MOBILE HEADER  */}

        <div className="flex items-center justify-between gap-2 py-2.5 lg:hidden">

          {/* Logo */}

          <Logo variant="light" size="md" className="shrink-0"
          />

          {/* Mobile actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button type="button" onClick={() =>
              handleConsultation("Mobile Quick Consult")
            }
              className="px-2.5 sm:px-3.5 py-2 rounded-full bg-[#0961C8] text-white text-[11px] sm:text-xs font-bold shadow-sm flex items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors hover:bg-[#083F9B] whitespace-nowrap"
            >
              <Sparkles
                size={12}
                className="text-white shrink-0"
              />

              <span>Free Consult</span>
            </button>

            <button
              type="button"
              className="p-2 rounded-xl text-[#101E36] bg-[#F7F9FC] hover:bg-[#E8EDF4] border border-[#E8EDF4] transition-colors cursor-pointer"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={open}
            >
              {open ? (
                <X size={19} />
              ) : (
                <Menu size={19} />
              )}
            </button>

          </div>
        </div>
      </div>

      {/*  MOBILE DRAWER MENU  */}

      {open && (
        <div className="lg:hidden bg-white border-t border-[#E8EDF4] px-5 py-5 space-y-2 shadow-xl max-h-[85vh] overflow-y-auto">

          <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest px-3 mb-3">
            Navigation
          </p>

          {navLinks.map((item) => {
            // Mobile Resources accordion
            if (item.isDropdown) {
              return (
                <div key={item.label}
                  className="rounded-xl border border-[#E8EDF4] overflow-hidden bg-[#F7F9FC]">
                  <button type="button" onClick={() =>
                    setMobileResourcesOpen((prev) => !prev)
                  }
                    className={`w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold transition-all ${isResourceActive ? "bg-[#F1F7FD] text-[#0961C8]" : "text-[#52647A]"
                      }`}>
                    <div className="flex items-center gap-3">
                      <BookOpen
                        size={17}
                        className="text-[#0961C8]"
                      />

                      <span>{item.label}</span>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${mobileResourcesOpen
                        ? "rotate-180 text-[#0961C8]"
                        : "text-[#718096]"
                        }`}
                    />
                  </button>

                  {mobileResourcesOpen && (
                    <div className="bg-white border-t border-[#E8EDF4] px-3 py-2 space-y-1">

                      {item.items.map((subItem) => {
                        const isSubActive =
                          (subItem.to === "/blogs" &&
                            (pathname.startsWith("/blog") ||
                              pathname === "/blogs")) ||
                          pathname === subItem.to;

                        return (
                          <Link
                            key={subItem.to}
                            to={subItem.to}
                            onClick={() => setOpen(false)}
                            className={`block px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${isSubActive
                              ? "bg-[#F1F7FD] text-[#0961C8]"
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

            // Normal mobile navigation links
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${isActive ? "bg-[#F1F7FD] text-[#0961C8]" : "text-[#52647A] hover:bg-[#F7F9FC]"
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon size={17} className="text-[#718096]" />
                  item.isHighlight
                    ? `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all ${
                        isActive
                          ? "bg-[#091E42] text-white"
                          : "bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-sm"
                      }`
                    : `flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive? "bg-[#F1F7FD] text-[#0961C8]": "text-[#52647A] hover:bg-[#F7F9FC]"
                      }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon size={17} className={item.isHighlight ? "text-white" : "text-[#718096]"}/>
                  <span>{item.label}</span>
                </div>

                <ChevronRight size={15} className={item.isHighlight ? "text-white" : "text-[#94A3B8]"}
                />
              </NavLink>
            );
          })}

          {/* Mobile contact and consultation */}

          <div className="pt-4 mt-3 border-t border-[#E8EDF4] flex flex-col gap-2">
            <a href="tel:+919899902568"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F7F9FC] hover:bg-[#F1F7FD] text-[#101E36] text-sm font-bold border border-[#E8EDF4] transition-colors">
              <Phone size={16} className="text-[#0961C8]" />+91 98999 02568</a>
            <button type="button" onClick={() => {
              setOpen(false);
              handleConsultation("Mobile Navigation");
            }}
              className="w-full py-3 rounded-xl bg-[#0961C8] hover:bg-[#083F9B] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Sparkles size={15} className="text-white" />
              Book Free Consultation
            </button>
          </div>

        </div>
      )}
    </header>
  );
}