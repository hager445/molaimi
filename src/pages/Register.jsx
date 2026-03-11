import React from "react";
import { useTranslation } from "react-i18next";
import TimezoneSelect from "react-timezone-select";

import GooApBtn from "../features/Auth-system/ui/GooApBtn";
import Form from "../features/Auth-system/ui/Form";
import RegisterLink from "../features/Auth-system/ui/RegisterLink";
import RegisterTitle from "../features/Auth-system/ui/RegisterTitle";

export default function Register() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col bg-[#F5F7FA] items-center justify-center p-6 md:p-16">
        <div className="w-full max-w-lg bg-white md:bg-transparent p-8 md:p-0 rounded-3xl shadow-lg md:shadow-none">
          <RegisterTitle t={t} />
          <GooApBtn t={t} />
          <div className="relative flex items-center justify-center mb-8">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="px-4 text-xs text-gray-400">
              {t("fillFields")}
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <Form t={t} />
          <div className="mt-8 text-center space-y-2">
            <p className="text-gray-500 text-sm">
              {t("haveAccount")}{" "}
              <a
                href="#"
                className="text-[#4D8076] hover:text-[var(--main-color)] font-bold underline"
              >
                {t("login")}
              </a>
            </p>

            <RegisterLink t={t} />
          </div>
        </div>
      </div>
      <div className="hidden md:flex md:w-1/2 bg-white items-center justify-center p-12">
        <div className="max-w-md text-center">
          <img
            src="/assets/images/molami3.webp"
            alt="education"
            className="w-full h-auto mb-8"
          />
        </div>
      </div>
    </div>
  );
}
