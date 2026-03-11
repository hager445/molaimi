import React from "react";
import { BsBook, BsClock } from "react-icons/bs";
import Button from "../../../ui/Button";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

export default function TeacherCard({ id, teacherInfo, totalClass }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  console.log(teacherInfo);
  const { id: urlID } = useParams();
  return (
    <>
      <div
        key={id}
        className="max-w-sm mx-auto bg-white hover:border-0 cursor-pointer hover:shadow-lg border border-[#f3f4f6d0] rounded-0 p-6 flex flex-col items-center text-center shadow-sm "
      >
        {/* صورة مدورة */}
        <img
          src={`https://randomuser.me/api/portraits/${id % 2 === 0 ? "women" : "men"}/${id}.jpg`}
          alt={teacherInfo?.name}
          className="w-24 h-24 rounded-full mb-4 border-2 border-[var(--main-color)]"
        />

        {/* الاسم */}
        <h3 className="text-lg font-bold mb-2">{teacherInfo?.name}</h3>

        {/* التعليم */}
        <p className="text-gray-600 mb-2 flex items-center gap-2">
          <BsBook className="text-[var(--main-color)]" />
          {teacherInfo?.education}
        </p>

        {/* الخبرة */}
        <p className="text-gray-500 mb-4 flex items-start gap-2">
          <BsClock className="text-[var(--main-color)] mt-1" />
          {teacherInfo?.exp}
        </p>
        <div className="w-full h-[1px] bg-[#F3F4F6] my-4"></div>
        {/* زر */}
        {!urlID && (
          <Button
            onClick={() =>
              navigate(`/select-tutor-public-profile/${id}`, {
                state: { teacher: teacherInfo, totalClass: totalClass },
              })
            }
            bgColor="bg-[var(--main-color)]"
            hoverColor="hover:bg-transparent hover:border hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
            textColor="text-white"
          >
            {t("viewSchedule")}
          </Button>
        )}
      </div>
    </>
  );
}
