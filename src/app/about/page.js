"use client"
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import TopBar from '../components/TopBar'
import Image from 'next/image';
import { motion } from "framer-motion";

import { Autoplay } from "swiper/modules";

import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import RedSection from '../components/RedSection';
import { useRouter } from 'next/navigation';

const page = () => {

    const teamMembers = [
        {
            image: "/images/team-1.webp",
            name: "Muhammad Ameen",
            designation: "Co-Founder & CEO"
        },
        {
            image: "/images/team-2.webp",
            name: "Mubeen A. Durrani",
            designation: "Co-Founder & Director"
        },
        {
            image: "/images/team-3.webp",
            name: "Sheikh Khalid Ahmed",
            designation: "Managing Director"
        },
        {
            image: "/images/team-4.webp",
            name: "Shahana Aleem",
            designation: "Admissions Advisor"
        },
        {
            image: "/images/team-5.webp",
            name: "Amna Waseem",
            designation: "Front Desk Officer"
        },
        {
            image: "/images/team-6.webp",
            name: "Chef Syed Yousaf Ali",
            designation: "Lead Trainer, Aroma School of Culinary Arts"
        },
        {
            image: "/images/team-7.webp",
            name: "Chef Saima Zaki",
            designation: "Lead Trainer, Knead School of Baking & Pastry Arts"
        },
        {
            image: "/images/team-8.webp",
            name: "Chef Kanwal Mehmood",
            designation: "Trainer, Knead School of Baking & Pastry Arts"
        },
        {
            image: "/images/team-9.webp",
            name: "Affan Ahmed",
            designation: "Trainer, Signature School of Hotel Management"
        },
        {
            image: "/images/team-10.webp",
            name: "Anum Khan",
            designation: "Trainer, Signature School of Hotel Management"
        },
        {
            image: "/images/team-11.webp",
            name: "Chef Raheela Ather",
            designation: "Trainer, Knead School of Baking & Pastry Arts"
        },
        {
            image: "/images/team-12.webp",
            name: "Chef Razia",
            designation: "Trainer, Aroma School of Culinary Arts"
        },
        {
            image: "/images/team-13.webp",
            name: "Chef Waqas",
            designation: "Trainer, Aroma School of Culinary Arts"
        },
        {
            image: "/images/team-14.webp",
            name: "Sheikh Abdul Basit",
            designation: "Commis II, Knead School of Baking & Pastry Arts"
        },
        {
            image: "/images/team-15.webp",
            name: "Chef Saeeda",
            designation: "Trainer, Knead School of Baking & Pastry Arts"
        },
    ]

    const accreditations = [
        {
            image: "/images/affitliations-1.webp",
            title: "ETON COLLEGE CANADA",
            description:
                "Eton College Canada is one of the finest hospitality & tourism institutes that opened its doors in July, 2003 in Vancouver, British Columbia. Designated by the Private Training",
        },
        {
            image: "/images/affitliations-2.webp",
            title: "NATIONAL VOCATIONAL & TECHNICAL TRAINING COMMISSION (NAVTTC)",
            description:
                "NAVTTC is an apex body at national level to regulate, facilitate and provide policy direction in Vocational & Technical Training. The Commission is establishing and promoting linkages among various stakeholders existing at national as well as international level.",
        },
        {
            image: "/images/affitliations-3.webp",
            title: "Trade Testing Board (T.T.B)",
            description:
                "Trade Testing Board with a mission to assess the competencies of skilled workforce through transparent evaluation system and certify them at national & international skills standards was constituted in Pakistan under national training ordinance in 1980.",
        },
        {
            image: "/images/affitliations-4.webp",
            title: "Sindh Technical Education & Vocational Training Authority (STEVTA)",
            description:
                "STEVTA, Government of Sindh was established to develop qualitative of workforce meeting local and international labor market needs by ensuring excellence in training through research & development, effective management and regulation of TEVT setup in the Province. STEVTA assist and establish institutions in collaboration with provide sector to promote Technical, Vocational and in-plant training and development to the youth and The Cooking Academy is one of them whom they have partnered to provide vocational training in the fields of Culinary Arts, Patisserie and Hotel Management in Pakistan and around the globe.",
        },
        {
            image: "/images/affitliations-5.webp",
            title: "Sindh Board of Technical Education (SBTE)",
            description:
                "Sindh Board of Technical Education (SBTE) was established under Sindh Ordinance No. XVI of 1970 to replace the defunct West Pakistan Board of Technical Education. The Board is responsible to organize, regulate, develop and control technical, vocational, industrial and commercial education in the province of Sindh.",
        },
        {
            image: "/images/affitliations-6.webp",
            title: "Benazir Bhutto Shaheed Human Resource Research & Development Board (BBSHRRDB)",
            description:
                "Benazir Bhutto Shaheed Human Resource Research & Development Board [BBSHRRDB] was initiated in the year 2008 which has trained 292,000 (Approx) educated, semi-literate, uneducated youth [18 to 35 Years] in 389 trades of 89 employable sectors with an objective to facilitate them for employment and curtail poverty.",
        },
        {
            image: "/images/affitliations-7.webp",
            title: "Skills International",
            description:
                "Skills International has made defining inroads into the TVET sector of Pakistan having positioned itself as a provider of technical assistance & capacity building. Working with some iconic institutions, out of which The Cooking Academy is one of them, it has helped to deliver quality technical & vocational training that impart employable skills, which meet international standards",
        },
    ];

    const router = useRouter();

    const partners = [
        {
            image: "/images/partner-excellence-1.webp",
        },
        {
            image: "/images/partner-excellence-2.webp",
        },
        {
            image: "/images/partner-excellence-3.webp",
        },
        {
            image: "/images/partner-excellence-4.webp",
        },
        {
            image: "/images/partner-excellence-5.webp",
        },

    ]

    const cardVariant = {
        hidden: {
            opacity: 0,
            rotateY: -90,
            transformOrigin: "left center",
        },
        visible: {
            opacity: 1,
            rotateY: 0,
            transition: {
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    const [expandedCard, setExpandedCard] = useState(null);


    return (
        <>
            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-red-600 border-b-4"
                style={{
                    backgroundImage: "url('/images/about-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>About Us</motion.h1>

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

            <section className='mt-[30px] px-4 lg:px-[273px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col items-center'>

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
                        About Us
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
                        className="w-[80px] h-[2px] bg-[#FF0000] mx-auto mt-1 mb-6 lg:mb-12"></motion.div>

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
                        The Cooking Academy Institute of Hospitality Management launched its first campus in Karachi in May 2017 with an ambition to bring international level training and education for the students in the fields of baking and pastry arts, culinary arts and hospitality management.
                        <br />

                        By keeping in mind the need of more prominent and highly skilled work force in hospitality sector in Pakistan, The Cooking Academy established an institute which caters to deliver the best teaching and training facility to its students for their career development and to eradicate unemployment from Pakistan.

                        <br />
                        Through The Cooking Academy’s platform, youth of Pakistan will learn to enhance their skills and abilities by our professional trainers to make their life better and be the leading entrepreneurs of tomorrow.

                    </motion.p>

                </div>

            </section>

            <section className='mt-[30px] lg:mt-[60px] px-4 lg:px-[70px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col items-center'>

                    <div className='flex justify-between gap-4 items-center w-full'>
                        <div className='flex-1 bg-black h-[1px]'></div>
                        <img src='/images/cooking-logo.webp' className='w-[120px] lg:w-[212px]' />
                        <div className='flex-1 bg-black h-[1px]'></div>

                    </div>


                    <div className='flex flex-col items-center'>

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
                            className='text-[24px] lg:text-[36px] text-black mt-[30px] font-[700]'>
                            Mission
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
                            className="w-[80px] h-[2px] bg-[#FF0000] mx-auto mt-[1px] lg:mt-[2px] mb-6"></motion.div>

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
                            Our Mission is to provide quality training in the Culinary & Hospitality Industry by creating a challenging learning environment that encourages high expectations for success.

                        </motion.p>

                    </div>

                    <div className='flex flex-col items-center'>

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
                            className='text-[24px] lg:text-[36px] text-black mt-[30px] font-[700]'>
                            Vission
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
                            className="w-[80px] h-[2px] bg-[#FF0000] mx-auto mt-[1px] lg:mt-[2px] mb-6"></motion.div>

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
                            Our dream is to become a leading culinary & hospitality institution around the world.

                        </motion.p>

                    </div>

                </div>

            </section>

            <section id="meet-the-team" className='mt-[90px] px-4 lg:px-[62px]'>

                <div className='max-w-[1440px] flex flex-col'>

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
                        className='text-[24px] lg:text-[36px] font-[700] text-center'>Meet The Team </motion.h1>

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
                        className="w-[80px] h-[2px] bg-[#FF0000] mx-auto mt-[2px] mb-6"></motion.div>

                    <div className='grid grid-cols-2 lg:grid-cols-5 mt-[30px] gap-y-10 gap-x-6 lg:gap-x-0'>

                        {teamMembers.map((item, index) => {
                            return (

                                <motion.div
                                    key={index}
                                    variants={cardVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.12,
                                    }}
                                    style={{
                                        perspective: 1200,
                                        transformStyle: "preserve-3d",
                                    }}
                                    className="flex flex-col gap-3"
                                >
                                    <img
                                        className="w-[198px] h-[198px]"
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="flex flex-col gap-[1px]">
                                        <h1 className="font-semibold text-[18px]">{item.name}</h1>
                                        <p className="text-[14px]">{item.designation}</p>
                                    </div>
                                </motion.div>
                            )
                        })}

                    </div>

                </div>

            </section>

            <section id='accreditations' className=" py-14 lg:py-24 bg-white px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto lg:px-4">

                    <motion.h2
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
                        className="text-center text-[24px] lg:text-[36px] font-[700] text-[#303030]">
                        Accreditations & Affiliations
                    </motion.h2>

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
                        className="w-[90px] h-[2px] bg-[#ff2020] mx-auto mt-2"></motion.div>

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
                        className="lmax-w-[1440px] mx-auto mt-2 text-center text-[16px] lg:text-[17px] text-[#2e2e2e]">
                        The Cooking Academy is proud to announce that we are affiliated and accredited
                        by institutions in Pakistan, Canada and U.K. which have given us a
                        platform to provide our students with certified training programs which
                        are recognized as a symbol of excellence in hospitality industry around
                        the world.
                    </motion.p>

                    {/* Cards */}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                        {accreditations.map((item, index) => (

                            <motion.div
                                key={index}
                                variants={cardVariant}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.12,
                                }}
                                style={{
                                    perspective: 1200,
                                    transformStyle: "preserve-3d",
                                }}
                                className="rounded-[10px] shadow-[0_4px_15px_rgba(0,0,0,.18)] overflow-hidden"
                            >

                                {/* Top */}

                                <div className="flex items-center justify-center">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="object-cover lg:w-[350px] h-[235px]"
                                    />

                                </div>

                                {/* Bottom */}

                                <div className="px-[24px] py-5 lg:py-8">

                                    <h3 className="text-[#d92323] text-[18px] font-[700] uppercase">
                                        {item.title}
                                    </h3>

                                    <p className="text-black text-[14px] mt-3">
                                        {expandedCard === index
                                            ? item.description
                                            : item.description.length > 120
                                                ? item.description.slice(0, 120) + "..."
                                                : item.description}
                                    </p>

                                    {item.description.length > 120 && (
                                        <button
                                            onClick={() =>
                                                setExpandedCard(expandedCard === index ? null : index)
                                            }
                                            className="mt-2 lg:mt-5 cursor-pointer text-[#005fd4] font-[600] text-[13px] hover:underline"
                                        >
                                            {expandedCard === index ? "Read Less" : "Read More"}
                                        </button>
                                    )}

                                </div>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </section>

            <section className="bg-white py-16 px-4 overflow-hidden">
                <div className="max-w-[1440px] mx-auto">

                    {/* Heading */}
                    <div className="flex flex-col items-center">

                        <motion.h2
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
                            className="text-center text-[24px] lg:text-[36px] font-[700] text-[#303030]">
                            Partners in Excellence
                        </motion.h2>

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
                            className="w-[120px] h-[2px] bg-[#ff0000] my-3"></motion.div>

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
                            className="max-w-[1110px] text-center text-[16px] lg:text-[17px] text-[#2e2e2e] mb-12">
                            The Cooking Academy is proud to announce that we have signed MOU with some
                            prestigious organizations in Pakistan which have given us a platform to
                            provide our students with industrial placements and also to promote and
                            strengthen the Hospitality Industry of Pakistan.
                        </motion.p>

                    </div>

                    {/* Slider */}

                    <Swiper
                        modules={[Autoplay]}
                        loop={true}
                        speed={5000}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        allowTouchMove={false}
                        breakpoints={{
                            0: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 30,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 40,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 50,
                            },
                        }}
                        className="w-full"
                    >
                        {partners.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="flex items-center justify-center h-[140px] px-2">

                                    <Image
                                        src={item.image}
                                        alt={`Partner ${index + 1}`}
                                        width={180}
                                        height={120}
                                        className="max-h-[100px] lg:max-h-[120px] w-auto object-contain"
                                    />

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </section>

            <section id='work-with-us'
                className="relative h-[400px] lg:h-[545px] bg-center bg-cover bg-no-repeat overflow-hidden  lg:py-[66px] px-4 lg:px-[100px]"
                style={{
                    backgroundImage: "url('/images/why-us-bg.webp')",
                    backgroundAttachment: "fixed",
                }}
            >

                <div className="absolute inset-0 bg-[#000]/15"></div>
                {/* Content */}

                <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 flex items-center justify-center">

                    <div className="w-full flex flex-col items-center justify-center">

                        <motion.h2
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
                            className="text-white text-[26px] lg:text-[56px] font-[700] leading-tight drop-shadow-lg text-center">
                            Work With Us
                        </motion.h2>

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
                            className="mt-3 lg:mt-5 text-white text-[16px] leading-[1.6] font-normal lg:w-[666px] text-center">
                            Are you looking for a job at The Cooking Academy? Whether you enjoy teaching and training, hospitality & events or working in a team, there might be a role for you at The Cooking Academy.
                        </motion.p>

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
                            className="mt-3 lg:mt-[10px] text-white text-[16px] leading-[1.6] font-normal lg:w-[666px] text-center">
                            Apply now at hr@skillsvalley.pk or fill out the form below.
                        </motion.p>

                        <motion.button
                            initial={{
                                opacity: 0,
                                scale: 0.3,
                                filter: "blur(6px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                scale: [0.3, 1.15, 0.95, 1],
                                filter: "blur(0px)",
                            }}
                            transition={{
                                duration: 0.9,
                                ease: "easeOut",
                            }}
                            viewport={{ once: true, amount: 0.5 }}
                            className="mt-3 lg:mt-6 py-[15px] px-[35px] rounded-full border border-white text-white text-[18px]  hover:bg-white hover:text-black transition">
                            Apply Now
                        </motion.button>

                    </div>

                </div>

            </section>

            <section className="py-14 lg:py-24 bg-white px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto lg:px-4">

                    {/* Heading */}

                    <motion.h2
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
                        className="text-center text-[24px] lg:text-[36px] font-[700] text-[#303030]">
                        Become a Partner
                    </motion.h2>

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
                        className="w-[110px] h-[2px] bg-[#ff2020] mx-auto mt-2 mb-6 lg:mb-10"></motion.div>

                    <div className="flex flex-col lg:flex-row gap-7 items-center">


                        <div className="lg:w-1/2 overflow-hidden rounded-[8px]">

                            <img
                                src='/images/become-partner-1.webp'
                                alt=""

                                className="w-full h-full object-cover hover:scale-110 transition duration-700"
                            />

                        </div>

                        <div className='lg:w-1/2 flex flex-col justify-center'>

                            <motion.h3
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
                                className="text-[#cf2227] text-[22px] lg:text-[36px] font-[700] leading-[1.15]">
                                Together we can, Together we grow!
                            </motion.h3>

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
                                className="mt-3 lg:mt-5 text-[16px] leading-[23px]">
                                Being our partner means a relationship built on respect,
                                trust, knowledge sharing, innovation and shared vision
                                of providing the highest quality hospitality training.
                            </motion.p>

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
                                className="mt-2 text-[16px] leading-[23px]">
                                Whether you want to partner for students placement,
                                events or for a long-term understanding, contact us
                                today to join hands and synergize.
                            </motion.p>

                            <motion.button
                                onClick={() => router.push('/contact-us')}
                                initial={{
                                    opacity: 0,
                                    scale: 0.3,
                                    filter: "blur(6px)",
                                }}
                                whileInView={{
                                    opacity: 1,
                                    scale: [0.3, 1.15, 0.95, 1],
                                    filter: "blur(0px)",
                                }}
                                transition={{
                                    duration: 0.9,
                                    ease: "easeOut",
                                }}
                                viewport={{ once: true, amount: 0.5 }}
                                className="w-[170px] mt-6 rounded-full border-2 border-[#303030] text-[18px] cursor-pointer font-medium hover:bg-[#0D5CC8] hover:border-[#0D5CC8] hover:text-white transition duration-300 py-[12px] px-[35px]">
                                Contact Us
                            </motion.button>

                        </div>

                    </div>

                </div>

            </section>

            <section id='hire-graduates'>
                <RedSection heading={"Hire our Graduates /Host an Intern"} para={"When employers hire The Cooking Academy students, they can feel confident that they are hiring individuals who are not only trained and highly-qualified to do work in their field, but also have the necessary skills. Want to Hire Skills Vallian? Contact us now so we can assist you with our hiring needs."} buttonText={"Contact"} />

            </section>
        </>
    )
}

export default page