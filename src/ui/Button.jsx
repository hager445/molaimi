import React from "react";

export default function Button({
  children,
  bgColor,
  hoverColor,
  icon,
  style,
  textColor,
  onClick,
  clicked,
  id,
  clickedBg,
}) {
  return (
    <button
      onClick={onClick}
      className={`flex text-nowrap items-center hover:border-0 border-0 justify-center gap-2 px-12 py-3 rounded-sm  ${textColor} transition ${style} ${bgColor} ${hoverColor} ${clicked ? `${clickedBg} text-white` : ""}`}
    >
      {icon}
      {children}
    </button>
  );
}
