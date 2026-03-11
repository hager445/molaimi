import React from "react";
import { InputWithIcon } from "./inputs/InputWithIcon";
import Password from "./inputs/Password";
import PhoneSelector from "./inputs/PhoneSelector";
import CountrySelector from "./inputs/CountrySelector";
import {
  BsAward,
  BsBookmark,
  BsEnvelope,
  BsGeoAlt,
  BsGlobe,
  BsPerson,
  BsPhone,
} from "react-icons/bs";

export default function TeachersForm({ t }) {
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
      {/* gender */}
      <div className="grid grid-cols-3 items-center gap-4">
        <label className="text-lg text-center">{t("gender")}</label>
        <label className="flex items-center gap-3 ps-4 p-4 bg-gray-50 border border-gray-100 rounded-xl cursor-pointer">
          <input
            type="radio"
            name="gender"
            value="male"
            className="accent-[var(--main-color)]"
          />
          <span>{t("male")}</span>
        </label>

        <label className="flex items-center gap-3 ps-4 p-4 bg-gray-50 border border-gray-100 rounded-xl cursor-pointer">
          <input
            type="radio"
            name="gender"
            value="female"
            className="accent-[var(--main-color)]"
          />
          <span>{t("female")}</span>
        </label>
      </div>
      {/* Stage & Grade */}
      <div className="grid grid-cols-2 gap-4">
        {/* <InputWithIcon icon={<BsBookmark />}>
          <select className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl text-gray-500">
            <option>{t("stage")}</option>
            {stages.map((stage) => (
              <option key={stage.value} value={stage.value}>
                {t(stage.label)}
              </option>
            ))}
          </select>
        </InputWithIcon> */}
        {/* 
        <InputWithIcon icon={<BsAward />}>
          <select className="w-full p-4 ps-12 pl-11 bg-gray-50 border border-gray-100 rounded-xl text-gray-500">
            <option>{t("grade")}</option>
            {grades.map((grade) => (
              <option key={grade.value} value={grade.value}>
                {t(grade.label)}
              </option>
            ))}
          </select>
        </InputWithIcon> */}
      </div>

      {/* Email */}
      <InputWithIcon icon={<BsEnvelope />}>
        <input
          type="email"
          placeholder={t("email")}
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

      {/* University Degree */}
      <InputWithIcon icon={<BsAward />}>
        <input
          type="text"
          placeholder={t("university_degree")}
          className="w-full ps-12 p-4 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>

      {/* City */}
      <InputWithIcon icon={<BsGlobe />}>
        <input
          type="text"
          placeholder={t("city")}
          className="w-full ps-12 p-4 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>

      {/* Address */}
      <InputWithIcon icon={<BsGeoAlt />}>
        <input
          type="text"
          placeholder={t("address")}
          className="w-full ps-12 p-4 pl-11 bg-gray-50 border border-gray-100 rounded-xl"
        />
      </InputWithIcon>
      <InputWithIcon icon={<BsBookmark />}>
        <textarea
          placeholder={t("teaching_experience_placeholder")}
          rows={4}
          className="w-full ps-12 p-4 pl-11 bg-gray-50 border border-gray-100 rounded-xl resize-none"
        ></textarea>
      </InputWithIcon>
      <Password />
    </>
  );
}
