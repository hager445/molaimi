import React from "react";
import { useTranslation } from "react-i18next";

export default function Steps() {
  const { t } = useTranslation();

  const steps = [t("steps.cards.0"), t("steps.cards.1"), t("steps.cards.2")];

  return (
    <div>
      <section className="py-20 bg-[#F8F9FA] px-6 relative overflow-hidden">
        <div className="absolute top-10 right-1/4 opacity-20 rotate-12 text-4xl">
          ✏️
        </div>
        <div className="absolute bottom-10 left-10 opacity-20 -rotate-12 text-4xl">
          📓
        </div>

        <div className="container mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 text-gray-800 flex justify-center items-center gap-4">
            {t("steps.title")} <span className="text-3xl">✏️</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className={`h-56 flex items-center justify-center p-6`}>
                  {/* تصميمات خلفية حسب index (يمكن تخصيصها) */}
                  <div className="w-full h-full bg-[#FDF2F0] rounded-xl flex items-center justify-center border-b-4 border-gray-200"></div>
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-black text-gray-700">{step}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
