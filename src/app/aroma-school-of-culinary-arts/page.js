import React from 'react'
import AcademicsPage from '../components/AcademicsPages'

const page = () => {

    const bullet = [
        "Chefs",
        "Assistant Chef",
        "Caterers",
        "Executive Chefs",
        "Personal Chefs",
        "Restaurant manager",
        "Food and Beverage Manager",

    ];

    const programs = [
        {
            title: "Grand Diploma in International Culinary Arts",
            image: "/images/grand-diploma.webp",
        },
        {
            title: "Diploma in International Culinary Arts",
            image: "/images/diploma-culinary-arts.webp",
        },
        {
            title: "Certificate in Culinary Arts",
            image: "/images/certificate-culinary-arts.webp",
        },
        {
            title: "Certificate in Pakistani Cuisine",
            image: "/images/certificate-pakistani-cuisine.webp",
        },
        {
            title: "Certificate in Continental Cuisine",
            image: "/images/certificate-continental.webp",
        },
        {
            title: "Certificate in Italian Cuisine",
            image: "/images/certificate-italian.webp",
        },
        {
            title: "Certificate in Fast Food",
            image: "/images/certificate-fast-food.webp",
        },
        {
            title: "Certificate in Chinese Cuisine",
            image: "/images/certificate-chinese.webp",
        },
    ];


    return (
        <>
            <AcademicsPage
                background={"/images/arona-arts-page-bg.webp"}
                heading={"Aroma School of Culinary Arts"}
                image={"/images/arona.webp"}
                para={"Aroma School of Culinary Arts of The Cooking Academy determines to train students in international level cuisines and ways to present them. The main focus of Aroma School is to augment culinary skills in students which help them in getting frontline jobs in different Food & Beverage sector of Pakistan. In Aroma School of Culinary Arts, graduates are required to learn preparation, cooking and presentation of different national and international cuisines along with table manners, budgeting, and menu planning and food production procedures. In Aroma School of Culinary Arts, students get training under the supervision of industry’s most preeminent professionals."}
                careerPara={"Students pursuing a career in the culinary arts have a wide variety of options from which to choose. Careers in the culinary arts include:"}
                bullet={bullet}
                programs={programs} />

        </>
    )
}

export default page