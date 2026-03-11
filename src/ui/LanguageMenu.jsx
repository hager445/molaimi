import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { storeInLocalestorage } from "../services/localstorage";
export default function LanguageMenu() {
  const [currentLang, setCurrentLang] = useState();
  const [open, setOpen] = useState(false);
  const { i18n } = useTranslation();

  const languages = [
    { label: "English", lang: "en" },
    { label: "العربية", lang: "ar" },
  ];
  useEffect(() => {
    setCurrentLang(i18n.language);
    setOpen(false);
  }, [i18n.language]);

  return (
    <div className="relative">
      {/* Main Icon */}
      <span
        onClick={() => setOpen((opened) => !opened)}
        className="font-bold px-2 cursor-pointer text-[#628E86] border border-[#628E86] border-2 hover:opacity-80"
      >
        {currentLang === "ar" ? "ع" : currentLang}
      </span>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-[150px] p-4 bg-white shadow-lg rounded-lg overflow-hidden animate-fadeIn">
          {languages.map((lang, index) => (
            <div key={index}>
              <button
                onClick={() => {
                  storeInLocalestorage("lang", lang.lang);
                  i18n.changeLanguage(lang.lang);
                }}
                className="w-full text-right px-4 bg-white py-2 text-sm border-0 hover:text-[#628E86] hover:bg-gray-50 transition"
              >
                {lang.label}
              </button>

              {index !== languages.length - 1 && (
                <div className="border-b border-dotted border-[#628E86] mx-3"></div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
