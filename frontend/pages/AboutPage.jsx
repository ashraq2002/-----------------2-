import { Building2, ShieldCheck, MapPin, Users } from "lucide-react";
const AboutPage = () => {
  return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-8 sm:space-y-12">
      
      {
    /* Header */
  }
      <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto px-2">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
          <Building2 className="w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <h1 className="text-xl sm:text-3xl font-black text-slate-900 leading-snug">
          درباره پلتفرم آنلاین املاک هرات
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          نخستین و جامع‌ترین مرجع آنلاین جستجوی مسکن، زمین، دکان و دفاتر رهنمای معاملات معتبر در ولایت هرات
        </p>
      </div>

      {
    /* Main Vision */
  }
      <div className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-3 sm:space-y-4">
        <h2 className="text-base sm:text-xl font-black text-slate-900 border-b border-slate-100 pb-2.5 sm:pb-3">
          هدف و ماموریت ما
        </h2>
        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
          بازار مسکن و املاک در ولایت هرات همواره از پویایی بالایی برخوردار بوده است. پلتفرم «املاک هرات» با هدف ایحاد شفافیت، سهولت در دسترسی به فایل‌های مسکونی و تجارتی، و ایجاد پل ارتباطی مستقیم میان هم‌وطنان شریف و دفاتر رسمی رهنمای معاملات طراحی گردیده است.
        </p>
        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
          خواه در جستجوی خرید یک حویلی مدرن در شهر نو باشید، یا یک آپارتمان شیک در جاده ولایت، یا زمین در بکرآباد و شیدایی؛ پلتفرم ما گزینه‌های متنوع را با مشخصات کامل و قیمت‌های واقعی در اختیار شما قرار می‌دهد.
        </p>
      </div>

      {
    /* Features Grid */
  }
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5 sm:space-y-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">اعتبارسنجی دفاتر</h3>
          <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed">
            تنها دفاتر رهنمای معاملات دارای جواز و پروانه رسمی پس از بررسی مدیریت سیستم اجازه انتشار آگهی می‌یابند.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5 sm:space-y-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center">
            <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">پوشش کامل هرات</h3>
          <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed">
            پوشش جغرافیایی کامل از مرکز شهر هرات (ناحیه ۱ تا ۱۰) تا ولسوالی‌های انجیل، گذره و غوریان.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5 sm:space-y-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">پشتیبانی همه‌روزه</h3>
          <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed">
            تیم پشتیبانی ما آماده پاسخگویی به سوالات و راهنمایی خریداران و صاحبان آژانس‌های املاک در هرات است.
          </p>
        </div>
      </div>

    </div>;
};
export {
  AboutPage
};
