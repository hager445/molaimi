import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../ui/Button";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <div>
      <section className="bg-[#F9F9F9] py-16 px-8">
        <div className="container mx-auto">
          {/* Section title */}
          <div className="text-center py-10">
            <h2 className="text-3xl font-bold text-gray-800">
              {t("choosePackage")}
            </h2>
          </div>

          {/* WhatsApp floating button */}
          <div className="fixed bottom-8 left-8 bg-[#25D366] p-4 rounded-full shadow-2xl cursor-pointer hover:scale-110 transition-transform z-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              fill="white"
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.503 1.441 5.451 1.442 5.566 0 10.091-4.523 10.091-10.088s-4.525-10.089-10.092-10.089c-2.699 0-5.237 1.051-7.144 2.96s-2.959 4.444-2.959 7.143c0 1.9.482 3.75 1.396 5.38l-1.011 3.693 3.769-.989z" />
            </svg>
          </div>

          {/* Buttons for grade selection */}
          <div className="flex flex-wrap justify-center items-center gap-1 bg-white p-2 rounded-t-2xl shadow-sm border-b border-gray-100">
            <button className="flex items-center gap-2 px-6 py-3 bg-[#4D8076] text-white rounded-lg font-bold">
              <span>🏫</span> {t("primary")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>🎓</span> {t("middle")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>👨‍🏫</span> {t("high")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>🌐</span> {t("international")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>🏛️</span> {t("university")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>📊</span> {t("qiyas")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:bg-gray-50 rounded-lg transition">
              <span>💡</span> {t("skillsDevelopment")}
            </button>
            <button className="mr-auto px-6 py-3 bg-[#5D9289] text-white rounded-lg font-bold flex items-center gap-2">
              {t("mixedPackage")} ✨
            </button>
          </div>

          {/* Tags for topics */}
          <div className="flex flex-wrap justify-center gap-3 bg-white p-6 shadow-sm mb-10 rounded-b-2xl">
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("childrenFoundation")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("quran")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition font-bold text-[#4D8076] border-[#4D8076]">
              {t("math")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("science")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("arabic")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("english")}
            </button>
            <button className="border border-gray-200 px-6 py-2 rounded-lg hover:border-[#4D8076] hover:text-[#4D8076] transition">
              {t("socialStudies")}
            </button>
          </div>

          {/* Course cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100">
              <div className="relative h-48 bg-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1509228468518-180dd482180c?auto=format&fit=crop&w=500&q=80"
                  className="w-full h-full object-cover opacity-60"
                  alt="math"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-3xl font-bold">
                    {t("mathPackage")}
                  </h3>
                </div>
              </div>
              <div className="p-8 text-right">
                <div className="flex gap-4 text-xs text-gray-400 mb-4">
                  <span>💻 {t("computer")}</span>
                  <span>📱 {t("ipad")}</span>
                  <span>📱 {t("smartDevices")}</span>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">
                  {t("mathTeacherDescription")}
                </h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    🔹 {t("lessonDuration")}
                  </li>
                  <li className="flex items-center gap-2">
                    🔹 {t("lessonFollowUp")}
                  </li>
                  <li className="flex items-center gap-2">
                    🔹 {t("homeworkHelp")}
                  </li>
                  <li className="flex items-center gap-2">
                    🔹 {t("examPractice")}
                  </li>
                </ul>

                <div className="space-y-3 mt-6">
                  <Button
                    bgColor="bg-[#5D9289]"
                    hoverColor="hover:bg-[#4d7a72]"
                    textColor="text-white"
                    style=""
                    onClick={() => {
                      navigate("/select-tutor/8");
                    }}
                  >
                    {t("package8Lessons")} ({t("lessonPrice")} 56 ريال)
                  </Button>

                  <Button
                    bgColor="bg-[#5D9289]"
                    hoverColor="hover:bg-[#4d7a72]"
                    textColor="text-white"
                    style=""
                    onClick={() => {
                      navigate("/select-tutor/2");
                    }}
                  >
                    {t("package2Lessons")} ({t("lessonPrice")} 64 ريال)
                  </Button>

                  <Button
                    bgColor="bg-[#5D9289]"
                    hoverColor="hover:bg-[#4d7a72]"
                    textColor="text-white"
                    style="border-2 border-transparent text-wrap w-full"
                    onClick={() => {
                      navigate("/select-tutor/1");
                    }}
                  >
                    {t("urgentLesson")}{" "}
                    <span className="text-red-300">{t("today")}</span> (
                    {t("lessonPrice")} 76 ريال)
                  </Button>
                </div>

                <button className="w-full mt-8 py-4 bg-[#F1F5F9] text-[#4D8076] font-bold rounded-2xl hover:bg-[#4D8076] hover:text-white transition-colors">
                  {t("viewDetails")}
                </button>
              </div>
            </div>

            {/* Repeat cards for other packages */}
          </div>
        </div>
      </section>
    </div>
  );
}
