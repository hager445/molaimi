import React, { useContext, useEffect, useReducer } from "react";
import Input from "../features/Auth-system/ui/inputs/Input";
import { useTranslation } from "react-i18next";
import SelectInput from "../features/Auth-system/ui/inputs/SelectInput";
import Button from "./Button";
import { FilterContext } from "../contexts/FilterProvider";

export default function Filter() {
  const { t } = useTranslation();
  const genderOptions = [
    { value: "male", label: "male" },
    { value: "female", label: "female" },
  ];
  const timeOptions = [
    { value: "morning", label: "morning" },
    { value: "evening", label: "evening" },
  ];
  const { dispatch } = useContext(FilterContext);
  //   useEffect(() => {

  //    setNewFilteredArray((value)=>{

  //    })

  //   }, [filterValues]);

  return (
    <nav className=" px-8 py-8 bg-white sticky top-0 z-50 shadow-sm transition-shadow">
      <div className="flex items-center  gap-5 w-[70%]">
        <Input
          type={"text"}
          placeholder={t("teacherName")}
          dispatch={dispatch}
          field={"name"}
        />
        <SelectInput
          placeholder="gender"
          options={genderOptions}
          dispatch={dispatch}
          field={"gender"}
        />
        <SelectInput
          placeholder="preferred_time"
          options={timeOptions}
          dispatch={dispatch}
          field={"timing"}
        />
        <Button
          bgColor={"bg-[var(--main-color)]"}
          textColor={"text-white"}
          hoverColor={"hover:bg-black"}
        >
          {t("search")}
        </Button>
      </div>
    </nav>
  );
}
