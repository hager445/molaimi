// src/components/SelectedTimes.jsx
import React from "react";

import { useTranslation } from "react-i18next";
import Button from "../../../ui/Button";
import { useNavigate } from "react-router-dom";
import TeacherSchedule from "../../../ui/TeacherSchedule";

export default function SelectedTimes({
  times,
  setTimes,
  totalClass,
  setSelectedButtons,
}) {
  const { t } = useTranslation();

  if (times.length === 0) {
    return <TeacherSchedule />;
  }
  return (
    <>
      <div className="flex justify-between items-start bg-white p-4 rounded-xl border border-gray-200 mb-6">
        <div className="text-right space-y-2">
          {times?.map((day) => (
            <div key={day.date}>
              <p className="font-bold">
                {day.day} {day.time}
              </p>
              {day?.slots?.map((slot, i) => (
                <p key={i}>{slot}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="flex-shrink-0">
          <Button
            bgColor="bg-[var(--main-color)]"
            hoverColor="hover:bg-transparent hover:border hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
            textColor="text-white"
            onClick={() => {
              setSelectedButtons([]);
              setTimes([]);
            }}
          >
            {t("editTimes")}
          </Button>
        </div>
      </div>
    </>
  );
}
