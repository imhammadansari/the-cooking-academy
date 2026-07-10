"use client"

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

const OurGallery = () => {

    const gallery = [
        {
            image: "/images/gallery-1.webp",
            title: "MOU Signing With Shamim Foods",
        },
        {
            image: "/images/gallery-2.webp",
            title: "Oath Taking Ceremony",
        },
        {
            image: "/images/gallery-3.webp",
            title: "Industrial Visit Dream World 2022",
        },
        {
            image: "/images/gallery-4.webp",
            title: "National Mango Day",
        },
        {
            image: "/images/gallery-5.webp",
            title: "Students Activity",
        },
        {
            image: "/images/gallery-6.webp",
            title: "Graduation Ceremony",
        },
        {
            image: "/images/gallery-7.webp",
            title: "Graduation Ceremony",
        },
        {
            image: "/images/gallery-8.webp",
            title: "Graduation Ceremony",
        },
        {
            image: "/images/gallery-9.webp",
            title: "Graduation Ceremony",
        }
    ];


    return (
        <>
            <section className="pt-10 pb-24 bg-[#f0f7fff7] overflow-hidden">

                <div className="max-w-[1440px] mx-auto">

                    {/* Heading */}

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
                        className="text-center text-[24px] lg:text-[36px] font-[700] text-[#303030]"
                    >
                        Our Gallery
                    </motion.h2>

                    <motion.div
                        initial={{
                            opacity: 0,
                            scaleX: 0,
                        }}
                        animate={{
                            opacity: 1,
                            scaleX: 1,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut",
                        }}
                        className="w-[120px] h-[2px] bg-[#6a1722] mx-auto mt-2 mb-8 lg:mb-16"
                    />

                    {/* Slider */}

                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView={"auto"}
                        spaceBetween={24}
                        loop={true}
                        speed={1000}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                    >
                        {gallery.map((item, index) => (
                            <SwiperSlide
                                key={index}
                                className="!w-[336px]"
                            >
                                <div className="group">

                                    <div className="overflow-hidden rounded-[14px] shadow-[0_4px_12px_rgba(0,0,0,.18)]">

                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={336}
                                            height={281}
                                            className="w-[336px] h-[281px] object-cover transition duration-500 group-hover:scale-110"
                                        />

                                    </div>

                                    <h3 className="mt-5 text-center text-[18px] text-[#333]">
                                        {item.title}
                                    </h3>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>

            </section>
        </>
    )
}

export default OurGallery