import React from "react";

export default function GooApBtn({ t }) {
  return (
    <div className="space-y-3 mb-8">
      <button className="w-full border border-gray-300 py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-50 font-bold text-gray-600">
        <img
          src="https://img.icons8.com/color/24/000000/google-logo.png"
          className="w-5 h-5"
        />
        {t("continueGoogle")}
      </button>

      <button className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-3 font-bold">
        {/* <a className="bg-white">
                <img
                  src="/assets/images/Apple_logo_black.svg"
                  className="w-5 h-5 apple-icon"
                />
              </a> */}
        {t("continueApple")}
      </button>
    </div>
  );
}
