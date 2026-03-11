import React, { useEffect } from "react";

import StudentsForm from "./StudentsForm";
import SalesForm from "./SalesForm";
import { useLocation } from "react-router-dom";
import TeachersForm from "./TeachersForm";
export default function Form({ t }) {
  const location = useLocation();

  const stages = [
    { value: "primary", label: "primary_stage" },
    { value: "middle", label: "middle_stage" },
    { value: "high", label: "high_stage" },
  ];

  const grades = [
    { value: "grade1", label: "grade_1" },
    { value: "grade2", label: "grade_2" },
    { value: "grade3", label: "grade_3" },
    { value: "grade4", label: "grade_4" },
  ];
  useEffect(() => {
    console.log(location);
  }, [location]);

  return (
    <form className="space-y-4 text-right">
      {location.pathname.includes("tutor") ? (
        <TeachersForm t={t} />
      ) : location.pathname.includes("saler") ? (
        <SalesForm t={t} />
      ) : (
        <StudentsForm stages={stages} grades={grades} t={t} />
      )}

      {/* <SalesForm /> */}
      {/* checkbox */}
      <div className="flex items-start gap-2 py-2">
        <input type="checkbox" id="terms" className="mt-1 accent-[#4D8076]" />
        <label
          htmlFor="terms"
          className="text-xs text-gray-500 leading-relaxed cursor-pointer"
        >
          {t("terms_text")}
        </label>
      </div>
      <button className="w-full bg-[#4D8076] text-white py-4 rounded-xl font-bold text-lg">
        {t("register")}
      </button>
    </form>
  );
}
