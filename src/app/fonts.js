import localFont from "next/font/local";

export const lato = localFont({
    src: [
        {
            path: "../../public/fonts/Lato-Light.ttf",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../public/fonts/Lato-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/fonts/Lato-Bold.ttf",
            weight: "700",
            style: "normal",
        },
        {
            path: "../../public/fonts/Lato-Black.ttf",
            weight: "900",
            style: "normal",
        },
    ],
    variable: "--font-lato",
    display: "swap",
});

export const inter = localFont({
    src: "../../public/fonts/Inter_18pt-Regular.ttf",
    variable: "--font-inter",
    display: "swap",
});

export const sfPro = localFont({
    src: "../../public/fonts/SFPRODISPLAYREGULAR.otf",
    variable: "--font-sf-pro",
    display: "swap",
});