import React from 'react'
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';

const RedSection = ({ heading, para, buttonText, link }) => {

    const router = useRouter();
    return (
        <>
            <section className="relative w-full overflow-hidden py-10 md:py-16 bg-[radial-gradient(101.46%_844.91%_at_101.46%_29.46%,rgba(255,30,30,0.78)_0%,rgba(221,0,0,0.9)_50.17%,rgba(255,67,67,0.83)_100%)]"
            >

                {/* Left image - graduate */}
                <img
                    src="/images/graduate-student.webp"
                    alt="Graduate student"
                    className="absolute left-0 bottom-0 h-[100px] lg:h-[290px] object-contain"
                />

                {/* Right image - chef */}
                <img
                    src="/images/chef-student.webp"
                    alt="Chef"
                    className="absolute right-0 bottom-0 h-[100px] lg:h-[310px] object-contain"
                />

                {/* Center content */}
                <div className="relative z-10 lg:w-[666px] mx-auto text-center px-4">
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
                        className="text-[24px] lg:text-[40px] font-bold text-white mb-4"
                        style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 50%)" }}
                    >
                        {heading}
                    </motion.h2>


                    <motion.p
                        initial={{
                            opacity: 0,
                            scale: 0.6,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 1.4,
                            delay: 0.2,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="text-white/90 text-[16px] lg:text-[18px] mb-8"
                        style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 50%)" }}
                    >
                        {para}
                    </motion.p>


                    <motion.button
                        onClick={() => router.push(link)}
                        initial={{
                            opacity: 0,
                            scale: 0,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 180,
                            damping: 10,
                            delay: 0.5,
                        }}
                        viewport={{ once: true }}
                        className="border border-white text-white rounded-full px-[35px] py-[10px] font-medium hover:bg-white hover:text-[#6a1722] transition-colors cursor-pointer"
                    >
                        {buttonText}
                    </motion.button>
                </div>
            </section>
        </>
    )
}

export default RedSection