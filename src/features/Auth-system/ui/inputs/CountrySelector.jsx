import ct from "countries-and-timezones";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function CountrySelect({ value, onChange }) {
  const countries = ct.getAllCountries();
  const { t } = useTranslation();
  useEffect(() => {
    console.log(countries);
  }, []);
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-4 ps-12 bg-gray-50 border border-gray-100 rounded-xl text-gray-500"
    >
      <option value="">{t("country")}</option>
      {Object.values(countries).map((country) => (
        <option key={country.id} value={country.id}>
          {country.name}
        </option>
      ))}
    </select>
  );
}
