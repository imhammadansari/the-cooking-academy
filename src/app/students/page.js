"use client"

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import 'swiper/css/navigation';

const page = () => {

    const testimonials = [
        {
            image: "/images/testimonial-1.webp",
            name: "Sadaf Nousheen",
            designation: "Owner Cakes & Crisps",
            text: "I’m Sadaf Nousheen, a pastry chef with a passion for sugar art and modern cakes. I completed my International Baking & Patisserie Arts Diploma from The Cooking Academy and now run an online bakery business called Cakes & Crisps. Customers know me as Sadaf Pastry Chef, and I bake 8 to 10 items daily",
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
        {
            image: "/images/testimonial-4.webp",
            name: "Rahela Athar",
            designation: "",
            text: "I am Rahela, a Professional Pastry Chef and Instructor. I worked as an instructor in an institute while running my own online baking business called ” Happy Treats by Rahela ” on Instagram since 2018. Baking is my passion, and I love to share my knowledge with others, which I have gathered over the years.",
        },
        {
            image: "/images/testimonial-5.webp",
            name: "Ayesha Akbar",
            designation: "Events Executive DreamWorld Resort, Hotel & Golf Course",
            text: "The Cooking Academy was a life-changing experience for me. I grew both professionally and personally, thanks to the people I met there. It provided me with a stepping stone for my career development, and I feel renewed and uplifted because of it.",
        },
        {
            image: "/images/testimonial-6.webp",
            name: "Bushra Mazhar",
            designation: "",
            text: "I’m Chef Bushra Mazhar, The Cooking Academy played a significant role in my success, providing me with a Baking Certificate and International Culinary Diploma. Thanks to the excellent chefs and staff, I now run a thriving home-based business. Joining The Cooking Academy was the best decision I’ve made.",
        },
        {
            image: "/images/testimonial-7.webp",
            name: "Sobia Muneeb",
            designation: "Owner, Sobieezz 'The Bakery of Chocolate Cakes'",
            text: "I’m Sobia Muneeb Siddiqui, a Cake Artist with an International Baking and Pastry Arts diploma from The Cooking Academy. I offer baking classes at home while exploring new recipes and innovative ideas for my brand, Sobieezz 'The Bakery of Chocolate Cakes'.",
        },
        {
            image: "/images/testimonial-8.webp",
            name: "Kainat Javed",
            designation: "Chef at Knead Cafe",
            text: "Hi! I completed a Culinary Art Diploma from The Cooking Academy. It inspired me to become a professional chef. My journey at The Cooking Academy was amazing, and today I proudly work at Knead Cafe, where I continue to grow as a responsible chef.",
        },
        {
            image: "/images/testimonial-9.webp",
            name: "Saba Farhan",
            designation: "Reservation Officer, Regent Plaza Hotel & Convention Center",
            text: "I completed my Hotel Management course from The Cooking Academy while raising my two children. The supportive teachers and balanced practical and theoretical training helped me secure a great job even before completing the course.",
        },
        {
            image: "/images/testimonial-10.webp",
            name: "Bassit Saleem",
            designation: "Chef at Grand Hyatt Abu Dhabi",
            text: "The Cooking Academy helped me pursue my passion for culinary arts by providing the knowledge and practical skills I needed. With my teachers' guidance, I applied for a position in Abu Dhabi and successfully achieved my dream of becoming a professional chef.",
        },
        {
            image: "/images/testimonial-11.webp",
            name: "Kanwal Mehmood",
            designation: "Chef",
            text: "\"Chef\" is more than just a title for me—it is an honor. My profession is my hobby, my passion, and my life. Every day I strive to improve myself so I can become an even better chef.",
        },
    ];

    const topVariant = {
        hidden: {
            opacity: 0,
            y: -80,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.9,
                ease: "easeOut",
            },
        },
    };

    const leftVariant = {
        hidden: {
            opacity: 0,
            x: -120,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.9,
                ease: "easeOut",
            },
        },
    };

    const rightVariant = {
        hidden: {
            opacity: 0,
            x: 120,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.9,
                ease: "easeOut",
            },
        },
    };


    return (
        <>
            <section
                className="relative w-full h-[225px] lg:h-[480px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/students-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>Students</motion.h1>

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

            <section id='life-at-cc' className='mt-[30px] px-4 lg:px-[63px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col items-center'>

                    <motion.h1
                        variants={topVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 1
                        }}
                        className="text-[24px] lg:text-[36px] font-[700] text-black"
                    >
                        Life at Cooking Academy
                    </motion.h1>

                    <motion.div
                        variants={topVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-6 lg:mb-12"
                    />

                    <div className='flex flex-col lg:flex-row gap-[20px] lg:gap-[50px] w-full'>

                        <motion.img
                            variants={leftVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            src="/images/life-at-img.webp"
                            className="lg:w-[540px] h-[289px] lg:h-[396px]"
                        />

                        <motion.div
                            variants={rightVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                                duration: 0.9,
                                delay: 0.2,
                            }}
                            className="flex flex-col gap-[25px] lg:gap-[30px]"
                        >

                            <div className='flex flex-col gap-2 lg:gap-1'>
                                <h1 className='text-[#6a1722] text-[24px] lg:text-[36px] font-[700] '>
                                    Recourses & Facilities
                                </h1>

                                <p className='text-[15px] lg:text-[17px]'>
                                    The Cooking Academy has a purpose-built campus with modern classrooms, kitchens, and training facilities for learning cooking, baking, and management. All classrooms have internet access, and the institute invests in its infrastructure, including the library, computer equipment, and kitchens

                                </p>

                            </div>

                            <div className='flex flex-col gap-1'>
                                <h1 className='text-[#6a1722] text-[24px] lg:text-[36px] font-[700]'>
                                    Student Activities
                                </h1>

                                <p className='text-[15px] lg:text-[17px]'>
                                    The Cooking Academy offers a vibrant student life with a range of student-organized entertainment and events throughout the year, including expos, seminars, talk shows, cooking and baking competitions, industry visits, festivals, and more. The campus has a strong sense of community, and students are interested in cultural vibrancy

                                </p>

                            </div>


                        </motion.div>

                    </div>

                </div>

            </section>

            <section id="pride-of-cc"
                className="relative pt-22 pb-20 overflow-hidden"
                style={{
                    background:
                        "linear-gradient(180deg,#ffffff 0%,#fff4f4 100%)",
                    backgroundImage: "url('/images/programs-bg.webp')",
                }}
            >

                <div className="max-w-[1440px] mx-auto relative z-10 px-4 lg:px-[62px]">

                    <motion.h2
                        variants={topVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 1
                        }}
                        className="text-center text-[24px] lg:text-[36px] font-[700] text-[#333]">
                        Pride of The Cooking Academy (Success Stories)
                    </motion.h2>

                    <motion.div
                        variants={topVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="w-[90px] h-[2px] bg-[#6a1722] mx-auto mt-4 mb-4"
                    />

                    <motion.p
                        variants={topVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 1
                        }}
                        className="text-[15px] lg:text-[17px] text-center mb-4">The Cooking Academy has produced many illustrious alumni, whose contributions at national and international hospitality industry have been significant.
                        <br />
                        Our Alumni are of the highest calibre and repute. We always recognize our alumni wh have distinguished themselves through their work and have made the institute proud.

                    </motion.p>


                    <Swiper
                        className="py-8"
                        modules={[Pagination, Autoplay]}
                        slidesPerView={3}
                        spaceBetween={0}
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
                            <SwiperSlide key={index} className="py-5 px-5 mb-8">

                                <div className="bg-white min-h-[400px] w-[350px] px-[20px] py-[14px] rounded-md shadow-[0_0_10px_rgba(0,0,0,0.12)]">
                                    <div className="flex justify-center">

                                        <Image
                                            src={item.image}
                                            alt=""
                                            width={100}
                                            height={100}
                                            className="rounded-full object-cover"
                                        />

                                    </div>

                                    <p className="mt-4 text-center text-[16px] leading-[26px]">
                                        {item.text}
                                    </p>

                                    <h4 className="mt-4 text-center text-[16px]">
                                        <span className="font-[600]">{item.name}</span>
                                        <span className="text-[#777]">
                                            {item.designation ? ` - ${item.designation}` : ""}
                                        </span>
                                    </h4>

                                    <p className="text-center text-gray-500 text-[18px]">

                                    </p>

                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </section>


            <section id='alumni'
                className="relative h-[685px] lg:h-[460px] bg-center bg-cover bg-no-repeat overflow-hidden py-[66px] px-4 lg:px-[100px]"
                style={{
                    backgroundImage: "url('/images/alumni-bg.webp')",
                    backgroundAttachment: "fixed",
                }}
            >

                {/* Dark Overlay */}

                <div className="absolute inset-0 bg-[#000]/15"></div>
                {/* Content */}

                <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0">
                    {/* Left Video */}

                    <motion.div
                        variants={leftVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="relative w-[353px] h-[266px] rounded-[22px] overflow-hidden shadow-2xl shrink-0"
                    >
                        <Image
                            src="/images/alumni.webp"
                            fill
                            alt=""
                            className="object-cover"
                        />

                        {/* <button className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[92px] h-[92px] rounded-full border-[3px] border-white bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                <FaPlay className="text-white ml-[6px]" size={32} />
                            </div>
                        </button> */}
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        variants={rightVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="w-full lg:w-[610px] text-center lg:text-start"
                    >
                        <h2 className="text-white text-[24px] lg:text-[36px] font-[700] leading-tight drop-shadow-lg">
                            Alumni
                        </h2>

                        <p className="mt-3 lg:mt-5 text-white text-[16px] leading-[1.6] font-normal">
                            You are and will always be a part of the institute. As a The Cooking Academy
                            graduate, you are a part of a community of over 5000 students around the
                            globe. This ever growing community embodies the SV spirit and is a lifelong
                            advocate of the The Cooking Academy experience.
                        </p>

                        <button className="mt-6 cursor-pointer py-[10px] px-[35px] rounded-full border border-white text-white text-[18px] hover:bg-[#282733] hover:text-white duration-500 transition">
                            Learn More
                        </button>
                    </motion.div>

                </div>


            </section>
        </>
    )
}

export default page