import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TopBar from "./components/TopBar";
import { lato, inter, sfPro } from "./fonts";
import ScrollToTop from "./components/ScrollToTop";
import { LoadingProvider } from "./context/LoadingContext";
import RouteChangeHandler from "./components/RouteChangeHandler";
import { Suspense } from "react";
import PageLoader from "./components/PageLoader";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "The Cooking Academy",
  description: "Developed By Hammad Ansari",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased ${lato.variable} ${inter.variable} ${sfPro.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <LoadingProvider>
          <Suspense fallback={null}>
            <RouteChangeHandler />
          </Suspense>
          <PageLoader />

          <ScrollToTop />
          <TopBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LoadingProvider>
      </body>
    </html>
  );
}