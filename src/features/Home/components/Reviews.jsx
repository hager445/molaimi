import React from "react";
import { useTranslation } from "react-i18next";

export default function Reviews() {
  const { t } = useTranslation();

  const reviews = [
    {
      text: t("reviews.cards.0.text"),
      author: t("reviews.cards.0.author"),
    },
    {
      text: t("reviews.cards.1.text"),
      author: t("reviews.cards.1.author"),
    },
    {
      text: t("reviews.cards.2.text"),
      author: t("reviews.cards.2.author"),
    },
  ];

  return (
    <div>
      <section className="py-20 bg-[#F8F9FA] px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 text-gray-800">
            {t("reviews.title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-[2rem] shadow-xl shadow-gray-200/40 relative flex flex-col justify-between"
              >
                <div>
                  <div className="text-5xl text-gray-200 font-serif absolute top-6 left-8 rotate-180">
                    "
                  </div>
                  <p className="text-gray-600 leading-relaxed text-lg mb-8 relative z-10">
                    {review.text}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-4 border-t pt-6">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="font-bold text-gray-700">
                    {review.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
