"use client"
import React, { useState } from 'react'
import { motion } from "framer-motion";
import { routerServerGlobal } from 'next/dist/server/lib/router-utils/router-server-context';
import { useRouter } from 'next/navigation';

const page = () => {

    const router = useRouter();

    const applySteps = [
        "Call/visit the institute OR fill out an application form on our website.",
        "Get an appointment with our admissions counselor",
        "Choose the right program for you",
        "Get the admission form",
        "Submit the admission form along with the required documents.",
    ];

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        lastEducation: "",
        contactNumber: "",
        program: "",
        campus: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    const inputClasses =
        "w-full rounded-[8px] border border-neutral-200 bg-[#FCFCFC] px-5 py-[14px] text-[#000000] placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition text-[14px]";

    const selectClasses =
        "w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition cursor-pointer";


    return (
        <>

            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: "url('/images/admission-page-bg.webp')",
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
                        className="text-white text-[26px] lg:text-[56px] font-[800] text-center" style={{ textShadow: "0px 4px 4px rgb(0 0 0 / 55%)" }}>Admissions</motion.h1>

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

            <section id='how-to-apply' className="mt-[40px] px-4 lg:px-[62px]">
                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700] text-[#6a1722] mb-2">
                        How To Apply
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed mb-4 lg:mb-6">
                        The admission process at The Cooking Academy is quite simple. An
                        admissions counselor will always be in touch in order to offer
                        assistance. We recommend you be in touch with one of our admissions
                        counselors to get assistance regarding the program outline,
                        admission criteria, and start dates.
                    </p>

                    <ul className="space-y-1 lg:space-y-3">
                        {applySteps.map((step, index) => (
                            <li key={index} className="flex items-start text-[16px] text-neutral-800">
                                <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                <span>{step}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700] text-[#6a1722] mb-2">
                        Admission Policies
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        Where you will be inspired to develop your passion for the Culinary Arts, Patisseire Arts and Hospitality Management under the direction of our industry seasoned Chefs & Instructors. Where you will be inspired to develop your passion for the Culinary Arts, Patisseire Arts and Hospitality Management under the direction of our industry seasoned Chefs & Instructors.
                    </p>

                </div>
            </section>

            <section className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700]  text-[#6a1722] mb-2">
                        Rules & Regulations
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        Admission will be subject to the availability of a place, and the admission department is satisfied that the applicant meets the admissions requirements at the relevant time.
                        <br />
                        Age requirement: An applicant must be 18 years old or above, there is no upper age limit. Unless for a few sponsored programs where the age limit applied is 18 to 40 years old.

                        <br /><br />

                        English Language: Our courses are conducted in English and students are expected to demonstrate a proﬁciency in both spoken and written English.
                        <br /><br />

                        Pre-requisite: Any applicant must submit the mark sheet/transcript or certificate/degree of the required qualification as mentioned in the program admission criteria.
                        <br /><br />

                        Orientation Day: All new students must attend a mandatory orientation on the date specified by the institute.

                        <br /><br />

                        Uniform: Students must at all times wear the complete, neat & clean uniform along with the institute identity card issued by the institute. In case of loss or damage of the card, the student must inform the administration to get another card (Charges must be paid by the student as specified by the administration).
                    </p>

                </div>
            </section>

            <section className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col gap-3">
                    <h2 className="text-[24px] lg:text-[36px] font-[700]  text-[#6a1722] mb-2">
                        Admission Fee
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        The admission fee is payable and must be submitted with the complete admission form.
                        Payment of Monthly Fee: Monthly fee applications must be submitted directly to the institute before the deadline specified.
                    </p>
                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        Refund: If the student cancels the place before or after the admission or fails to complete the course for any reason whatsoever, he/she shall not be entitled to a refund of all fees paid.
                    </p>
                    <p className="text-[16px] lg:text-[18px] leading-relaxed">

                        Internship Placement: Internship placement will be subject to the student’s overall performance during the institute i.e. grades, behavior, attitude, extra-curricular activities, motivation, and seriousness.
                    </p>

                </div>
            </section>

            <section id='admission-form' className="mt-[40px] px-4 lg:px-[62px] flex flex-col w-full">

                <div className="flex flex-col max-w-[1440px] mx-auto w-full">
                    <h1 className="text-[24px] lg:text-[36px] font-[700]  text-black text-center">
                        Admission Form
                    </h1>

                    <div className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-12"></div>

                    <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-sm lg:mx-[138px]">
                        <h2 className="text-center text-[22px] font-normal text-neutral-800 mb-10">
                            Fill Out The Form Below
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-5 w-full">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Full Name*"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                    className={inputClasses}
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address*"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className={inputClasses}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <input
                                    type="text"
                                    name="lastEducation"
                                    placeholder="Last Education*"
                                    value={formData.lastEducation}
                                    onChange={handleChange}
                                    required
                                    className={inputClasses}
                                />
                                <input
                                    type="tel"
                                    name="contactNumber"
                                    placeholder="Contact Number*"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    required
                                    className={inputClasses}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="relative">
                                    <select
                                        name="program"
                                        value={formData.program}
                                        onChange={handleChange}
                                        required
                                        className={selectClasses}
                                    >
                                        <option value="" disabled hidden>
                                            Programs*
                                        </option>
                                        <option value="program1">Culinary Arts</option>
                                        <option value="program2">Baking & Pastry Arts</option>
                                        <option value="program3">Hotel Management</option>
                                        <option value="program3">Business Administration</option>
                                    </select>
                                    <svg
                                        className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>

                                <div className="relative">
                                    <select
                                        name="campus"
                                        value={formData.campus}
                                        onChange={handleChange}
                                        required
                                        className={selectClasses}
                                    >
                                        <option value="" disabled hidden>
                                            Campus*
                                        </option>
                                        <option value="campus1">The Cooking Academy North Campus (Main)</option>
                                        <option value="campus2">The Cooking Academy Rehnuma Campus (Karachi)</option>
                                        <option value="campus3">The Cooking Academy Abbottabad Campus</option>
                                        <option value="campus3">The Cooking Academy Mansehra Campus</option>
                                    </select>
                                    <svg
                                        className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <textarea
                                name="message"
                                placeholder="Message*"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className={`${inputClasses} resize-none`}
                            />

                            <div className="flex justify-center pt-4">
                                <button
                                    type="submit"
                                    className="rounded-full bg-[#282733] px-[24px] py-[14px] text-white font-medium shadow-md hover:bg-white duration-500 hover:text-[#282733] cursor-pointer active:bg-blue-700 transition text-[16px]"
                                >
                                    Send Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <section className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700]  text-[#6a1722] mb-2">
                        Fees & Scholarships
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        The Cooking Academy is committed to supporting motivated students in reaching their potential. As a private institution, we provide a limited number of scholarships for our students. Each scholarship has specific criteria, and eligibility is examined on an individual basis for those students who have submitted an application. A limited number of scholarships are available to assist motivated applicants with their hospitality & culinary studies.
                    </p>

                </div>
            </section>

            <section className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700]  text-[#6a1722] mb-2">
                        Legacy (Alumni, Friends & Family, Hospitality)
                    </h2>

                    <h2 className='text-[22px] lg:text-[26px] font-[700] mb-2'>
                        Alumni: For The Cooking Academy Alumni & children of alumni
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        Any alumni or child of The Cooking Academy alumni is offered a 15% scholarship applying to their program’s monthly fees. Please ensure to mention the full name of the alumnus, the program completed & year of completion.
                    </p>

                    <h2 className='text-[22px] lg:text-[26px] font-[700] mb-2 mt-8'>
                        Friends & Family
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed">
                        The Friends & Family scholarship applies when two or more children or friends enroll in any Diploma program at The Cooking Academy. The second child or friend to enroll will receive a 10% scholarship on the monthly fee. Friends & Siblings do not need to be enrolled at the same time or the same program.

                    </p>

                    <h2 className='text-[22px] lg:text-[26px] font-[700] font-semibold mb-5 mt-8'>
                        Hospitality
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed font-semibold">
                        10% scholarship on monthly fees.
                    </p>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed mt-5">
                        The hospitality scholarship applies to students who are either working or have worked in any sector of hospitality.
                    </p>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed mt-5">
                        The following supporting documents must be submitted with the application.
                    </p>

                    <ul className='space-y-2 mt-5'>
                        <li className="flex items-start text-[16px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Marksheet/Transcript of minimum required qualification. </span>
                        </li>

                        <li className="flex items-start text-[16px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Letter/Statement of interest/purpose. </span>
                        </li>

                    </ul>

                </div>
            </section>

            <section id='scholarships' className="mt-[40px] px-4 lg:px-[62px]">

                <div className="max-w-[1440px] mx-auto flex flex-col">
                    <h2 className="text-[24px] lg:text-[36px] font-[700]  text-[#6a1722] mb-2">
                        Merit-Based Scholarships
                    </h2>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed font-semibold mb-3">
                        10%, 15%, 20% & 30% concession on any program’s monthly fee.
                    </p>

                    <ul className='space-y-2'>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Students who have got <span className='font-semibold'> 95% or above </span> in the program’s minimum required qualification can avail <span className='font-semibold'>30% </span> concession on a monthly fee.  </span>
                        </li>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Students who have <span className='font-semibold'> 85% or above </span> in the program’s minimum required qualification can avail <span className='font-semibold'>20% </span> concession on a monthly fee.  </span>
                        </li>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Students who have got <span className='font-semibold'> 80% or above </span> in program’s minimum required qualification can avail <span className='font-semibold'>15% </span> concession on monthly fee.  </span>
                        </li>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Students who have got <span className='font-semibold'> 70% or above </span> in program’s minimum required qualification can avail <span className='font-semibold'>10% </span> concession on monthly fee.  </span>
                        </li>

                    </ul>

                    <p className="text-[16px] lg:text-[18px] leading-relaxed my-5">
                        The following documents must be provided for Merit-Based Scholarships:
                    </p>

                    <ul className='space-y-2'>
                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Marksheet/Transcript of minimum required qualification. </span>
                        </li>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Motivation letter from student.</span>
                        </li>

                        <li className="flex items-start text-[16px] lg:text-[18px] text-neutral-800">
                            <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                            <span>Letter of Recommendation from school, teacher or parents.</span>
                        </li>

                    </ul>



                </div>
            </section>

            <section id='need-based-scholarships'
                className="relative bg-center bg-cover bg-no-repeat overflow-hidden py-[80px] lg:px-[100px] mt-[80px]"
                style={{
                    backgroundImage: "url('/images/schedule-bg.webp')",
                    backgroundAttachment: "fixed",
                }}
            >

                <div className="absolute inset-0 bg-[#000]/15"></div>
                {/* Content */}

                <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 flex flex-col items-center">

                    <div className="lg:w-[666px] flex flex-col items-center">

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
                            className="text-white text-[24px] lg:text-[36px] font-[700] leading-tight drop-shadow-lg text-center">
                            Need-Based Scholarship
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
                            className="mt-5 text-white text-[16px] lg:text-[18px] leading-[1.6] font-normal text-center">
                            For assisting needy students and to help ensure that fears about fees do not stop prospective students from Joining The Cooking Academy, we are pleased to offer Need-Based Scholarship of up to 40%. Eligibility is observed on an individual basis during the interview with one of the academic counselors of The Cooking Academy.
                            <br />
                            For more information on Need-Based Scholarship, Contact us.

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
                            className="mt-6 py-[15px] px-[35px] rounded-full border border-white text-white text-[18px]  hover:bg-white hover:text-black transition">
                            Contact Us
                        </motion.button>

                    </div>

                </div>

            </section>

        </>
    )
}

export default page