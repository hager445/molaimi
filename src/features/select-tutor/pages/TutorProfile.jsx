import React, { useEffect } from "react";

import { useTranslation } from "react-i18next";
import { useLocation, useParams } from "react-router-dom";
import TeacherCard from "../ui/TeacherCard";
import TeacherSchedule from "../../../ui/TeacherSchedule";
import Button from "../../../ui/Button";

export default function TutorProfile() {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const teacher = location.state?.teacher;
  const total_class = location.state?.totalClass;
  //   useEffect(() => {
  //     console.log(teacher);
  //   }, []);
  //   if (!teacher) {
  //     return <p className="text-center mt-20">Teacher not found</p>;
  //   }
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-12 gap-8">
        {/* teacher card */}
        <div className="col-span-12 md:col-span-4">
          <TeacherCard id={id} teacherInfo={teacher} />
        </div>

        {/* schedule card */}
        <div className="col-span-12 md:col-span-8">
          <div className="bg-white border border-[#F3F4F6] rounded-lg p-6">
            {/* title */}
            <h2 className="text-xl font-bold mb-2">
              {t("availableTimesTitle")}
            </h2>

            {/* description */}
            <p className="text-gray-600 mb-6">{t("availableTimesDesc")}</p>

            {/* package info */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
              {/* <p>
                <span className="font-semibold">{t("packageType")}:</span>{" "}
                {t("twoLessons")} ({t("lessonPrice")})
              </p> */}

              <p>
                <span className="font-semibold">{t("lessonsPerWeek")}:</span>{" "}
                {total_class}
              </p>

              <p className="text-gray-500">{t("note")}</p>
            </div>

            {/* schedule */}
            <TeacherSchedule totalClass={total_class} />
          </div>
        </div>
      </div>
    </section>
  );
}
