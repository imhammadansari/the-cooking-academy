"use client"
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import Image from 'next/image';

const Testimonials = ({ images, heading, para, background, leftImage, rightImage }) => {


    const testimonials = [
        {
            image: "/images/testimonial-1.webp",
            name: "Sadaf Nousheen",
            designation: "Owner Cakes & Crisps",
            text: "I'm Sadaf Nousheen, a pastry chef with a passion for sugar art and modern cakes. I completed my International Baking & Patisserie Arts Diploma from The Cooking Academy and now run an online bakery business called Cakes & Crisps.",
        },
        {
            image: "/images/testimonial-2.webp",
            name: "Aisha Zain",
            designation: "Owner Ms. Dohnutz",
            text: "I'm Aisha Zain, a Culinary Art enthusiast who studied at The Cooking Academy. With the support of the institute's management, chefs and staff, I now run Ms. Dohnutz, a home-based business specializing in donuts and chocolates.",
        },
        {
            image: "/images/testimonial-3.webp",
            name: "Waqas Khan",
            designation: "Head Chef 8oz Burgers",
            text: "Hello! My name is Waqas Khan. I completed my Culinary Arts course from The Cooking Academy and currently work as Head Chef at 8oz Burgers DHA Karachi.",
        },
    ];


    return (
        <>
            <section
                className="relative py-44 overflow-hidden"
                style={{
                    background: "linear-gradient(180deg,#ffffff 0%,#fff4f4 100%)",
                    ...(background && {
                        backgroundImage: "url('/images/programs-bg.webp')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }),
                }}
            >
                {/* Decorations */}

                {leftImage && (
                    <Image
                        src="/images/students-1.webp"
                        alt=""
                        width={300}
                        height={300}
                        className="absolute left-0 top-6"
                    />
                )}

                {rightImage && (
                    <Image
                        src="/images/students-2.webp"
                        alt=""
                        width={200}
                        height={200}
                        className="absolute right-0 -top-0"
                    />
                )}

                <div className="max-w-[1440px] mx-auto relative z-10 px-[62px]">

                    <h2 className="text-center text-[38px] font-semibold text-[#333]">
                        {heading}
                    </h2>

                    <div className="w-[90px] h-[2px] bg-[#6a1722] mx-auto mt-2 mb-6"></div>

                    {para && (
                        <p className='w-[1110px] text-[18px] text-center mb-10'>{para}</p>
                    )}


                    <Swiper
                        modules={[Pagination, Autoplay]}
                        slidesPerView={3}
                        spaceBetween={28}
                        loop
                        autoplay={{
                            delay: 3500,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 2,
                            },
                            1200: {
                                slidesPerView: 3,
                            },
                        }}
                    >
                        {testimonials.map((item, index) => (
                            <SwiperSlide key={index}>

                                <div className="bg-white h-[470px] py-[50px] px-[30px] shadow-lg px-10 py-10">

                                    <div className="flex justify-center">

                                        <Image
                                            src={item.image}
                                            alt=""
                                            width={90}
                                            height={90}
                                            className="rounded-full object-cover"
                                        />

                                    </div>

                                    <p className="mt-8 text-center text-[17px] leading-9 text-[#333]">
                                        {item.text}
                                    </p>

                                    <h4 className="mt-10 text-center text-[20px] font-bold">
                                        {item.name}
                                    </h4>

                                    <p className="text-center text-gray-500 text-[18px]">
                                        {item.designation}
                                    </p>

                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </section>
        </>
    )
}

export default Testimonials