import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../ui/Button";

import Form from "../../Auth-system/ui/Form";
export const cartItems = [
  {
    packageName: {
      ar: "تأسيس الأطفال - 60 دقيقة",
      en: "Kids Foundation - 60 min",
    },
    teacherName: { ar: "كرم سيد رمضان يعقوب", en: "Karam Said Ramadan Yaqoub" },
    times: [
      { day: { ar: "الخميس", en: "Thursday" }, hour: "6:30 PM" },
      { day: { ar: "الخميس", en: "Thursday" }, hour: "10:00 PM" },
    ],
    totalLessons: 2,
    price: 128,
  },
  {
    packageName: {
      ar: "باقة تأسيس الأطفال - 45 دقيقة",
      en: "Kids Foundation - 45 min",
    },
    teacherName: {
      ar: "أمل ماجدي عبدالمقصود القلتاوي",
      en: "Amal Magdy Abd El-Maqsoud Al-Qaltawy",
    },
    times: [
      { day: { ar: "الجمعة", en: "Friday" }, hour: "2:00 PM" },
      { day: { ar: "الجمعة", en: "Friday" }, hour: "7:00 PM" },
    ],
    totalLessons: 2,
    price: 64,
  },
];

export default function CartSummary() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language; // "ar" أو "en"

  // حساب الإجمالي
  const totalPrice = cartItems?.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      <div className="overflow-x-auto w-full p-4 bg-white rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4">{t("cartContents")}</h2>

        <table className="w-full text-center border-collapse">
          <thead className="bg-[var(--main-color)] text-white">
            <tr>
              <th className="px-4 py-2">{t("packageName")}</th>
              <th className="px-4 py-2">{t("teacherName")}</th>
              <th className="px-4 py-2">{t("lessonTimes")}</th>
              <th className="px-4 py-2">{t("totalLessons")}</th>
              <th className="px-4 py-2">{t("packagePrice")}</th>
              <th className="px-4 py-2">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {cartItems?.map((item, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="px-4 py-2">{item.packageName[lang]}</td>
                <td className="px-4 py-2">{item.teacherName[lang]}</td>
                <td className="px-4 py-2">
                  {item.times.map((time, i) => (
                    <div key={i}>
                      {time.day[lang]} : {time.hour}
                    </div>
                  ))}
                </td>
                <td className="px-4 py-2">{item.totalLessons}</td>
                <td className="px-4 py-2">{item.price.toFixed(2)}</td>
                <td className="px-4 py-2">
                  <Button
                    bgColor="bg-[var(--main-color)] text-white"
                    hoverColor="hover:bg-transparent hover:border hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
                    textColor="text-white"
                  >
                    {t("remove")}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-100 font-bold">
            <tr>
              <td colSpan={4} className="px-4 py-2 text-right">
                {t("totalDue")}
              </td>
              <td colSpan={2} className="px-4 py-2">
                {totalPrice} {t("currency")}
              </td>
            </tr>
          </tfoot>
        </table>

        <div className="flex flex-col sm:flex-row justify-between mt-6 gap-2">
          <Button
            bgColor="bg-[var(--main-color)] text-white"
            hoverColor="hover:bg-transparent hover:border hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
            textColor="text-white"
          >
            {t("addAnotherPackage")}
          </Button>

          <Button
            bgColor="bg-[var(--main-color)] text-white"
            hoverColor="hover:bg-transparent hover:border hover:border-[var(--main-color)] hover:text-[var(--main-color)]"
            textColor="text-white"
          >
            {t("continueToPayment")}
          </Button>
        </div>
      </div>
      <div className="w-[50%] mx-auto">
        <p className="font-bold mb-7 text-2xl">
          يرجى التسجيل للوصول لخطوة الدفع
        </p>
        <Form t={t} />
      </div>
    </>
  );
}
