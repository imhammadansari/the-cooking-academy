"use client";
import React from 'react'
import OurGallery from '../components/OurGallery'
import Image from 'next/image';
import Link from 'next/link';
import RedSection from '../components/RedSection';
import { motion } from "framer-motion";

const page = () => {

    const news = [
        {
            image: "/images/awarness.webp",
            title: "Awareness Walk on World Disability Day",
        },
        {
            image: "/images/ideas-pakistan.webp",
            title: "Participated in IDEAS PAKISTAN 2022",
        },
        {
            image: "/images/annual-convo.webp",
            title: "6th Annual Convocation 2022",
        },
        {
            image: "/images/international-chef.webp",
            title: "International Chefs Day 2022",
        },
        {
            image: "/images/mou-ceremony.webp",
            title: "MOU Signing Ceremony Between The Cooking Academy & DreamWorld Resort, Hotel and Golf Course",
        },
        {
            image: "/images/mou-ceremony-1.webp",
            title: "MOU Signing Ceremony between The Cooking Academy & Shamim Foods",
        },
    ];


    return (
        <>
            <section
                className="relative w-full h-[225px] lg:h-[480px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/news-events-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center">News And Events</motion.h1>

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

            <section id='gallery'>
                <OurGallery />
            </section>

            <section id='latest-updates'
                className="py-10 overflow-hidden bg-center bg-repeat px-4 lg:px-[62px]"
                style={{
                    backgroundImage: "url('/images/courses-bg.webp')",
                }}
            >

                <div className="z-10 max-w-[1440px] mx-auto">

                    <motion.h2
                        initial={{
                            opacity: 0,
                            y: -100,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 1,
                            ease: "easeOut",
                        }}
                        className="text-center text-[24px] lg:text-[36px] font-[700] text-[#333]">
                        Latest Updates
                    </motion.h2>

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
                        className="w-[70px] h-[2px] bg-[#6a1722] mx-auto mt-3 mb-8"></motion.div>

                    {/* Cards */}

                    <div className="grid lg:grid-cols-3 justify-center gap-7 lg:px-[20px]">

                        {news.map((item, index) => (
                            <div
                                key={index}
                                className="w-full lg:w-[339px] h-full bg-white rounded-[10px] shadow-[0_3px_12px_rgba(0,0,0,.18)] overflow-hidden"
                            >
                                <div className="p-[10px] pb-0">
                                    <img
                                        src={item.image}
                                        alt=""
                                        className="w-full lg:w-[336px] lg:h-[252px] rounded-[8px] object-cover"
                                    />
                                </div>

                                <div className="p-5">

                                    <h3 className="text-[#d72626] text-[18px] font-semibold leading-8 pb-2">
                                        {item.title}
                                    </h3>

                                </div>
                            </div>
                        ))}

                    </div>



                </div>
            </section>

            <section id='be-part-of-our-institute'>
                <RedSection heading={"Be a Part of Our Institute"} para={"Where you will be inspired to develop your passion for Culinary Arts, Baking & Pastry Arts and Hospitality Management"} buttonText={"Contact Us"} link={'/contact-us'} />
            </section>

        </>
    )
}

export default page