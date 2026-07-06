import React from 'react'
import AcademicsPage from '../components/AcademicsPages'

const page = () => {

    const bullet = [
        "Commercial bakeries",
        "Restaurants",
        "Catering companies",
        "Hotels",
        "In-store bakeries",
        "Resorts",
        "Entrepreneurial opportunities",

    ];

    const programs = [
        {
            title: "Diploma in International Baking & Pastry Arts",
            image: "/images/diplona-baking-pastry.webp",
        },
        {
            title: "Certificate in Baking and Pastry Arts",
            image: "/images/certificate-baking-pastry.webp",
        },
        {
            title: "Certificate in Cake Decoration & Fondant Arts",
            image: "/images/certificate-cake-deco.webp",
        },

    ];


    return (
        <>
            <AcademicsPage
                background={"/images/baking-pastry-bg.webp"}
                heading={"KNEAD School of Baking & Pastry Arts"}
                image={"/images/baking-pastry.webp"}
                para={"Knead School of Baking & Pastry Arts delivers true essence of patisserie culture to students leading them to edifying career in the industry. As a Baking and Pastry Arts student, you will spend 60% of your time gaining hands-on experience in baking, cake decorating, and bakery and pastry shop management in our state-of-the-art baking labs under the direction of respected industry professionals."}
                careerPara={"Students may find employment as a baker or pastry chef in a variety of settings. Based on industry research, potential job places include:"}
                bullet={bullet}
                programs={programs} />

        </>
    )
}

export default page