"use client";
import React from 'react'
import OurGallery from '../components/OurGallery'
import Image from 'next/image';
import Link from 'next/link';
import RedSection from '../components/RedSection';
import { motion } from "framer-motion";

const page = () => {
    return (
        <>
            <section
                className="relative w-full h-[225px] lg:h-[480px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/projects-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center">Diploma in Hospitality Management (Canada)</motion.h1>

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

            <section id='chef' className='mt-[30px] px-4 lg:px-[62px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col'>

                    <h1 className='text-[24px] lg:text-[36px] font-[700] text-black text-center'>
                        Diploma in Hospitality Management (Canada)
                    </h1>

                    <div className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-6 lg:mb-8"></div>

                    <p className='text-[14px]'>This program prepares students for a wide range of employment opportunities within the thriving hospitality industry in Canada and around the world. It focuses on subjects like hospitality management, food & beverage operations, and facilities management and design, among other. </p>

                    <p className='text-[14px] mt-4'>Graduates of this program will be prepared to work in the hospitality industry, advance to Eton College Canada for a second program or apply to one of Eton College’s pathway partner institutions. </p>

                    <p className='text-[14px] mt-4'>When you take this program, you will have the opportunity to obtain dual credentials from both Skills Valley & Eton College Canada. </p>

                    <h2 className=' text-[16px] font-[700] text-start mt-4'>Explore these potential careers:
                    </h2>

                    <ul className='mt-4 space-y-2'>
                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Reservation Agent/Supervisor/Manager</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Front Desk Agent/Supervisor/Manager</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Sales/Marketing Manager</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Special Events Coordinator</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Food & Beverage Attendant/ Supervisor/ Manager</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Guest Services Agent</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Catering Manager</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Executive Housekeeper</span>
                        </li>

                        <li className="flex items-start text-[14px] text-neutral-800">
                            <span className="mt-2 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Concierge</span>
                        </li>

                    </ul>

                    <p className='text-[14px] mt-4'><span className='font-bold'>Intakes: </span>Various Dates Offered</p>
                    <p className='text-[14px] mt-4'><span className='font-bold'>Entrance REQ:</span> A Levels/ Intermediate and IELTS overall 6 bands or Eton College’s English Placement Assessment</p>
                    <p className='text-[14px] mt-4'><span className='font-bold'>Duration:</span> 10 Months | Credit Hrs: 696.</p>

                </div>

            </section>
        </>
    )
}

export default page