"use client";
import React from 'react'
import { motion } from "framer-motion";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { IoChevronDown } from "react-icons/io5";



const page = () => {
    return (
        <>

            <section
                className="relative w-full h-[225px] lg:h-[480px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/admission-page-bg.webp')",
                }}
            >
                <div className='max-w-[1440px] mx-auto flex flex-col'>
                    <motion.h1
                        initial={{
                            opacity: 0,
                            y: -100,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 1,
                            ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center">Contact Us</motion.h1>

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -50,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut",
                        }}
                        viewport={{ once: true }}
                        className="w-[80px] h-[2px] bg-white mx-auto mt-3 mb-12"></motion.div>

                </div>

            </section>

            <section className='mt-[30px] px-4 lg:px-[62px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col items-center justify-center'>

                    <div className='grid lg:grid-cols-2 items-center gap-10 lg:w-[900px]'>

                        <div className='flex flex-col gap-3'>
                            <h1 className='text-[24px] lg:text-[36px] font-[700] text-[#$2d2d2d]'>
                                Get In Touch
                            </h1>

                            <h1 className='text-[20px] leading-[30px] lg:text-[26px] lg:leading-[36px] font-[700] text-[#2d2d2d]'>
                                Have a question for us? Let us know & we will respond!
                            </h1>

                            <p className='text-[14px] text-[#333]'>
                                Fill out this form to get in touch with our expert team, if your question is more urgent, you can use the information below to reach out via one of our multiple social media channels.
                            </p>

                            <div className="space-y-3 mt-2">
                                {/* Email */}
                                <div className="flex items-start gap-3">
                                    <MdEmail className="text-[#ff1f1f] text-[20px] mt-[2px] flex-shrink-0" />

                                    <a
                                        href="mailto:info@thecookingacademy.com"
                                        className="text-[16px] font-medium text-black hover:text-[#1f4f9f] transition-colors"
                                    >
                                        info@thecookingacademy.com
                                    </a>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-3">
                                    <MdPhone className="text-[#ff1f1f] text-[20px] mt-[2px] flex-shrink-0" />

                                    <a
                                        href="tel:+923357729999"
                                        className="text-[16px] font-medium text-black hover:text-[#1f4f9f] transition-colors"
                                    >
                                        03357729999
                                    </a>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-3">
                                    <MdLocationOn className="text-[#ff1f1f] text-[20px] mt-[2px] flex-shrink-0" />

                                    <a
                                        href="https://maps.app.goo.gl/g4ukkBSkFD1myBqf6"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[16px] leading-[1.5] text-[#1d4f91] font-medium hover:text-[#ff1f1f] transition-colors"
                                    >
                                        GIEC Study Abroad, Gulshan-e-Iqbal Block 6
                                        <br />
                                        Karachi, Pakistan
                                    </a>
                                </div>
                            </div>

                        </div>

                        <div className="w-full rounded-[60px] bg-white shadow-[0_6px_10px_rgba(0,0,0,0.18)] p-7">
                            <form className="space-y-3">
                                {/* First Row */}
                                <div className="grid lg:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="py-3 rounded-[12px] border border-[#d3d3d3] px-4 text-[14px] text-[#2f3c4d] outline-none placeholder:text-[#2f3c4d]"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="py-3 rounded-[12px] border border-[#d3d3d3] px-4 text-[14px] text-[#2f3c4d] outline-none placeholder:text-[#2f3c4d]"
                                    />
                                </div>

                                {/* Second Row */}
                                <div className="grid lg:grid-cols-2 gap-4">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="py-3 rounded-[12px] border border-[#d3d3d3] px-4 text-[14px] text-[#2f3c4d] outline-none placeholder:text-[#2f3c4d]"
                                    />

                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        className="py-3 rounded-[12px] border border-[#d3d3d3] px-4 text-[14px] text-[#2f3c4d] outline-none placeholder:text-[#2f3c4d]"
                                    />
                                </div>

                                {/* Select */}
                                <div className="relative">
                                    <select
                                        className="appearance-none w-full py-3 rounded-[12px] border border-[#d3d3d3] px-4 pr-14 text-[14px] text-[#2f3c4d] outline-none bg-white"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Reason Of Enquiry
                                        </option>
                                        <option>General Enquiry</option>
                                        <option>Admission</option>
                                        <option>Courses</option>
                                    </select>

                                    <IoChevronDown className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-[16px] text-[#bdbdbd]" />
                                </div>

                                {/* Message */}
                                <textarea
                                    placeholder="Message"
                                    rows={3}
                                    className="w-full rounded-[12px] border border-[#d3d3d3] px-4 py-3 text-[14px] text-[#2f3c4d] outline-none resize-none placeholder:text-[#2f3c4d]"
                                />

                                {/* Button */}
                                <div className="flex justify-center pt-2">
                                    <button
                                        type="submit"
                                        className="px-8 lg:px-16 py-4 rounded-full bg-[#282733] text-white text-[14px] font-medium shadow-[0_6px_12px_rgba(0,0,0,0.25)] transition hover:bg-[#282733] cursor-pointer"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>

                </div>

            </section>
        </>
    )
}

export default page