import { useTranslation } from "react-i18next";
import Button from "./Button";
import { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import SelectedTimes from "../features/select-tutor/components/SelectedTimes";

export const schedule = [
  {
    day: "thursday",
    date: "2026-03-12",
    times: ["13:00", "20:00", "23:00"],
  },
  {
    day: "friday",
    date: "2026-03-13",
    times: ["14:00", "19:00", "23:00"],
  },
  {
    day: "saturday",
    date: "2026-03-14",
    times: ["14:00", "16:00", "19:00"],
  },
  {
    day: "sunday",
    date: "2026-03-15",
    times: ["15:00", "18:00", "20:00"],
  },
  {
    day: "monday",
    date: "2026-03-16",
    times: ["15:00", "18:00", "20:00"],
  },
];
export default function TeacherSchedule({ totalClass }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedButtons, setSelectedButtons] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  return (
    <div className="bg-white border border-[#F3F4F6] rounded-xl p-6 w-full">
      {/* title */}
      {/* <h2 className="text-xl font-bold mb-2">{t("availableTimesTitle")}</h2> */}

      {/* table */}

      {selectedButtons.length >= totalClass ? (
        <>
          <SelectedTimes
            times={selectedTimes}
            setTimes={setSelectedTimes}
            totalClass={totalClass}
            setSelectedButtons={setSelectedButtons}
          />
          <Button
            onClick={() => navigate(`/view-cart`)}
            bgColor="bg-[var(--main-color)] text-white"
            textColor="text-[var(--main-color)]"
            hoverColor="hover:bg-[var(--main-color)] hover:text-white"
            border="border border-[var(--main-color)]"
            style="mx-auto "
          >
            {t("addToCart")}
          </Button>
        </>
      ) : (
        <>
          <table className="w-full text-center border-collapse">
            {/* header */}
            <thead>
              <tr className="bg-[var(--main-color)] text-white">
                <th className="py-3">{t("day")}</th>
                <th>{t("date")}</th>
                <th>1</th>
                <th>2</th>
                <th>3</th>
              </tr>
            </thead>

            <tbody>
              {schedule?.map((item, i) => (
                <tr key={i} className="border-b">
                  <td className="py-4 font-semibold">{t(item.day)}</td>

                  <td>{item.date}</td>

                  {item?.times?.map((time, index) => (
                    <td key={index}>
                      <Button
                        onClick={() => {
                          const uniqueKey = `${i}-${index}`;
                          const alreadySelected =
                            selectedButtons.includes(uniqueKey);

                          if (alreadySelected) {
                            // deselect it
                            setSelectedButtons(
                              selectedButtons.filter((i) => i !== uniqueKey),
                            );
                          } else {
                            // limit to totalClass count
                            if (selectedButtons.length >= totalClass) return;
                            setSelectedButtons([...selectedButtons, uniqueKey]);
                            setSelectedTimes([
                              ...selectedTimes,
                              { day: item.day, time: time },
                            ]);
                          }
                        }}
                        clicked={selectedButtons.includes(`${i}-${index}`)}
                        clickedBg="bg-[var(--main-color)]"
                        style="px-3 py-1 border border-[var(--main-color)] text-[var(--main-color)] rounded hover:bg-[var(--main-color)] hover:text-white transition"
                      >
                        {time}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Button
            bgColor="bg-[var(--main-color)] text-white"
            textColor="text-[var(--main-color)]"
            hoverColor="hover:bg-[var(--main-color)] hover:text-white"
            border="border border-[var(--main-color)]"
            style={"mx-auto"}
          >
            {t("requestAlternativeTimes")}
          </Button>
        </>
      )}
    </div>
  );
}
