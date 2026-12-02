import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { OfficeCard } from "../components/offices/OfficeCard";
import { HERAT_DISTRICTS } from "../i18n/dari";
import { Building2, Search, MapPin } from "lucide-react";
const OfficesPage = () => {
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [district, setDistrict] = useState("\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627");
  const [search, setSearch] = useState("");
  const fetchOffices = async () => {
    setLoading(true);
    try {
      const data = await apiService.getOffices({ district, search, status: "approved" });
      setOffices(data);
    } catch (error) {
      console.error("Failed to fetch offices", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOffices();
  }, [district, search]);
  return <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-10 space-y-5 sm:space-y-8">
      
      {
    /* Page Header */
  }
      <div className="bg-gradient-to-r from-slate-900 to-teal-950 text-white p-8 rounded-3xl shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
          <Building2 className="w-4 h-4" />
          <span>راهنمای دفاتر معتبر معاملات هرات</span>
        </div>
        <h1 className="text-3xl font-black">دفاتر معتبر رهنمای معاملات در هرات</h1>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          لیست کامل دفاتر رسمی و پروانه‌دار رهنمای معاملات در تمام ناحیه‌های شهر هرات. مستقیم با مدیران دفاتر در ارتباط باشید.
        </p>
      </div>

      {
    /* Filter & Search Bar */
  }
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Search className="w-3.5 h-3.5 text-emerald-600" />
            <span>جستجوی نام دفتر یا مدیر</span>
          </label>
          <input
    type="text"
    placeholder="مثلا: رهنمای معاملات ابریشم..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>فیلتر بر اساس ناحیه</span>
          </label>
          <select
    value={district}
    onChange={(e) => setDistrict(e.target.value)}
    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  >
            {HERAT_DISTRICTS.map((d) => <option key={d} value={d}>
                {d}
              </option>)}
          </select>
        </div>

      </div>

      {
    /* Office Cards List */
  }
      {loading ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3].map((n) => <div key={n} className="h-64 bg-slate-100 rounded-2xl animate-pulse" />)}
        </div> : offices.length === 0 ? <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto">
          <h3 className="text-base font-bold text-slate-800">هیچ دفتری یافت نشد.</h3>
          <p className="text-slate-500 text-xs">لطفا عبارت جستجو یا ناحیه انتخابی را تغییر دهید.</p>
        </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {offices.map((office) => <OfficeCard key={office.id} office={office} />)}
        </div>}

    </div>;
};
export {
  OfficesPage
};
