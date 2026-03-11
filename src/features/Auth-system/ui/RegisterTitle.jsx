import React from "react";
import { useLocation } from "react-router-dom";

export default function RegisterTitle({ t }) {
  let titleText = "";
  const location = useLocation();
  const path = location.pathname;

  if (path.includes("student")) {
    titleText = t("registerStudents");
  } else if (path.includes("tutor")) {
    titleText = t("registerTutors");
  } else if (path.includes("saler")) {
    titleText = t("registerSaler");
  }
  return (
    <h1 className="text-2xl font-black text-center mb-8 text-gray-800">
      {titleText}
    </h1>
  );
}
