import { NavLink, useLocation } from "react-router-dom";

export default function RegisterLink({ t }) {
  const location = useLocation();
  const path = location.pathname;

  let linkText = "";
  let linkHref = "";

  if (path.includes("student")) {
    linkText = t("teacherRegister");
    linkHref = "/tutor/register";
  } else if (path.includes("tutor")) {
    linkText = t("studentRegister");
    linkHref = "/student/register";
  } else if (path.includes("saler")) {
    linkText = `${t("studentRegister")} / ${t("teacherRegister")}`;
    linkHref = "/student";
  }

  return (
    <p className="text-sm">
      <NavLink
        to={linkHref}
        className="text-[#4D8076] hover:text-[var(--main-color)] font-bold underline"
      >
        {linkText}
      </NavLink>
    </p>
  );
}
