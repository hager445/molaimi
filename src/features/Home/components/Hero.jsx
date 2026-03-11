import React from "react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  const images = [
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=80",
  ];

  return (
    <div>
      <section className="container mx-auto px-8 py-16 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Images Grid */}
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-3">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className={`custom-shape-${i % 2 === 0 ? "1" : "2"} w-full h-44 object-cover shadow-lg`}
              alt={t("hero.imageAlt")}
            />
          ))}
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-right">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-1">
              <div className="w-3 h-3 rotate-45 bg-[#4D8076]"></div>
              <div className="w-3 h-3 rotate-45 bg-[#D98E73]"></div>
              <div className="w-3 h-3 rotate-45 bg-[#4D8076]"></div>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
              {t("hero.subtitle")}
            </h2>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-[#D98E73] mb-8 leading-[1.3]">
            {t("hero.title")}
          </h1>

          <p className="text-gray-500 text-lg leading-relaxed max-w-xl">
            {t("hero.description")}
          </p>
        </div>
      </section>
    </div>
  );
}
