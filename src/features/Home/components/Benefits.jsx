import React from "react";
import { useTranslation } from "react-i18next";

export default function Benefits() {
  const { t } = useTranslation();

  const cards = t("benefits.cards", { returnObjects: true });
  const highlight = t("benefits.highlight", { returnObjects: true });

  return (
    <div>
      <section className="py-16 bg-white px-6">
        <div className="container mx-auto flex flex-col lg:flex-row gap-8">
          {/* Cards Section */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-[2rem] shadow-lg shadow-gray-100 border border-gray-50 text-center flex flex-col items-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: card.color }}
                >
                  <img
                    src={`https://img.icons8.com/ios-filled/50/ffffff/${card.icon}`}
                    className="w-8 h-8"
                    alt={card.title}
                  />
                </div>
                <h3 className="text-xl font-black mb-4">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Highlight Box */}
          <div className="w-full lg:w-1/3 bg-[#5D9289] rounded-[2.5rem] p-12 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-20 w-24 h-24 border-2 border-white rounded-lg rotate-12"></div>
            <div className="absolute bottom-4 left-4 opacity-20 w-16 h-16 border-2 border-white rounded-full"></div>

            <h2 className="text-6xl font-black leading-tight mb-4 relative z-10">
              {highlight.title}
            </h2>
            <div className="w-20 h-2 bg-white/30 rounded-full mb-8"></div>
            <p className="text-white/80 text-xl font-medium leading-relaxed italic">
              {highlight.quote}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
