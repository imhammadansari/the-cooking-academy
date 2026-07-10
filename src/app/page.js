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

import OurGallery from "./components/OurGallery";
import RedSection from "./components/RedSection";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();

  const programs = [
    {
      title: "School of Hotel/Hospitality Management",
      image: "/images/course-1.webp",
      link: "/signature-school-of-hospitality-management"
    },
    // {
    //   title: "School of Baking and Patisserie Arts",
    //   image: "/images/course-2.webp",
    //   link: "knead-school-of-baking-pastry-arts"
    // },
    {
      title: "School of Culinary Arts Management",
      image: "/images/course-3.webp",
      link: "aroma-school-of-culinary-arts"
    },
    // {
    //   title: "School of Business Administration & Entrepreneurship",
    //   image: "/images/course-4.webp",
    //   link: "school-of-business-administration-entrepreneurship"
    // },
  ];

  const news = [
    {
      image: "/images/awarness.webp",
      title: "Awareness Walk on World Disability Day",
      link: "awareness-walk-on-world-disability-day-5"
    },
    {
      image: "/images/ideas-pakistan.webp",
      title: "Participated in IDEAS PAKISTAN 2022",
      link: "/ideas-pakistan-2022"
    },
    {
      image: "/images/annual-convo.webp",
      title: "6th Annual Convocation 2022",
      link: "6thannualconvocation"
    },
  ];

  const partners = [
    {
      image: "/images/partner-1.webp",
    },
    {
      image: "/images/partner-2.webp",
    },
    {
      image: "/images/partner-3.webp",
    },
    {
      image: "/images/partner-4.webp",
    },
    {
      image: "/images/partner-5.webp",
    },
    {
      image: "/images/partner-6.webp",
    },
    {
      image: "/images/partner-7.webp",
    },
  ]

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

  const heroItems = [
    {
      image: "/images/hero-image.webp",
      title: "Step Inside One Of The Leading Hospitality Institute Of Pakistan",
    },
    {
      image: "/images/hero-image-1.webp",
      title: "Transform your Skills, Transform your life",
    },
    {
      image: "/images/hero-image-2.webp",
      title: "Culinary Arts | Baking & Pastry Arts | Hospitality Management",
    },
    {
      image: "/images/hero-image-3.webp",
      title: "First step to success - Admissions Open",
    },
    {
      image: "/images/hero-image-4.webp",
      title: "Believe & Achieve",
    },
  ]

  const chefVariant = {
    hidden: {
      opacity: 0,
      y: 80,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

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

  const leftVariant = {
    hidden: {
      opacity: 0,
      x: -120,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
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
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };


  return (

    <>

      <section className="relative w-full h-[600px]">
        <Swiper
          navigation
          modules={[Navigation]}
          className="w-full h-full"
        >
          {heroItems.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-[500px] md:h-[600px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  priority={index === 0}
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/10 z-10" />

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-[35px] px-4">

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
                    className="px-4 lg:max-w-[1000px] text-center text-white text-[26px] leading-[34px] lg:text-[48px] lg:leading-[54px] font-bold [text-shadow:0px_4px_4px_rgb(0_0_0_/_70%)]"
                  >
                    {item.title}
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
                    className="flex flex-col lg:flex-row gap-4"
                  >
                    <button onClick={() => router.push('/admissions')} className="bg-[#282733] px-[36px] py-[12px] text-white rounded-full cursor-pointer duration-500 hover:bg-white hover:text-[#282733]">
                      Apply Now
                    </button>

                    <button onClick={() => router.push('/academics')} className="border-2 border-white rounded-full px-[36px] py-[12px] text-white cursor-pointer hover:bg-[#282733] hover:text-white duration-500">
                      Learn More
                    </button>
                  </motion.div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section
        className="relative lg:py-14 bg-center bg-repeat px-4 lg:px-[62px]"
        style={{
          backgroundImage: "url('/images/courses-bg.webp')",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5">

          {/* Chef */}

          <motion.div
            className="flex justify-center"
            variants={chefVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <img
              className="w-[296px] lg:w-[517px] lg:h-[204px]"
              src="/images/chef.webp"
              alt=""
            />
          </motion.div>

          {/* Heading */}

          <motion.h2
            variants={zoomVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-center text-[24px] lg:text-[36px] text-[#303030] mt-2 font-semibold"
          >
            Explore Latest Programs
          </motion.h2>

          <motion.div
            variants={zoomVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-[92px] h-[2px] bg-[#6a1722] mx-auto mt-3 mb-12"
          />

          {/* Cards */}

          <div className="grid lg:grid-cols-2 gap-8">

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
                  height={340}
                  className="h-[290px] w-full object-cover bg-center transition duration-500 group-hover:scale-110"
                />

                {/* Overlay */}

                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(74,0,0,0.83) 100%)",
                  }}
                ></div>
                {/* Title */}

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-8">

                  {/* Heading */}
                  <h3
                    className="
      text-center text-white text-[20px] lg:text-[26px] font-[800] leading-[1.4] w-[296px]
      lg:w-[410px]
      transition-all duration-500 ease-in-out
      group-hover:-translate-y-16
    " style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 25%)" }}
                  >
                    {item.title}
                  </h3>

                  {/* Button */}
                  <button onClick={() => router.push(item.link)}
                    className="
      absolute bottom-8
      px-10 py-3
      rounded-full
      border border-white border-[1px]
      text-white
      text-[15px]
      hover:bg-[#282733] cursor-pointer
      hover:border-[#282733]

      opacity-0
      translate-y-10

      transition-all duration-500 ease-in-out

      group-hover:opacity-100
      group-hover:translate-y-0
    "
                  >
                    View Course
                  </button>

                </div>

              </motion.div>

            ))}

          </div>

          <motion.div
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
            className="w-full mt-13 mb-8 flex items-center justify-center"
          >
            <button onClick={() => router.push('/academics')} className="hover:bg-white hover:text-[#282733] hover:border duration-400 hover:border-[#282733] bg-[#282733] py-[15px] px-[40px] rounded-full text-white cursor-pointer">
              View All Courses
            </button>
          </motion.div>

        </div>
      </section>

      <section
        className="relative lg:h-[460px] bg-center bg-cover bg-no-repeat overflow-hidden py-[66px] px-6 lg:px-[62px]"
        style={{
          backgroundImage: "url('/images/why-us-bg.webp')",
          backgroundAttachment: "fixed",
        }}
      >

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-[#000]/2"></div>
        {/* Content */}

        <div className="relative z-10 max-w-[1440px] mx-auto h-full lg:px-5 flex flex-col lg:flex-row items-center lg:justify-between gap-8 lg:gap-0">
          {/* Left Video */}

          <motion.div
            variants={leftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative w-[353px] h-[266px] rounded-[22px] overflow-hidden shadow-2xl shrink-0"
          >
            <Image
              src="/images/why-choose.webp"
              fill
              alt=""
              className="object-cover"
            />
            {/* 
            <button className="absolute inset-0 flex items-center justify-center">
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
            className="w-full lg:w-[610px] flex flex-col items-center lg:items-start"
          >
            <h2
              className="text-white text-[20px] text-center lg:text-start lg:text-[36px] font-[700] leading-tight"
              style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 50%)" }}
            >
              Why Choose The Cooking Academy Pakistan
            </h2>

            <p
              className="mt-5 text-white text-[16px] leading-[1.6] font-normal text-center lg:text-start"
              style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 50%)" }}
            >
              With over 4500+Alumni, The Cooking Academy is one the leading Hospitality Institutes of Pakistan delivering professional culinary arts, baking & pastry arts, hotel/hospitality management qualifications. Trusted by the most influential hotel & restaurants, The Cooking Academy focuses on hand-on practical training by the industry's expert chefs and instructors.
            </p>

            <button onClick={() => router.push('/academics')} className="mt-6 cursor-pointer py-[10px] px-[35px] rounded-full border-[1.5px] hover:border-none border-white text-white text-[18px] hover:bg-[#282733] hover:text-white transition duration-500">
              Learn More
            </button>

          </motion.div>

        </div>

      </section >

      <section
        className="relative py-10 lg:py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/about-bg.webp')",
        }}
      >
        {/* Left Content */}
        <div className="max-w-[1440px] mx-auto h-full flex items-center px-6 lg:px-[62px]">
          <div className="w-full lg:w-[460px] flex flex-col items-center lg:items-start">

            <h2 className="text-[24px] lg:text-[36px] font-bold text-[#333333]">
              About The Cooking Academy
            </h2>

            <div className="w-[90px] h-[2px] bg-[#6a1722] mt-2 mb-10"></div>

            <div className="grid min-[425px]:grid-cols-2 gap-[24px]">

              <div className="w-[178px] h-[140px] lg:w-[210px] lg:h-[198px] bg-white rounded-[16px] shadow-lg flex flex-col items-center justify-center ">
                <h3 className="text-[24px] lg:text-[36px] font-bold text-[#333]">4500+</h3>
                <p className="text-[16px] lg:text-[18px] font-semibold text-[#333]">
                  Alumni
                </p>
              </div>

              <div className="w-[178px] h-[140px] lg:w-[210px] lg:h-[198px] bg-white rounded-[16px] shadow-lg flex flex-col items-center justify-center">
                <h3 className="text-[24px] lg:text-[36px] font-bold text-[#333]">10+</h3>
                <p className="text-[16px] lg:text-[18px] font-semibold text-[#333]">
                  Courses
                </p>
              </div>

              <div className="w-[178px] h-[140px] lg:w-[210px] lg:h-[198px] bg-white rounded-[16px] shadow-lg flex flex-col items-center justify-center">
                <h3 className="text-[24px] lg:text-[36px] font-bold text-[#333]">4+</h3>
                <p className="text-[16px] lg:text-[18px] font-semibold text-[#333]">
                  Campuses
                </p>
              </div>

              <div className="w-[178px] h-[140px] lg:w-[210px] lg:h-[198px] bg-white rounded-[16px] shadow-lg flex flex-col items-center justify-center">
                <h3 className="text-[24px] lg:text-[36px] font-bold text-[#333]">100+</h3>
                <p className=" text-[16px] lg:text-[18px] font-semibold text-[#333]">
                  Placement Partners
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* <section
        className="py-16 overflow-hidden bg-center bg-repeat px-6 lg:px-[62px]"
        style={{
          backgroundImage: "url('/images/courses-bg.webp')",
        }}
      >

        <div className="z-10 max-w-[1440px] mx-auto">

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.3,
              filter: "blur(8px)",
            }}
            whileInView={{
              opacity: 1,
              scale: [0.3, 1.12, 0.96, 1],
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-center text-[24px] lg:text-[38px] font-semibold text-[#333]"
          >
            News & Events
          </motion.h2>

          <div className="w-[70px] h-[2px] bg-[#6a1722] mx-auto mt-2 mb-8"></div>

          <div className="flex flex-col lg:flex-row justify-center gap-5 lg:px-[20px]">

            {news.map((item, index) => (
              <div
                key={index}
                className="w-full lg:w-[370px] h-full bg-white rounded-[10px] shadow-[0_3px_12px_rgba(0,0,0,.18)] overflow-hidden"
              >
                <div className="p-[10px] pb-0">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full lg:w-[336px] h-[252px] rounded-[8px] object-cover"
                  />
                </div>

                <div className="p-5 flex flex-col gap-2 lg:gap-4">

                  <h3 className="text-[#d72626] text-[18px] font-bold leading-8">
                    {item.title}
                  </h3>

                  <Link
                    href={item.link}
                    className="uppercase text-[#0056d6] text-[14px] font-bold"
                  >
                    CONTINUE READING »
                  </Link>

                </div>
              </div>
            ))}

          </div>


          <div className="flex justify-center">

            <img
              src="/images/decor_1.webp"
              alt=""
              className="hidden pointer-events-none w-[100px] h-[100px] lg:w-[240px] lg:h-[240px]"
            />

            <div
              className="flex justify-center mt-16"
            >
              <motion.button
                onClick={() => router.push('/news-and-events')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="w-[160px] h-[42px] rounded-full bg-[#2f80ed] text-white text-[16px] font-medium shadow-lg hover:bg-[#256dd0] transition cursor-pointer">
                View All
              </motion.button>
            </div>

            <img
              src="/images/decor-_2.webp"
              alt=""
              className="hidden pointer-events-none w-[100px] h-[100px] lg:w-[240px] lg:h-[240px]"
            />

          </div>



        </div>
      </section> */}

      {/* <OurGallery /> */}

      <section
        className="relative bg-center bg-cover bg-no-repeat overflow-hidden py-[50px] lg:py-[80px] px-6 lg:px-[100px]"
        style={{
          backgroundImage: "url('/images/schedule-bg.webp')",
          backgroundAttachment: "fixed",
        }}
      >

        <div className="absolute inset-0 bg-[#000]/15"></div>
        {/* Content */}

        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 flex flex-col items-center">

          <div className="lg:w-[610px] flex flex-col items-center">

            <motion.h2
              initial={{
                opacity: 0,
                scale: 0.65,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true }}
              className="text-white text-[24px] lg:text-[36px] font-bold leading-tight drop-shadow-lg text-center"
            >
              Schedule a Counseling APPOINTMENT
            </motion.h2>

            <motion.p
              initial={{
                opacity: 0,
                scale: 0.65,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true }}
              className="mt-5 text-white text-[16px] lg:text-[18px] leading-[1.6] font-normal text-center"
            >
              To identify & clarify your personal, career and educational goals,
              schedule an in-person counseling appointment. To schedule an
              appointment please call 03318825539 or fill out the form below.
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
              className="mt-6 py-[10px] px-[35px] rounded-full border border-white text-white text-[18px] hover:bg-[#282733] duration-500 hover:text-white transition cursor-pointer"
            >
              Contact Us
            </motion.button>

          </div>

        </div>

      </section>

      <section className="pb-24 pt-12 bg-white">

        <div className="max-w-[1440px] mx-auto">

          {/* Heading */}

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.6,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-center text-[24px] lg:text-[36px] font-semibold text-[#303030]"
          >
            Our Partners
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-[120px] h-[2px] bg-[#6a1722] mx-auto mt-4 mb-8"
          />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.75,
              filter: "blur(12px)",
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Swiper
              slidesPerView={3}
              spaceBetween={30}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 10,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 30,
                },
              }}
              modules={[Autoplay]}
              className="mySwiper"
            >
              {partners.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="flex items-center justify-center h-[140px]">
                    <Image
                      src={item.image}
                      alt=""
                      width={157}
                      height={157}
                      className="object-contain max-h-[157px] w-auto"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <div className="flex justify-center mt-24">
            <motion.button
              initial={{
                opacity: 0,
                scale: 0.2,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                scale: [0.2, 1.15, 0.95, 1],
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, amount: 0.5 }}
              onClick={() => router.push('/contact-us')}
              className="
    w-[205px]
    h-[56px]
    rounded-full
    bg-[#282733]
    text-white
    text-[16px]
    font-[500]
    cursor-pointer
    shadow-[0_5px_12px_rgba(0,0,0,.25)]
    hover:bg-white
    hover:text-[#282733]
    duration-300
  "
            >
              Talk To Us
            </motion.button>
          </div>

        </div>

      </section>

      <section
        className="relative pt-22 pb-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg,#ffffff 0%,#fff4f4 100%)",
          backgroundImage: "url('/images/programs-bg.webp')",
        }}
      >
        {/* Decorations */}

        <img
          src="/images/students-1.webp"
          alt=""
          className="absolute left-0 top-0 w-[100px] h-[100px] lg:w-[200px] lg:h-[200px]"
        />

        <img
          src="/images/students-2.webp"
          alt=""

          className="absolute right-0 -top-0 w-[100px] h-[100px] lg:w-[200px] lg:h-[200px]"
        />

        <div className="max-w-[1440px] mx-auto relative z-10 px-4 lg:px-[62px]">

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.6,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-center text-[24px] lg:text-[38px] font-semibold text-[#333]">
            Students Have to Say
          </motion.h2>

          <div className="w-[90px] h-[2px] bg-[#6a1722] mx-auto mt-4 mb-16"></div>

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
              <SwiperSlide key={index} className="py-5 px-1 lg:px-5 mb-8 flex items-center">

                <div className="bg-white min-h-[400px] w-full lg:max-w-[350px] mx-auto px-[20px] py-[14px] rounded-md shadow-[0_0_10px_rgba(0,0,0,0.12)]">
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

      <RedSection heading={"Be a Part of Our Institute"} para={"Where you will be inspired to develop your passion for Culinary Arts, Baking & Pastry Arts and Hospitality Management"} buttonText={"Join The Cooking Academy"} link="/admissions#admission-form" />

    </>
  );
}
