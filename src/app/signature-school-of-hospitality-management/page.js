import React from 'react'
import AcademicsPage from '../components/AcademicsPages'

const page = () => {

    const programs = [
        {
            title: "Diploma in Hospitality Management (Canada)",
            image: "/images/signature-program-1.webp",
        },
        {
            title: "Diploma in Hotel Management",
            image: "/images/signature-program-2.webp",
        },
        {
            title: "Post Graduate Diploma in Hospitality Management",
            image: "/images/signature-program-3.webp",
        },
        {
            title: "Certificate in Hotel/Restaurant Operations",
            image: "/images/signature-program-4.webp",
        },
        {
            title: "Certificate in Food & Beverage Services",
            image: "/images/signature-program-5.webp",
        },
        {
            title: "Certificate in Reception Services",
            image: "/images/signature-program-6.webp",
        },
    ];


    return (
        <>
            <AcademicsPage background={"/images/signature-school-of-hospitality-management.webp"} heading={"Signature School of Hotel/Hospitality Management"} image={"/images/signature-event.webp"} para={"The Signature School of Hospitality & Accommodation Management excels in delivering management courses in Hospitality and Hotel Management to develop professionals through top notch effective training and release trained students to hospitality organizations. The program develops the application competency and professionalism of students, preparing them with an international outlook to be qualified managerial talent in the hospitality industry."} careerPara={"Graduates are capable of starting their career in numerous hospitality fields such as the hotels, Restaurants, Clubs, Caterings, Airlines, Cruises, Conventions and exhibition management, or engaged in other service industries (such as finance, healthcare, retail, transportation etc.)."} programs={programs} />

        </>
    )
}

export default page