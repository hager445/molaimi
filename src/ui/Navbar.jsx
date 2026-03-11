import React, { useState } from "react";
import LanguageMenu from "./LanguageMenu";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "./Button";
import { BsPerson } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const isAuthPage = path?.includes("register") || path?.includes("login");

  return (
    <nav className="bg-white shadow-sm sticky left-0 right-0 top-0 z-50 px-4 sm:px-8 py-4">
      <div className="flex justify-between items-center">
        {/* Logo & Info */}
        <div className="flex items-center gap-4">
          <div className="font-bold text-2xl text-[#4D8076]">
            حصتك<span className="text-[#D98E73]">.</span>
          </div>

          {!isAuthPage && (
            <div className="hidden sm:flex items-center gap-2">
              <div className="h-10 w-[1px] bg-gray-200"></div>
              <div className="text-[10px] leading-tight text-gray-500">
                {t("platformApproved")}
                <br />
                <span className="font-bold text-gray-700 text-[12px]">
                  {t("nationalCenter")}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageMenu />

          <div className="hidden md:flex items-center gap-2">
            <Button
              bgColor="bg-transparent"
              style="border border-[var(--main-color)] hover:text-white whitespace-nowrap"
              hoverColor="hover:bg-[var(--main-color)]"
              textColor="text-[var(--main-color)]"
            >
              {t("joinUs")}
            </Button>

            <Button
              onClick={() => {
                navigate("/login");
              }}
              bgColor="bg-[var(--main-color)]"
              icon={<BsPerson />}
              hoverColor="hover:bg-black"
              textColor="text-white"
              style="whitespace-nowrap"
            >
              {t("login")}
            </Button>

            <div className="relative cursor-pointer ml-1">
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                0
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Center Buttons */}
      {!isAuthPage && (
        <div className="hidden md:flex items-center gap-3 justify-end mt-8 me-8">
          <button className="bg-[#D98E73] text-white px-5 py-2 rounded-full flex items-center gap-2 hover:bg-[#c57d63] transition whitespace-nowrap">
            <span>🎥</span> {t("educationalVideos")}
          </button>
          <button className="border border-gray-300 text-gray-600 px-5 py-2 rounded-full flex items-center gap-2 hover:bg-gray-50 transition whitespace-nowrap">
            <span>🎁</span> {t("giftCards")}
          </button>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 pb-2">
          {!isAuthPage && (
            <>
              <button className="bg-[#D98E73] text-white px-4 py-2 rounded-full flex items-center justify-center gap-2 hover:bg-[#c57d63] transition w-full">
                <span>🎥</span> {t("educationalVideos")}
              </button>
              <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-full flex items-center justify-center gap-2 hover:bg-gray-50 transition w-full">
                <span>🎁</span> {t("giftCards")}
              </button>
            </>
          )}

          <Button
            bgColor="bg-transparent"
            style="border border-[var(--main-color)] hover:text-white w-full justify-center"
            hoverColor="hover:bg-[var(--main-color)]"
            textColor="text-[var(--main-color)]"
          >
            {t("joinUs")}
          </Button>

          <Button
            bgColor="bg-[var(--main-color)]"
            icon={<BsPerson />}
            hoverColor="hover:bg-black"
            textColor="text-white"
            style="w-full justify-center"
          >
            {t("login")}
          </Button>
        </div>
      )}
    </nav>
  );
}
