import React from "react";

export default function Input({
  type,
  placeholder,
  inputStyle,
  dispatch,
  field,
}) {
  return (
    <>
      {" "}
      <input
        type={type}
        onChange={(e) =>
          dispatch?.({
            type: "setField",
            field: field,
            payload: e.target.value,
          })
        }
        placeholder={placeholder}
        className={`w-full ps-12 p-3 pl-11 bg-gray-50 border border-gray-100 rounded-xl ${inputStyle}`}
      />
    </>
  );
}
