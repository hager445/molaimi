import React from "react";
import Password from "./inputs/Password";
import PhoneSelector from "./inputs/PhoneSelector";
import CountrySelector from "./inputs/CountrySelector";
import { InputWithIcon } from "./inputs/InputWithIcon";
import {
  BsPerson,
  BsEnvelope,
  BsPhone,
  BsGlobe,
  BsBookmark,
  BsAward,
} from "react-icons/bs";
export default function StudentsForm({ t, stages, grades }) {
  return (
    <>
      {/* Name */}
      <InputWithIcon icon={<BsPerson />}>
        <input
          type="text"
          placeholder={t("name")}
          className="w-full ps-12 p-4 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>

      {/* Stage & Grade */}
      <div className="grid grid-cols-2 gap-4">
        <InputWithIcon icon={<BsBookmark />}>
          <select className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl text-gray-500">
            <option>{t("stage")}</option>
            {stages.map((stage) => (
              <option key={stage.value} value={stage.value}>
                {t(stage.label)}
              </option>
            ))}
          </select>
        </InputWithIcon>

        <InputWithIcon icon={<BsAward />}>
          <select className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl text-gray-500">
            <option>{t("grade")}</option>
            {grades.map((grade) => (
              <option key={grade.value} value={grade.value}>
                {t(grade.label)}
              </option>
            ))}
          </select>
        </InputWithIcon>
      </div>

      {/* Email */}
      <InputWithIcon icon={<BsEnvelope />}>
        <input
          type="email"
          placeholder={t("email")}
          className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>

      {/* Confirm Email */}
      <InputWithIcon icon={<BsEnvelope />}>
        <input
          type="email"
          placeholder={t("confirmEmail")}
          className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>

      {/* Phone */}
      <div className="flex gap-2">
        <PhoneSelector />
        <InputWithIcon icon={<BsPhone />}>
          <input
            type="tel"
            placeholder={t("phone")}
            className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
          />
        </InputWithIcon>
      </div>

      {/* Country */}
      <InputWithIcon icon={<BsGlobe />}>
        <CountrySelector className="pl-11" />
      </InputWithIcon>
      <Password />
    </>
  );
}
