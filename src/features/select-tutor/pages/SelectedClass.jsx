import React, { useContext, useEffect } from "react";
import Pagination from "../../../ui/Pagination";
import TeacherCard from "../ui/TeacherCard";
import { useTranslation } from "react-i18next";

import { FilterContext } from "../../../contexts/FilterProvider";

export default function SelectedClass({ totalClass }) {
  const { newFilteredArray, setCurrentItems, itemsPerPage, teachersData } =
    useContext(FilterContext);
  useEffect(() => {
    console.log(totalClass);
  }, []);
  const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-3 my-12 mb-32 mx-32">
        {[...newFilteredArray]?.map((teacher) => {
          const teacherInfo = t(`teachers.${teacher.id}`, {
            returnObjects: true,
          });
          console.log(teacherInfo);

          return (
            <>
              <TeacherCard
                teacherInfo={teacherInfo}
                id={teacher.id}
                totalClass={totalClass}
              />
            </>
          );
        })}
      </div>
      <Pagination
        data={teachersData}
        setCurrentItems={setCurrentItems}
        itemsPerPage={itemsPerPage}
      />
    </>
  );
}
