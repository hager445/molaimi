import { useTranslation } from "react-i18next";
import { BsChevronDown } from "react-icons/bs";

export default function SelectInput({
  options = [],
  placeholder,
  inputStyle = "",
  dispatch,
  field,
}) {
  const { i18n, t } = useTranslation();

  return (
    <div className="relative w-full">
      <select
        onChange={(e) =>
          dispatch?.({
            type: "setField",
            field: field,
            payload: e.target.value,
          })
        }
        className={`w-full ps-12 p-3 pl-11 bg-gray-50 border border-gray-100 rounded-xl appearance-none ${inputStyle}`}
      >
        <option value="">{t(placeholder)}</option>

        {options.map((item) => (
          <option key={item.value} value={item.value}>
            {t(item.label)}
          </option>
        ))}
      </select>

      {/* Arrow Icon */}
      <BsChevronDown
        className={`absolute top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none
        ${i18n.language === "ar" ? "left-4" : "right-4"}`}
      />
    </div>
  );
}
