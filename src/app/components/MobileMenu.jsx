"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose, IoChevronForward, IoChevronDown } from "react-icons/io5";
import { usePathname } from "next/navigation";

export default function MobileMenu({ open,
    setOpen,
    navItems, }) {
    const [activeMenu, setActiveMenu] = useState(null);

    const pathname = usePathname();
    const [currentHash, setCurrentHash] = useState("");

    useEffect(() => {
        setCurrentHash(window.location.hash);
    }, [pathname]);

    const isActive = (item) => {
        return pathname === item.href;
    };

    const toggleMenu = (index) => {
        if (activeMenu === index) {
            setActiveMenu(null);
        } else {
            setActiveMenu(index);
        }
    };

    return (
        <>
            {/* Hamburger */}

            <button
                onClick={() => setOpen(true)}
                className="text-xl text-black lg:hidden"
            >
                <HiOutlineMenuAlt3 />
            </button>

            {/* Overlay */}

            <div
                className={`fixed inset-0 bg-black/50 z-[9998] transition-opacity duration-300 ${open
                    ? "opacity-100 visible"
                    : "opacity-0 invisible"
                    }`}
                onClick={() => setOpen(false)}
            />

            {/* Drawer */}

            <div
                className={`fixed top-0 right-0 h-screen w-[320px] bg-white z-[9999]
  transition-transform duration-500 flex flex-col
  ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* Header */}

                <div className="flex justify-end items-center h-[70px] px-7 border-b border-gray-200">
                    <button
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 text-[14px] uppercase"
                    >
                        <IoClose className="text-[18px]" />
                        Close
                    </button>
                </div>

                {/* Navigation */}

                <div className="flex-1 overflow-y-auto">

                    {navItems.map((item, index) => (

                        <div
                            key={index}
                            className="border-b border-gray-200"
                        >

                            {!item.dropdown ? (

                                <Link
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className={`py-4 px-7 flex items-center text-[13px] font-[600] uppercase transition-colors ${pathname === item.href
                                        ? "text-[#4498ff]"
                                        : "text-black"
                                        }`}
                                >
                                    {item.title}
                                </Link>

                            ) : (

                                <>
                                    <div className="w-full flex justify-between items-center py-4 px-7 border-b border-gray-200">
                                        <Link
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className={`uppercase text-[13px] font-[600] ${isActive(item) ? "text-[#4498ff]" : "text-black"
                                                }`}
                                        >
                                            {item.title}
                                        </Link>

                                        <button
                                            onClick={() => toggleMenu(index)}
                                            className="flex items-center"
                                        >
                                            {activeMenu === index ? (
                                                <IoChevronDown size={22} className="text-[#4498ff]" />
                                            ) : (
                                                <IoChevronForward size={22} className="text-[#666]" />
                                            )}
                                        </button>
                                    </div>

                                    <div
                                        className={`overflow-hidden transition-all duration-500
                    ${activeMenu === index
                                                ? "max-h-[500px]"
                                                : "max-h-0"
                                            }`}
                                    >
                                        {item.dropdown.map((subItem, i) => (

                                            <Link
                                                key={i}
                                                href={subItem.href}
                                                onClick={() => setOpen(false)}
                                                className={`block py-4 border-b border-gray-200 pl-7 pr-6 text-[14px] ${pathname + currentHash === subItem.href
                                                    ? "text-[#4498ff]"
                                                    : "text-black"
                                                    }`}
                                            >
                                                {subItem.label}
                                            </Link>

                                        ))}
                                    </div>
                                </>

                            )}

                        </div>

                    ))}

                </div>
            </div>
        </>
    );
}