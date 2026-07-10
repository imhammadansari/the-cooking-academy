"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { IoChevronDown } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { Popper, Paper } from "@mui/material";
import Fade from "@mui/material/Fade";

import { IoMenu } from "react-icons/io5";
import MobileMenu from "./MobileMenu";

export default function Navbar() {

  const pathname = usePathname();

  const navItems = [
    {
      title: "Home",
      href: "/",
      active: true,
    },

    {
      title: "About Us",
      href: "/about",
      dropdown: [
        { label: "Meet the team", href: "/about#meet-the-team" },
        { label: "Accreditations & Affiliations", href: "/about#accreditations" },
        { label: "Work With Us", href: "/about#work-with-us" },
        { label: "Hire our Graduates", href: "/about#hire-graduates" },
      ],
    },

    {
      title: "Academics",
      href: "/academics",
      dropdown: [
        { label: "Signature School of Hospitality Management", href: "/signature-school-of-hospitality-management" },
        { label: "Aroma School of Culinary Arts", href: "/aroma-school-of-culinary-arts" },
        // { label: "KNEAD School of Baking & Pastry Arts", href: "/knead-school-of-baking-pastry-arts" },
        // { label: "School of Business Administration & Entrepreneurship", href: "/school-of-business-administration-entrepreneurship" },
      ],
    },

    {
      title: "Admissions",
      href: "/admissions",
      dropdown: [
        { label: "How to Apply", href: "/admissions#how-to-apply" },
        { label: "Admission Form", href: "/admissions#admission-form" },
        { label: "Scholarships", href: "/admissions#scholarships" },
        { label: "Need-Based Scholarship", href: "/admissions#need-based-scholarships" },
      ],
    },
    {
      title: "Students",
      href: "/students",
      dropdown: [
        { label: "Life at The Cooking Academy", href: "/students#life-at-cc" },
        { label: "Pride of The Cooking Academy", href: "/students#pride-of-cc" },
        { label: "Alumni", href: "/students#alumni" }
      ],
    },

    {
      title: "Projects",
      href: "/projects",
      dropdown: [
        { label: "Culinary and Hospitality Excellency Forum (CHEF)", href: "projects#chef" },
        { label: "Youth Entrepreneurship Program (YEP)", href: "/projects#yep" },
        { label: "Knead Mobile Café", href: "/projects#knead-mobile-cafe" },
        { label: "Knead Bakers", href: "/projects#knead-bakers" },
        { label: "Knead Cafe", href: "/projects#knead-cafe" }
      ],
    },

    // {
    //   title: "News And Events",
    //   href: "/news-and-events",
    //   dropdown: [
    //     { label: "Our Gallery", href: "/news-and-events#gallery" },
    //     { label: "Latest Updates", href: "/news-and-events#latest-updates" },
    //     { label: "Be a Part of Our Institute", href: "/news-and-events#be-part-of-our-institute" }
    //   ],
    // },
  ];

  const [anchorEl, setAnchorEl] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ref taake close timeout ko clear/manage kar saken
  const closeTimer = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleOpen = (event, item) => {
    clearCloseTimer();
    setAnchorEl(event.currentTarget);
    setActiveMenu(item);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  // Item se cursor hatate hi thora delay ke baad close karo
  // (delay isliye taake Paper tak pohanchne ka time mil jaye)
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      handleClose();
    }, 150);
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-[1000]">

      <div className="max-w-[1440px] mx-auto h-[70px] px-5 lg:px-[62px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <img
            src="/images/cooking-main-logo.webp"
            alt="The Cooking Academy"
            className="w-[90px] lg:w-[180px] object-contain"
          />
        </Link>

        {/* Desktop Navbar */}
        <div className="hidden lg:flex">

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-[18px]">

              {navItems.map((item, index) => (
                <li
                  key={index}
                  onMouseEnter={(e) => {
                    if (!item.dropdown) return;
                    handleOpen(e, item);
                  }}
                  onMouseLeave={() => {
                    if (!item.dropdown) return;
                    scheduleClose();
                  }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 h-[35px] border-b-[3px] transition-all ${pathname === item.href
                      ? "border-[#6a1722] text-black"
                      : "border-transparent hover:border-[#6a1722]"
                      }`}
                  >
                    {item.title}

                    {item.dropdown && (
                      <IoChevronDown className="text-[15px]" />
                    )}
                  </Link>
                </li>
              ))}

            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="block lg:hidden text-[34px]"
            onClick={() => setMobileMenuOpen(true)}
          >
            <IoMenu />
          </button>

        </div>

        <MobileMenu
          open={mobileMenuOpen}
          setOpen={setMobileMenuOpen}
          navItems={navItems}
        />

      </div>

      <Popper
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        placement="bottom-start"
        transition
        style={{ zIndex: 1300 }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={300}>
            <Paper
              onMouseEnter={clearCloseTimer}
              onMouseLeave={handleClose}
              sx={{
                mt: 1,
                width: 230,
                borderRadius: 0,
                boxShadow: "0 10px 30px rgba(0,0,0,.15)",
                py: 2,
              }}
            >
              {activeMenu?.dropdown?.map((menu, index) => (
                <Link
                  key={index}
                  href={menu.href}
                  className="block px-6 py-[6px] gap-3 hover:text-[#4498ff] text-[14px]"
                >
                  {menu.label}
                </Link>
              ))}
            </Paper>
          </Fade>
        )}
      </Popper>

    </header>
  );
}