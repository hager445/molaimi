import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white text-black pt-16 pb-8 px-6 mt-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-right mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center justify-end mb-6">
              <span className="text-3xl font-black text-[var(--main-color)]">
                حصتك<span className="text-[#D98E73]">.</span>
              </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              {t("footerDescription")}
            </p>

            <div className="mt-8 flex flex-col gap-3 items-end">
              <h4 className="font-bold mb-2">{t("contactUs")}</h4>

              <div className="flex gap-4 mb-4">
                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-[#1DA1F2] rounded-full hover:scale-110 transition"
                >
                  <img
                    src="https://img.icons8.com/ios-filled/24/ffffff/twitter.png"
                    className="w-4 h-4"
                    alt="twitter"
                  />
                </a>

                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full hover:scale-110 transition"
                >
                  <img
                    src="https://img.icons8.com/ios-filled/24/ffffff/instagram-new.png"
                    className="w-4 h-4"
                    alt="instagram"
                  />
                </a>

                <a
                  href="#"
                  className="w-8 h-8 flex items-center justify-center bg-black border border-white rounded-full hover:scale-110 transition"
                >
                  <img
                    src="/assets/images/molami3.webp"
                    className="w-4 h-4"
                    alt="tiktok"
                  />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-black mb-8 border-b border-gray-300 pb-2 inline-block">
              {t("aboutUs")}
            </h3>

            <ul className="space-y-4 text-black">
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("home")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("studentRegister")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("teacherRegister")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("marketerRegister")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("subscriptions")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("curriculumGuide")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-black mb-8 border-b border-gray-300 pb-2 inline-block">
              {t("more")}
            </h3>

            <ul className="space-y-4 text-black">
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("aboutPlatform")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("contactUs")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("faq")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("howItWorks")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("termsConditions")}
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-[var(--main-color)] transition"
                >
                  {t("privacyPolicy")}
                </a>
              </li>
            </ul>
          </div>

          {/* <div className="flex justify-center md:justify-end items-start">
            <img
              src="/path-to-official-logo.png"
              className="h-20 opacity-80"
              alt="logo"
            />
          </div> */}
        </div>

        <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm text-center md:text-left">
            {t("copyright", { year: 2026 })}
          </p>
        </div>
      </div>
    </footer>
  );
}
