"use client"
import React, { useState } from 'react'
import { motion } from "framer-motion";

const page = () => {
    return (
        <>
            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/6th-convo-page-bg.webp')",
                }}
            >

                <div className="absolute inset-0 bg-black/20 z-0"></div>

                <div className='max-w-[1440px] mx-auto flex flex-col z-30'>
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
                        className="text-white text-[26px] lg:text-[44px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>6th Annual Convocation 2022</motion.h1>

                    <motion.div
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
                        className="w-[80px] h-[2px] bg-white mx-auto mt-3 mb-12"></motion.div>

                </div>

            </section>

            <section className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col lg:px-[70px]'>

                        <h2 className='text-[24px] lg:text-[36px] font-[700] text-start mt-6'>6th Annual Convocation 2022
                        </h2>

                        <p className='text-[16px] lg:text-[18px] mt-4'>On 19th October, 2022 The Cooking Academy’s held its 6th Annual Convocation Ceremony & celebrated International Chef Day 2022 at Arts Council of Pakistan, Karachi. Diplomas/Certificates were distributed to more than 250 students who have successfully completed their trainings in
                            <br />
                            the field of Culinary Arts, Baking & Patisserie Arts, Hotel/Hospitality Management. The event was attended by more than 400 people including Students, Faculty, Industry professionals, Government Officials, Diplomats, Business and Media Professionals.

                        </p>

                        <p className='text-[16px] lg:text-[18px] mt-4'>Some eminent names includes:
                        </p>

                        <ul className='text-[16px] lg:text-[18px]'>
                            <li>– Dr. June Kunchoro, Consul General, Consul General of Indonesia in Karachi
                            </li>
                            <li>– Mr. Martin Dawson, Deputy Head of Mission, British Deputy High Commission in Karachi
                            </li>
                            <li>– Chef Suarta Abidi, Indonesian Chef</li>
                            <li>– Mr. Ishtiaq Baig, Honorary Consul General of Morocco in Karachi</li>
                            <li>– Mr. Ikhtiar Baig, Honorary Consul General of Yemen in Karachi</li>
                            <li>– Mr. Abbas Zaboli, Consulate General of the Islamic Republic of Iran in Karachi</li>
                            <li>– Mr. Ebrahim Zadeh, Consulate General of the Islamic Republic of Iran in Karachi</li>
                            <li>– Dr. Muhammad Imran, Honorary Consul General of the Philippines</li>
                            <li>– Mr. Asif Haroon, President, Diplomatic Forum</li>
                            <li>– Mr. Shariq Ahmed, Secretary, BBSHRRDB</li>
                            <li>– Mr. Taimoor Ali Sial, Regional Consultant to the Chief Minister Sindh for BBSHRRDB</li>
                            <li>– Mr. Amir Khawaja, President, UK-Pakistan Chamber of Commerce & Industry</li>
                            <li>– Mr. Shahzaib Sheikh, Deputy Director (South), Sindh Food Authority</li>
                            <li>– Mr. Shakeel Baig, Chairman, Consumer Rights Protection Council of Pakistan</li>
                            <li>– Dr. Naveed Bhutto, Public Health Nutritionist</li>
                        </ul>

                        <p className='text-[16px] lg:text-[18px] mt-4'>The Cooking Academy also signed MOUs with DreamWorld Hotel, Resort and Golf Course and Shamim Foods Industry (Dakkan) for future projects of Training & Research & Development
                        </p>

                        <p className='text-[16px] lg:text-[18px] mt-4'>Mr. Mubeen A. Durrani, Co-Founder & Director, The Cooking Academy, Mr. Sheikh Khalid Ahmed, Co-Founder & Campus Director, The Cooking Academy congratulated all the students for successfully completing their courses at The Cooking Academy.
                        </p>

                        <div className='mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 lg:gap-0'>
                            <img src="/images/6th-convo-1.webp" />
                            <img src="/images/6th-convo-2.webp" />
                            <img src="/images/6th-convo-3.webp" />
                            <img src="/images/6th-convo-4.webp" />
                            <img src="/images/6th-convo-5.webp" />
                            <img src="/images/6th-convo-6.webp" />

                        </div>



                    </div>



                </div>

            </section>
        </>
    )
}

export default page