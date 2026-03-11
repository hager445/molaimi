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

export default function SalesForm({ t }) {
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

      <InputWithIcon>
        <textarea
          placeholder={t("marketing_experience_placeholder")}
          rows={2}
          className="w-full ps-12 p-4 pl-11  bg-gray-50 border border-gray-100 rounded-xl resize-none"
        ></textarea>
      </InputWithIcon>
      <Password />
    </>
  );
}
