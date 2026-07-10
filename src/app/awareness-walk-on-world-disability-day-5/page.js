"use client"
import React, { useState } from 'react'
import { motion } from "framer-motion";

const page = () => {
    return (
        <>
            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/awarness-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[44px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>Awareness Walk on World Disability Day</motion.h1>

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


                        <img className='w-full mt-10' src='/images/awarness-page.webp' />


                        <h2 className='text-[24px] lg:text-[36px] font-[700] text-start mt-6'>World Disability Day 2022</h2>

                        <p className='text-[16px] lg:text-[18px] mt-4'>The Cooking Academy in collaboration with Aaghosh Trust celebrated International Day of Persons with Disabilities by organizing an awareness walk at A.Q Khan Park, Nishan e Pakistan Gate, Sea View, Clifton, Karachi.</p>

                        <p className='text-[16px] lg:text-[18px] mt-4'>A big thanks to all the students who participated and made this day memorable for everyone.</p>

                        <img className='w-full mt-10' src='/images/nishanepakistan.webp' />



                    </div>



                </div>

            </section>
        </>
    )
}

export default page