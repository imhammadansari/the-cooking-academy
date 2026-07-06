// app/components/RouteChangeHandler.js
"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLoading } from "../context/LoadingContext";

export default function RouteChangeHandler() {
    const { setLoading } = useLoading();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Hide loader once the new route has actually mounted
    useEffect(() => {
        setLoading(false);
    }, [pathname, searchParams, setLoading]);

    // Show loader the instant an internal link is clicked
    useEffect(() => {
        const handleClick = (e) => {
            const anchor = e.target.closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href");
            if (!href) return;

            const isExternal =
                anchor.target === "_blank" ||
                href.startsWith("http") ||
                href.startsWith("mailto:") ||
                href.startsWith("tel:");
            const isHashOnly = href.startsWith("#");
            const isModified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

            if (isExternal || isHashOnly || isModified) return;

            const url = new URL(href, window.location.origin);
            if (url.pathname === pathname) return; // same page, no loader needed

            setLoading(true);
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, [pathname, setLoading]);

    return null;
}