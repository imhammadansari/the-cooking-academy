"use client";

import Image from "next/image";
import Link from "next/link";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
    FaSnapchatGhost,
} from "react-icons/fa";

export default function Footer() {

    const campuses = [
        {
            name: "The Cooking Academy North Campus (Main)",
            link: "https://example.com/north-campus",
        },
        {
            name: "The Cooking Academy Rehnuma Campus",
            link: "https://example.com/rehnuma-campus",
        },
        {
            name: "The Cooking Academy Abbottabad Campus",
            link: "https://example.com/abbottabad-campus",
        },
        {
            name: "The Cooking Academy Manshera Campus",
            link: "https://example.com/manshera-campus",
        },
    ];

    return (
        <footer className="relative mt-40">

            {/* Background */}

            <div
                className="relative bg-cover bg-center bg-repeat pt-44 pb-8"
                style={{
                    backgroundImage: "url('/images/footer-bg.webp')",
                    backgroundColor: "#edf6ff",
                }}
            >

                {/* Newsletter */}

                <div className="absolute left-1/2 -translate-x-1/2 -top-14 w-full max-w-[395px] lg:max-w-[700px]">

                    <div className="bg-[#4498ff] rounded-md shadow-[0_8px_18px_rgba(0,0,0,.25)] px-4 lg:px-12 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-10">

                        <div>
                            <h3 className="hidden lg:block text-white text-[16px] lg:text-[20px] leading-[1.4]">
                                Subscribe Now For Daily
                                <br />
                                News And Updates
                            </h3>

                            <h3 className="text-white text-[16px] lg:hidden leading-[1.4]">
                                Subscribe Now For Daily
                                News And Updates
                            </h3>
                        </div>

                        <div className="lg:w-[300px]">

                            <input
                                className="w-full py-[10px] border border-[#3a79d9] bg-transparent mb-6 outline-none px-4 text-white"
                            />

                            <div className="relative">

                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full py-[15px] rounded-full bg-white px-6 outline-none text-[14px]"
                                />

                                <button className="absolute right-0 top-0 h-full px-[20px] py-[12px] rounded-full bg-[#0D5CC8] text-white text-[14px] shadow-lg">
                                    Subscribe Now!
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Main Footer */}

                <div className="max-w-[1440px] mx-auto mt-8 lg:mt-0">

                    <div className="grid lg:grid-cols-4 gap-8 lg:gap-20 px-6 lg:px-[100px]">

                        {/* About */}

                        <div className="flex flex-col items-center lg:items-start">

                            <img
                                src="/images/cooking-logo.webp"
                                alt=""
                                className="mb-2 w-[190px]"
                            />

                            <p className="text-[14px] leading-[1.7] text-[#404040] mt-6">
                                The Cooking Academy Institute Of Hospitality Management
                                Launched Its First Campus In Karachi In May 2017
                                With An Ambition To Bring International Level
                                Training And Education For The Students In The
                                Fields Of Baking And Pastry Arts, Culinary Arts
                                And Hospitality Management.
                            </p>

                            <div className="mt-10 space-y-6">

                                <div className="flex items-center gap-2">

                                    <FaEnvelope className="text-[#ff2222] text-[16px]" />

                                    <span className="text-[16px]">
                                        info@skillsvalley.pk
                                    </span>

                                </div>

                                <div className="flex items-center gap-4">

                                    <FaPhoneAlt className="text-[#ff2222] text-[16px]" />

                                    <span className="text-[16px]">
                                        (021) 36630711-22
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* Campuses */}

                        <div id="campuses" className="flex flex-col items-center lg:items-start">

                            <h3 className="text-[22px] font-semibold mb-3">
                                Campuses
                            </h3>

                            <div className="space-y-2">
                                {campuses.map((campus) => (
                                    <Link
                                        key={campus.name}
                                        href={campus.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex gap-2 hover:text-[#ff2222] transition-colors"
                                    >
                                        <FaMapMarkerAlt className="text-[#ff2222] mt-1 text-[14px]" />

                                        <span className="text-[14px] leading-[1.6] font-[600]">
                                            {campus.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>

                        </div>

                        {/* Quick */}

                        <div className="flex flex-col items-center lg:items-start text-center lg:text-start">

                            <h3 className="text-[22px] font-semibold mb-3">
                                Quick Links
                            </h3>

                            <ul className="space-y-2 text-[16px] flex flex-col">

                                <Link href={'/'}>Home</Link>

                                <Link href={'/about'}>About Us</Link>

                                <Link href={'/academics'}>Academics</Link>

                                <Link href={'/admissions'}>Admissions</Link>

                                <li href={'/contact-us'}>Contact Us</li>

                            </ul>

                        </div>

                        {/* Information */}

                        <div className="flex flex-col items-center lg:items-start text-center lg:text-start">

                            <h3 className="text-[22px] font-semibold mb-2">
                                Information For
                            </h3>

                            <ul className="space-y-2 text-[16px] flex flex-col">

                                <Link href={'/news-and-events'}>News And Events</Link>

                                <Link href={'/projects'}>Projects</Link>

                                <Link href={'/students'}>Students</Link>

                            </ul>

                        </div>

                    </div>

                    {/* Bottom */}

                    <div className="border-t border-[#8d8d8d] px-6 lg:px-[100px] mt-16 pt-8 flex flex-col lg:flex-row gap-4 lg:gap-0 lg:justify-between lg:items-center">

                        <p className="text-[14px]">
                            Copyright © 2026 The Cooking Academy. All rights reserved.
                        </p>

                        <div className="flex gap-3">

                            {[
                                {
                                    icon: <FaFacebookF />,
                                    color: "#3b5998",
                                },
                                {
                                    icon: <FaTwitter />,
                                    color: "#1DA1F2",
                                },
                                {
                                    icon: <FaInstagram />,
                                    color: "#8a3ab9",
                                },
                                {
                                    icon: <FaYoutube />,
                                    color: "#ff0000",
                                },
                                {
                                    icon: <FaLinkedinIn />,
                                    color: "#0A66C2",
                                },
                                {
                                    icon: <FaSnapchatGhost />,
                                    color: "#ffeb00",
                                    text: "#000",
                                },
                            ].map((item, i) => (

                                <div
                                    key={i}
                                    className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-white text-[14px] shadow-lg cursor-pointer"
                                    style={{
                                        background: item.color,
                                        color: item.text || "#fff",
                                    }}
                                >
                                    {item.icon}
                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </footer>
    );
}