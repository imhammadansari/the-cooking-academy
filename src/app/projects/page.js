"use client"
import React from 'react';
import { motion } from "framer-motion";

const page = () => {
    return (
        <>

            <section
                className="relative w-full h-[225px] lg:h-[480px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/projects-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center"
                        style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}
                    >
                        Projects
                    </motion.h1>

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
                        className="w-[80px] h-[2px] bg-white mx-auto mt-3 mb-12"
                    />

                </div>

            </section>

            <section id='chef' className='mt-[30px] px-4 lg:px-[62px]'>
                <div className='max-w-[1440px] mx-auto flex flex-col'>

                    <h1 className='text-[24px] lg:text-[36px] font-[700] text-black text-center'>
                        Projects
                    </h1>

                    <div className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-6 lg:mb-12"></div>

                    <h1 className='text-[22px] lg:text-[30px] font-[700] text-[#6a1722]'>Culinary and Hospitality Excellency Forum (CHEF)</h1>
                </div>

            </section>

            <section className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col'>

                        <div className='w-full flex flex-col items-center'>

                            <div className='w-full flex flex-col items-center'>
                                <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                                    <div className="flex-1 h-[1px] bg-black"></div>
                                    <img className="w-[150px] lg:w-[300px]" src="/images/pakistan-chef.webp" />
                                    <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                                </div>

                                <img className='w-full mt-10' src='/images/projects-image.webp' />
                            </div>

                        </div>

                        <p className='text-[15px] lg:text-[16px] mt-6'>The hospitality Industry is the largest and fastest-growing line of business in the world. As this industry fills out the space rapidly and effectively so there is much more to explore and experience. We undergo the difficulties of Hospitality professionals, no forum is available to shield, exchange views and focus on it.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>Here, CHEF is providing us a platform where we can discuss, and share views, professional development, and improvement in skills and abilities networking with other chefs, and certifications. </p>

                        <h2 className=' text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Who we are?</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>We are a community and rostrum for chefs and hospitality professionals in every aspect of their perspectives where their culture, norms, background, values, and status look towards finer and flourish hereafter for their selves not only for the betterment of the future, to build relationships between national and international professionals.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Aim & Objectives</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>To provide a platform in the professional lives of Pakistani chefs and hospitality industrialists through higher education, strengthen and make headway in training, apprenticeships, and certifications to develop a fraternal bond of praise, honor, and trustworthiness between domestic and international professionals.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Membership</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>To robust monitoring of educational techniques, career training sessions, professional grooming, authentic and relevant strategy to build and polish chefs as well as hospitality competent.
                            <br />
                            After having memberships, associates are able to avail of multiple services and help enhance the art and efficiency of work. Raise voices for professional rights and ethical justice, free training and guidance sessions, attend to get knowledge and apprehension from seminars as well, initiation and introduction of international standards, discussion and exchange of information, detain and not only hold national competitions among institutes and top-notch but also can participate in international competitions.
                        </p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Services</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>As specified, the Culinary and Hospitality Excellency Forum (CHEF) is a plan of action where issues related to chefs and hospitality proficiency will get highlighted, screened, and considered. Services concern the CHEF to make experts in their field through maintaining of enlightenment of courses, practice, seminars, and competition.
                        </p>

                        <ul className='mt-4 space-y-2'>


                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Job Placement </span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Training</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Seminars (National & International)</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Competitions between chefs/baking (National & International)</span>
                            </li>

                        </ul>
                        <p className='text-[15px] lg:text-[16px] mt-4'>
                            Hospitality is the world’s largest and fastest-growing industry. We are dealing with the issues of hospitality professionals, and there is no platform available to shield, exchange ideas, and focus on them. The Culinary and Hospitality Excellence Forum (CHEF) is an initiative designed to draw attention to, evaluate, and discuss matters of relevance to chefs and hospitality professionals. In short, CHEF aims to provide a place for discussion, sharing opinions, professional growth, networking, and certification. Your membership will give you access to in-depth analysis of educational practices, career development workshops, opportunities to sharpen your professional appearance and a tried-and-true method for fostering the next generation of accomplished chefs and hospitality competent. The CHEF’s services revolve around its primary goal of helping its members become more knowledgeable in their fields by providing them with regular access to educational resources like classes, exercises, seminars, and even competitions.
                        </p>

                    </div>



                </div>

            </section>

            <section id='yep' className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col'>
                        <h1 className='text-[22px] lg:text-[30px] font-[700] text-[#6a1722] mt-4 mb-8'>Youth Entrepreneurship Program (YEP)</h1>

                        <div className='w-full flex flex-col items-center'>

                            <div className='w-full flex flex-col items-center'>
                                <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                                    <div className="flex-1 h-[1px] bg-black"></div>
                                    <img className="w-[150px] lg:w-[300px]" src="/images/yep-image.webp" />
                                    <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                                </div>

                                <img className='w-full mt-10' src='/images/projects-image.webp' />
                            </div>
                        </div>

                        <p className='text-[15px] lg:text-[16px] mt-6'>In Youth Entrepreneurship Program (YEP), we provide integrated packages of support to our youth to start sustainable businesses which create jobs and innovations.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>What we do</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>We listen, we plan and then we help get you started on the journey.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>We enable our youth to create enterprises that can create jobs, and bring innovations and new trading opportunities to other businesses in the hospitality sector.</p>

                        <ul className='mt-4 space-y-2'>


                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Interactive and supportive workshops along with field assignments.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Help individuals develop their business idea into actionable plans.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Coaching and mentoring are reasonable salaries provided during the critical start-up phase.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Qualified participants receive and proportion of the profit.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Deserving students also receive financial assistance.</span>
                            </li>

                        </ul>

                        <p className='text-[15px] lg:text-[16px] mt-4'>
                            YEP (Youth Entrepreneurship Program) provides you with full-time training and mentoring to develop your own hospitality business which is led by a team leader who is an experienced self-employment professional.
                        </p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>
                            While in the program you will develop a comprehensive business plan under the supervision of an experienced entrepreneur and then launch your business under the name of Knead Mobile Café which is part of the The Cooking Academy network.
                        </p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Technical Training</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>Young entrepreneurs need support with every stage of their business development from industry training to advance levels of business and financial management. YEP, members work with young entrepreneurs to ensure that they all have the technical support they need to succeed.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Financial support</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>YEP provides young deserving entrepreneurs with an interest free/ loan to cover the expenses of starting or growing their business.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Mentoring</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>YEP, pairs all young entrepreneurs with an experienced business mentor who is on hand to guide them through the challenging early stages of establishing a business.</p>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>How we work as a network</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>Our students who are interested in business can be YEP members through The Cooking Academy’s platform.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>A network team coordinates and leads this activity with additional responsibilities for driving network growth, quality, and performance.</p>

                        <ul className='mt-4 space-y-2'>


                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>We engage, analyze and act and then deliver to a customer.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>We strengthen you by collaborating expertise around the network by working on national advocacy campaigns and developing partnerships with social investors or supporters.</span>
                            </li>

                            <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>Our members exchange resources and act collectively to increase the efficiency and scale of support to young people seeking to start their own businesses.</span>
                            </li>

                        </ul>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>Why we do it</h2>

                        <p className='text-[15px] lg:text-[16px] mt-4'>We do it for the young generation to thrive and fulfill their potential to the benefit of their better future.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>We focus on young people between the ages of 18-35 because young people frequently lack the resources to start up their own businesses. Young people already make up 65% of Pakistan’s total population and are almost three times as likely to be unemployed as adults.</p>

                        <p className='text-[15px] lg:text-[16px]] mt-4'>Small businesses are the engine of economic development in nearly every country in the world. The vast majority of jobs are created by small businesses. We enable young aspiring entrepreneurs to create enterprises that can create jobs, bring innovative new products or services to communities, and bring trading opportunities to other businesses.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>The goal of the Youth Entrepreneurship Program (YEP) is to help young people to launch successful, long-term businesses that will generate new opportunities for work and novel methods of operation. Members of the YEP collaborate with young business owners to provide the necessary technical assistance for their ventures to flourish. Students with a passion for the business have the opportunity to join YEP through the The Cooking Academy Platform.  This activity is coordinated and led by a network team, which is also responsible for advancing the performance, quality, and expansion of the system. In this way, we help budding business owners launch companies that provide meaningful employment, introduce exciting new goods and services to local markets, and open doors for partnerships with established firms.</p>

                    </div>

                </div>

            </section>

            <section id='knead-mobile-cafe' className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col'>

                        <h1 className='text-[22px] lg:text-[30px] font-[700] text-[#6a1722] my-4'>Knead Mobile Café</h1>

                        <div className='w-full flex flex-col items-center'>

                            <div className='w-full flex flex-col items-center'>
                                <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                                    <div className="flex-1 h-[1px] bg-black"></div>
                                    <img className="w-[150px] lg:w-[300px]" src="/images/mobile-cafe.webp" />
                                    <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                                </div>

                                <img className='w-full mt-10' src='/images/projects-image.webp' />
                            </div>

                        </div>

                        <h2 className='text-[18px] lg:text-[24px] font-[700] text-start mt-6'>BE YOUR OWN BOSS</h2>


                        <p className='text-[15px] lg:text-[16px] mt-6'>KNEAD Mobile Café is an initiative taken by The Cooking Academy to provide an opportunity for deserving students to start their own businesses. KNEAD Mobile Cafe is introduced first time in Karachi with a motive to bring fresh, hygienic, and quality standard food to the public. Build on food-grade stainless steel SS304, KNEAD Mobile Café is a fully equipped food van specializing in delivering freshly cooked burgers, salads, beverages, and different other food items conveniently to workplaces and events. Through the utilization of technology and a desire to provide a simple, cost-efficient system we can deliver a high-quality product. </p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>The Cooking Academy has launched KNEAD Mobile Café to help worthy students launch their businesses. KNEAD Mobile Café is the first of its kind in Karachi, to provide the local public with healthy, freshly prepared meals. KNEAD Mobile Café is a fully-equipped food van that specializes in bringing freshly cooked burgers, salads, beverages, and other food products to workplaces and gatherings. We can create a high-quality product because of the use of technology and a desire to offer a straightforward, economical system.</p>

                    </div>
                </div>

            </section>

            <section id='knead-bakers' className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col'>

                        <h1 className='text-[22px] lg:text-[30px] text-[#6a1722] font-[700] mt-4'>Knead Bakers</h1>

                        <div className='w-full flex flex-col items-center'>

                            <div className='w-full flex flex-col items-center'>
                                <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                                    <div className="flex-1 h-[1px] bg-black"></div>
                                    <img className="w-[150px] lg:w-[300px]" src="/images/knead-bakers.webp" />
                                    <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                                </div>

                                <img className='w-full mt-10' src='/images/projects-image.webp' />
                            </div>

                        </div>

                        <p className='text-[15px] lg:text-[16px] mt-6'>KNEAD BakerS provides all daily accessories for cooking and baking purposes to students. Students can buy culinary utensils and baking ingredients from KNEAD Bakery. It also provides cakes, baked biscuits, confectionary items, pastries and sweets, and basic grocery items.</p>

                        <p className='text-[15px] lg:text-[16px] mt-4'>KNEAD Bakery is a store on campus where students can purchase cooking gear and baking supplies. In addition to the usual grocery stuff, it offers baked goods such as cakes, biscuits, confections, pastries, and desserts.</p>

                    </div>
                </div>

            </section>

            <section id='knead-cafe' className='mt-[30px] px-4 lg:px-[62px] w-full'>
                <div className='max-w-[1440px] mx-auto'>

                    <div className='w-full flex flex-col'>

                        <h1 className='text-[22px] lg:text-[30px] text-[#6a1722] font-[700] mt-4'>Knead Cafe</h1>

                        <div className='w-full flex flex-col items-center'>

                            <div className='w-full flex flex-col items-center'>
                                <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                                    <div className="flex-1 h-[1px] bg-black"></div>
                                    <img className="w-[150px] lg:w-[300px]" src="/images/knead-cafe.webp" />
                                    <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                                </div>

                                <img className='w-full' src='/images/projects-image.webp' />
                            </div>

                        </div>

                        <p className='text-[15px] lg:text-[16px] mt-6'>KNEAD Café is first of its kind hill-view café in Karachi which offers a wonderfully intimate atmosphere ideal for special events, birthday parties, and private parties. You can enjoy fine dining and warm hospitality in a peaceful atmosphere. Knead Roof Top Café serves breakfast every Sunday from 09:00 A.M. – 02:00 P.M. Our menu changes every six to eight weeks, offering a mix of new and signature dishes.</p>

                        <p className='text-[15px] lg:text-[16px]  mt-4'>The KNEAD Café is Karachi’s first hill view café, and it’s perfect for intimate gatherings like birthday parties, wedding receptions, and other celebrations.   On Sundays, from 9:00 AM to 2:00 PM, Knead Roof Top Café is open for breakfast. Every six to eight weeks, our menu is updated to include both new items and classic favorites.</p>

                    </div>
                </div>

            </section>

        </>
    )
}

export default page