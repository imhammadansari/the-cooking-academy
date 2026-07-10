import Image from 'next/image';
import React from 'react'

const AcademicsPage = ({ background, heading, image, para, careerPara, bullet, programs }) => {

    return (
        <>
            <section
                className="relative w-full h-[215px] lg:h-[470px] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center border-[#6a1722] border-b-4"
                style={{
                    backgroundImage: `url(${background})`,
                }}
            >
            </section>

            <section className='mt-10 px-4 lg:px-[62px]'>
                <div className='flex flex-col max-w-[1440px] mx-auto'>

                    <h1 className='text-[24px] lg:text-[36px] text-black font-[700] text-center'>
                        {heading}
                    </h1>

                    <div className="w-[100px] h-[2px] bg-[#6a1722] mx-auto mt-1 mb-4"></div>

                    {image && (

                        <div className="flex items-center justify-between gap-6 md:gap-10 w-full">
                            <div className="flex-1 h-[1px] bg-black"></div>
                            <img className="w-[150px] lg:w-[300px]" src={image} alt="" />
                            <div className="flex-1 h-[1px] bg-[#7a1f2b]"></div>
                        </div>
                    )}

                    <p className='text-[15px] lg:text-[18px] text-center mt-6'>
                        {para}
                    </p>

                    <h1 className='text-[24px] lg:text-[36px] font-[700] text-black mt-8 text-center'>
                        Career Objective
                    </h1>

                    <div className="w-[100px] h-[2px] bg-[#6a1722] mx-auto mt-2 lg:mt-1 mb-2 lg:mb-4"></div>

                    <p className='text-[15px] lg:text-[18px] mt-4'>
                        {careerPara}
                    </p>

                    {bullet && (

                        <ul className="space-y-2 mt-4 ">
                            {bullet.map((step, index) => (
                                <li key={index} className="flex items-start text-[15px] lg:text-[16px] text-neutral-800">
                                    <span className="mt-3 mr-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-800" />
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                </div>
            </section>

            <section className='mt-10 px-4 lg:px-[62px]'>
                <div className='flex flex-col max-w-[1440px] mx-auto items-center'>

                    <h1 className='text-[24px] lg:text-[36px] font-[700] text-black'>
                        Programs
                    </h1>

                    <div className="w-[80px] h-[2px] bg-[#6a1722] mx-auto mt-1"></div>

                    <div className="grid lg:grid-cols-2 gap-8 mt-8 w-full">
                        {programs.map((item, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden rounded-[28px] border-[7px] border-white shadow-[0_6px_18px_rgba(0,0,0,0.18)] cursor-pointer"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-[395px] h-[242px] lg:w-[560px] lg:h-[412px] w-full object-cover bg-center transition duration-500 group-hover:scale-110"
                                />

                                <div
                                    className="absolute inset-0 z-20"
                                    style={{
                                        background:
                                            "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(74,0,0,0.83) 100%)",
                                    }}
                                ></div>

                                <div className="absolute inset-0 z-40 flex flex-col items-center justify-end gap-4 pb-4">
                                    <h3 className="text-center text-white text-[21px] lg:text-[23px] font-bold leading-[1.4] px-12 lg:px-0 lg:w-[450px]">
                                        {item.title}
                                    </h3>

                                    {/* <button className="hidden lg:block px-10 py-3 rounded-full border border-white border-[1px] text-white text-[15px] cursor-pointer">
                                        See Details
                                    </button> */}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}

export default AcademicsPage