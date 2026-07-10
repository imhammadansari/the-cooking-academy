// app/components/PageLoader.js
"use client";
import { useLoading } from "../context/LoadingContext";

export default function PageLoader() {
    const { loading } = useLoading();

    return (
        <div
            className={`fixed inset-0 z-[99999] flex items-center justify-center bg-white transition-opacity duration-300 ${loading
                    ? "opacity-100 visible pointer-events-auto"
                    : "opacity-0 invisible pointer-events-none"
                }`}
        >
            <div className="relative flex items-center justify-center">
                <div className="absolute w-[130px] h-[130px] rounded-full border-4 border-gray-200 border-t-[#6a1722] animate-spin" />
                <img
                    src="/images/cooking-main-logo.webp"
                    alt="Loading"
                    className="w-[70px] object-contain animate-pulse"
                />
            </div>
        </div>
    );
}