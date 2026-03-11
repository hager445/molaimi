import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Password() {
  const { t, i18n } = useTranslation();
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="relative">
        <input
          type="password"
          placeholder={t("password")}
          className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className={`absolute ${i18n.language === "ar" ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 `}
        >
          {show ? (
            <AiOutlineEyeInvisible size={20} />
          ) : (
            <AiOutlineEye size={20} />
          )}
        </button>
      </div>
    </>
  );
}
