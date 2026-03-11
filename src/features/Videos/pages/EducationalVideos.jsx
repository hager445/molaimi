import React from "react";

export default function EducationalVideos() {
  return (
    <>
      <header className="bg-white shadow-sm py-4 px-6 md:px-20 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button className="bg-[#F97316] text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-[#ea6a0f] transition shadow-md">
            🎁 بطاقات هدايا
          </button>
          <button className="bg-[#4D8076] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md">
            فيديوهات تعليمية 🎥
          </button>
        </div>
        <img
          src="https://moalimy.com/assets/images/logo.png"
          className="h-10 md:h-12"
          alt="معلمي"
        />
      </header>

      {/* Search and Title */}
      <section className="container mx-auto mt-12 px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="بحث عن فيديو..."
              className="w-full p-3 pr-10 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4D8076] transition-all bg-white shadow-sm"
            />
            <span className="absolute right-3 top-3.5 opacity-40">🔍</span>
          </div>
          <h1 className="text-2xl font-black text-gray-800 flex items-center gap-2 border-r-4 border-[#4D8076] pr-4">
            فيديوهات تعليمية
          </h1>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {/* Video Card 1 */}
          <div className="video-card group cursor-pointer">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-lg bg-gradient-to-br from-pink-100 to-blue-50 flex items-center justify-center border-4 border-white transition-all">
              <div className="play-btn w-14 h-14 bg-white/95 rounded-full flex items-center justify-center text-[#4D8076] transition-all duration-300 shadow-xl z-10 text-xl">
                ▶
              </div>
              <div className="absolute bottom-4 left-4 bg-black/60 text-white text-[10px] px-3 py-1 rounded-full backdrop-blur-sm">
                00:51
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-white/10 group-hover:bg-transparent transition-all">
                <span className="text-[#4D8076] font-extrabold text-sm leading-tight drop-shadow-sm">
                  خطوات تعديل بيانات حسابك بمنصة معلمي من خلال الموقع
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-600 font-bold text-center group-hover:text-[#4D8076] transition-colors">
              تعديل بيانات الحساب
            </p>
          </div>

          {/* Video Card 2 */}
          <div className="video-card group cursor-pointer">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-lg bg-gradient-to-br from-green-100 to-teal-50 flex items-center justify-center border-4 border-white">
              <div className="play-btn w-14 h-14 bg-white/95 rounded-full flex items-center justify-center text-[#4D8076] transition-all duration-300 shadow-xl z-10 text-xl">
                ▶
              </div>
              <div className="absolute bottom-4 left-4 bg-black/60 text-white text-[10px] px-3 py-1 rounded-full backdrop-blur-sm">
                00:34
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-white/10 group-hover:bg-transparent transition-all">
                <span className="text-[#4D8076] font-extrabold text-sm leading-tight">
                  خطوات مشاهدة تقارير حصة سابقة بمنصة معلمي
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-600 font-bold text-center group-hover:text-[#4D8076] transition-colors">
              تقارير الحصص السابقة
            </p>
          </div>

          {/* Video Card 3 */}
          <div className="video-card group cursor-pointer">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-lg bg-gradient-to-br from-purple-100 to-pink-50 flex items-center justify-center border-4 border-white">
              <div className="play-btn w-14 h-14 bg-white/95 rounded-full flex items-center justify-center text-[#4D8076] transition-all duration-300 shadow-xl z-10 text-xl">
                ▶
              </div>
              <div className="absolute bottom-4 left-4 bg-black/60 text-white text-[10px] px-3 py-1 rounded-full backdrop-blur-sm">
                01:20
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-white/10 group-hover:bg-transparent transition-all">
                <span className="text-[#4D8076] font-extrabold text-sm leading-tight">
                  خطوات الاشتراك وحجز حصة مستعجلة بمنصة معلمي
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-600 font-bold text-center group-hover:text-[#4D8076] transition-colors">
              حجز حصة مستعجلة
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
