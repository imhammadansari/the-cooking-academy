import React from 'react'
import AcademicsPage from '../components/AcademicsPages'

const page = () => {

    const bullet = [
        "Bakery",
        "Restaurant",
        "Café",
        "Canteen / Cafeteria",

    ];

    const programs = [
        {
            title: "Diploma in Business Administration (Canada)",
            image: "/images/school-of-business-program.webp",
        },
        {
            title: "Certificate in Social Media Marketing",
            image: "/images/school-of-business-program.webp",
        },

    ];


    return (
        <>
            <AcademicsPage
                background={"/images/school-of-business-bg.webp"}
                heading={"School of Business Administration & Entrepreneurship"}
                image={"/images/arona.webp"}
                para={"School of Business Administration & Entrepreneurship delivers training where students review the fundamental of running a food business and what it takes to ensure the success and profitability of the business. Students learn the basic skills and understanding of Marketing, Human Resources, Business Etiquette & Communication, Accounting, Organizational Behavior, and Ethics & Sustainability."}
                careerPara={"The skills learnt in this course can get you ready to start a:"}
                bullet={bullet}
                programs={programs} />

        </>
    )
}

export default page