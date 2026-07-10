"use client"

import Image from 'next/image';
import React from 'react'
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';

const page = () => {

    const zoomVariant = {
        hidden: {
            opacity: 0,
            scale: 0.4,
            filter: "blur(8px)",
        },
        visible: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    const programs = [
        {
            title: "Signature School of Hotel/Hospitality Management",
            image: "/images/course-1.webp",
            link: "/signature-school-of-hospitality-management"

        },
        {
            title: "Aroma School of Culinary Arts",
            image: "/images/course-3.webp",
            link: "/aroma-school-of-culinary-arts"
        },
        {
            title: "KNEAD School of Baking & Pastry Arts",
            image: "/images/course-2.webp",
            link: "/knead-school-of-baking-pastry-arts"
        },
        // {
        //     title: "School of Business Administration & Entrepreneurship",
        //     image: "/images/course-4.webp",
        //     link: "school-of-business-administration-entrepreneurship"

        // },
    ];

    const router = useRouter();


    return (
        <>
            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/academics-page-bg.webp')",
                }}
            >
                <div className='max-w-[1440px] mx-auto flex flex-col'>
                    <motion.h1
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>Academic Programs</motion.h1>

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="w-[80px] h-[2px] bg-white mx-auto mt-3 mb-12"></motion.div>

                </div>

            </section>

            <section className='mt-10 px-4 lg:px-[62px]'>
                <div className='flex flex-col max-w-[1440px] max-auto items-center'>

                    <motion.h1
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className='text-[24px] font-[700] lg:text-[36px] text-black'>
                        All Programs
                    </motion.h1>

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-4"></motion.div>

                    <motion.p
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className='text-[16px] lg:text-[18px] lg:w-[999px] text-center'>
                        Where you will be inspired to develop your passion for the Culinary Arts, Patisseire Arts and Hospitality Management under the direction of our industry seasoned Chefs & Instructors.

                    </motion.p>


                    <div className="grid lg:grid-cols-2 gap-8 mt-12 w-full">

                        {programs.map((item, index) => (

                            <motion.div
                                onClick={() => router.push(item.link)}
                                key={index}
                                variants={zoomVariant}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.15,
                                }}
                                className="group relative overflow-hidden rounded-[28px] border-[7px] border-white shadow-[0_6px_18px_rgba(0,0,0,0.18)] cursor-pointer"
                            >

                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={560}
                                    height={412}
                                    className="h-[412px] w-full object-cover bg-center transition duration-500 group-hover:scale-110"
                                />

                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background:
                                            "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(74,0,0,0.83) 100%)",
                                    }}
                                ></div>
                                {/* Title */}

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col items-center justify-end gap-4 pb-4">

                                    {/* Heading */}
                                    <h3
                                        className="text-center text-white text-[20px] lg:text-[26px] font-[800] leading-[1.4] lg:w-[430px]"
                                    >
                                        {item.title}
                                    </h3>

                                    {/* Button */}
                                    <button
                                        onClick={() => router.push(item.link)}
                                        className="
                          
                          px-10 py-3
                          rounded-full
                          border border-white border-[1px]
                          text-white
                          text-[15px] cursor-pointer
                        "
                                    >
                                        View Course
                                    </button>

                                </div>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </section>

        </>
    )
}

export default page