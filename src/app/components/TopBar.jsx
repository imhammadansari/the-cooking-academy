"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaSnapchatGhost,
} from "react-icons/fa";


const TopBar = () => {

  const router = useRouter();

  return (
    <>
    <div className="w-full px-6 lg:px-[62px] bg-[#084ea4f7] text-white">
      <div className="max-w-[1440px] mx-auto h-full flex">

        {/* Left Side */}
        <div className="flex-1 flex items-center py-[10px] gap-4 lg:gap-0">

          {/* Email */}
          <div className="flex items-center">
            <FaEnvelope className="text-[18px] lg:text-[16px]" />
            <span className="hidden lg:block lg:ml-[8px] text-[14px] tracking-[0.2px]">
              info@skillvalley.pk
            </span>
          </div>

          <div className="hidden lg:block mx-[14px] h-[20px] border-l border-[1px] border-white/60"></div>

          {/* Phone 1 */}
          <div className="flex items-center">
            <FaPhoneAlt className="text-[18px] lg:text-[16px]" />
            <span className="ml-[8px] text-[14px] hidden lg:block ">
              021-36630711
            </span>
          </div>

          <div className="hidden lg:block mx-[14px] h-[20px] border-l border-[1px] border-white/60"></div>

          {/* Phone 2 */}
          <div className=" hidden lg:block  items-center">
            <span className="text-[14px]">
              021-36630722
            </span>
          </div>

          {/* Social Icons */}
          <div className="min-[320px]:hidden min-[425px]:flex items-center ml-[9px] lg:ml-[18px] space-x-[12px]">

            <Link href="#">
              <FaFacebookF className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

            <Link href="#">
              <FaTwitter className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

            <Link href="#">
              <FaInstagram className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

            <Link className="hidden lg:block" href="#">
              <FaYoutube className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

            <Link href="#">
              <FaLinkedinIn className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

            <Link className="hidden lg:block" href="#">
              <FaSnapchatGhost className="text-[14px] text-black hover:text-gray-200 duration-200" />
            </Link>

          </div>

        </div>

        {/* Right Buttons */}
        <div className="flex gap-6">

          <button onClick={() => router.push('#campuses')} className="px-[10px] lg:px-[30px] lg:py-[5px] bg-[#cf2027] text-white text-[14px] hover:bg-[#b71c22] duration-300 font-sf cursor-pointer">
            Campuses
          </button>

          <button onClick={() => router.push('/contact-us')} className="cursor-pointer px-[10px] lg:px-[30px] lg:py-[5px] bg-[#3c86df] text-white text-[14px] hover:bg-[#b71c22] duration-300">
            Contact Us
          </button>

        </div>

      </div>
    </div>
    </>
  )
}

export default TopBar