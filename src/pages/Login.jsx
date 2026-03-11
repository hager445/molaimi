import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <>
      <div className="min-h-screen flex flex-col md:flex-row">
        {/* Illustration Section */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center p-12 bg-white">
          <img
            src="/assets/images/molami3.webp"
            alt="Login Illustration"
            className="max-w-lg"
          />
        </div>

        {/* Form Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 bg-white relative">
          {/* Decorative Element */}
          <div className="absolute top-10 right-0 hidden md:block">
            <div className="flex items-center">
              <div className="w-16 h-[2px] bg-gray-200"></div>
              <div className="w-4 h-4 rounded-full border-4 border-[#4D8076] bg-white"></div>
            </div>
          </div>

          <div className="w-full max-w-md">
            <div className="text-center md:text-right mb-8">
              <h1 className="text-2xl font-black text-gray-800 mb-6">
                {t("loginTitle")}
              </h1>

              {/* Social Buttons */}
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-3 py-2 px-4 border border-gray-300 rounded-lg text-sm font-bold hover:bg-gray-50 transition">
                  <img
                    src="https://img.icons8.com/color/24/google-logo.png"
                    alt="Google"
                    className="w-5 h-5"
                  />
                  {t("googleLogin")}
                </button>
                <button className="w-full flex items-center justify-center gap-3 py-2 px-4 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition">
                  {/* <img
                    src="https://img.icons8.com/ios-filled/24/ffffff/apple-logo.png"
                    alt="Apple"
                    className="w-5 h-5"
                  /> */}
                  {t("appleLogin")}
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center my-8">
                <div className="flex-grow border-t border-gray-100"></div>
                <span className="px-4 text-xs text-gray-400">
                  {t("enterLoginData")}
                </span>
                <div className="flex-grow border-t border-gray-100"></div>
              </div>
            </div>

            {/* Login Form */}
            <form className="space-y-4">
              <div className="input-box flex items-center p-1 border border-gray-100 rounded-lg">
                <input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  className="flex-grow p-2 text-right outline-none text-sm"
                />
                <div className="p-2 text-gray-400 border-r border-gray-100">
                  ✉️
                </div>
              </div>

              <div className="input-box flex items-center p-1 border border-gray-100 rounded-lg">
                <span className="p-2 cursor-pointer text-gray-400">👁️</span>
                <input
                  type="password"
                  placeholder={t("passwordPlaceholder")}
                  className="flex-grow p-2 text-right outline-none text-sm"
                />
                <div className="p-2 text-gray-400 border-r border-gray-100">
                  🔒
                </div>
              </div>

              <div className="flex justify-between items-center text-xs">
                <a
                  href="#"
                  className="text-[#4D8076] hover:underline font-bold"
                >
                  {t("forgotPassword")}
                </a>
                <label className="flex items-center gap-2 text-gray-400">
                  {t("rememberMe")}{" "}
                  <input type="checkbox" className="accent-[#4D8076]" />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#5D9289] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#4D8076] transition shadow-lg"
              >
                <span>{t("loginButton")}</span>
                <span className="text-xl">←</span>
              </button>
            </form>

            {/* Footer Links */}
            <div className="mt-10 text-center">
              <p className="text-xs text-gray-500 mb-4">{t("noAccount")}</p>
              <div className="flex justify-center gap-4 text-xs font-bold text-[#4D8076]">
                <a
                  onClick={() => {
                    navigate("/student/register");
                  }}
                  href="#"
                  className="hover:underline border-b border-[#4D8076]"
                >
                  {t("studentRegister")}
                </a>
                <span className="text-gray-200">|</span>
                <a
                  onClick={() => {
                    navigate("/tutor/register");
                  }}
                  href="#"
                  className="hover:underline border-b border-[#4D8076]"
                >
                  {t("teacherRegister")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
