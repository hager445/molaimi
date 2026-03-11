import React from "react";

export default function WhyUs() {
  return (
    <div>
      <section className="py-20 bg-[#F8F9FA] px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-gray-800">
            لماذا منصة <span className="text-[#4D8076]">حصتك</span> الأفضل
          </h2>

          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 p-10 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-center">
              {/* السعر */}
              <div className="flex flex-col items-center group">
                <div className="mb-6 text-[#5D9289] text-4xl group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-gray-800">السعر</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  باقات بأسعار مناسبة للجميع
                </p>
              </div>

              {/* إشراف */}
              <div className="flex flex-col items-center group">
                <div className="mb-6 text-[#5D9289] text-4xl group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-gray-800">إشراف</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  فريق إشرافي وأكاديمي لتقييم مستوى تقديم الخدمات ومعالجة
                  ملاحظات الطلاب والطالبات
                </p>
              </div>

              {/* الوقت */}
              <div className="flex flex-col items-center group">
                <div className="mb-6 text-[#5D9289] text-4xl group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-gray-800">الوقت</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  مرونة في اختيار وقت الحصص وتغيير المعلم الخاص وبشكل فوري
                </p>
              </div>

              {/* التدريس */}
              <div className="flex flex-col items-center group">
                <div className="mb-6 text-[#5D9289] text-4xl group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-gray-800">
                  التدريس
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  شرح الدروس والتسميع والمساعدة في حل الواجبات وإعداد البحوث
                  والمطويات والتدريب على الاختبارات
                </p>
              </div>

              {/* الجودة */}
              <div className="flex flex-col items-center group">
                <div className="mb-6 text-[#5D9289] text-4xl group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-12 h-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-4 text-gray-800">
                  الجودة
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  معلمين ومعلمات حاصلين على الشهادات العلمية التي تمكنهم من
                  تقديم الدروس الخصوصية
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
