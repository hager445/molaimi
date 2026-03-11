import { useTranslation } from "react-i18next";

export function InputWithIcon({ icon, children }) {
  const { i18n } = useTranslation();

  return (
    <div className="relative w-full">
      <span
        className={`absolute ${i18n.language === "ar" ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none`}
      >
        {icon}
      </span>
      <span className="">{children}</span>
    </div>
  );
}
