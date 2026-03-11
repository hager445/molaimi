// src/components/CartItem.jsx
import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../ui/Button";

export default function CartItem({ item, onRemove }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200 mb-4">
      <div className="grid grid-cols-6 gap-4 items-center text-right">
        <p className="col-span-1">{item.packageName}</p>
        <p className="col-span-1">{item.teacherName}</p>
        <p className="col-span-2">
          {item.times.map((day) => (
            <span key={day.date} className="block">
              {day.day} : {day.slots.join(", ")}
            </span>
          ))}
        </p>
        <p className="col-span-1">{item.totalLessons}</p>
        <p className="col-span-1">{item.price.toFixed(2)}</p>
        <div className="col-span-1">
          <Button
            bgColor="bg-red-500"
            hoverColor="hover:bg-transparent hover:border hover:border-red-500 hover:text-red-500"
            textColor="text-white"
            onClick={() => onRemove(item.id)}
          >
            {t("remove")}
          </Button>
        </div>
      </div>
    </div>
  );
}
