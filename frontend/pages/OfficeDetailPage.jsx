import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { apiService } from "../services/api";
import { PropertyCard } from "../components/properties/PropertyCard";
import {
  MapPin,
  PhoneCall,
  MessageCircle,
  Building2,
  CheckCircle2,
  Send,
  Instagram,
  User,
  ArrowRight
} from "lucide-react";
const OfficeDetailPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchOffice = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await apiService.getOfficeById(id);
        setData(res);
      } catch (err) {
        console.error("Error fetching office", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffice();
  }, [id]);
  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 font-bold text-sm">در حال دریافت فایل‌های دفتر رهنمای معاملات...</p>
      </div>;
  }
  if (!data) {
    return <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <h2 className="text-lg font-bold text-slate-800">دفتر مورد نظر یافت نشد.</h2>
        <Link to="/offices" className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold inline-block">
          لیست دفاتر
        </Link>
      </div>;
  }
  const { office, properties } = data;
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-10 space-y-5 sm:space-y-10">
      
      <Link
    to="/offices"
    className="flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-bold text-xs transition bg-white px-3.5 py-2 rounded-xl border border-slate-200 w-fit"
  >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به لیست دفاتر هرات</span>
      </Link>

      {
    /* Office Header Card */
  }
      <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-5">
            <img
    src={office.logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=300&q=80"}
    alt={office.officeName}
    loading="lazy"
    decoding="async"
    className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-200 shadow-md shrink-0"
  />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">{office.officeName}</h1>
                {office.isApproved && <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    تایید شده رسمی
                  </span>}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>مدیر دفتر: {office.ownerName}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>{office.district} — {office.fullAddress}</span>
              </div>
            </div>
          </div>

          {
    /* Social & Contact Actions */
  }
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
    href={`https://wa.me/${office.whatsapp || office.phone}`}
    target="_blank"
    rel="noreferrer"
    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md shadow-emerald-600/20"
  >
              <MessageCircle className="w-4 h-4" />
              <span>ارتباط در واتساپ</span>
            </a>

            <a
    href={`tel:${office.phone}`}
    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-2"
  >
              <PhoneCall className="w-4 h-4" />
              <span>تماس مستقیم</span>
            </a>

            {office.telegram && <a
    href={`https://t.me/${office.telegram.replace("@", "")}`}
    target="_blank"
    rel="noreferrer"
    className="p-2.5 bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white rounded-xl transition"
    title="تلگرام"
  >
                <Send className="w-4 h-4" />
              </a>}

            {office.instagram && <a
    href={`https://instagram.com/${office.instagram}`}
    target="_blank"
    rel="noreferrer"
    className="p-2.5 bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white rounded-xl transition"
    title="اینستاگرام"
  >
                <Instagram className="w-4 h-4" />
              </a>}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-2">درباره دفتر:</h3>
          <p className="text-slate-600 text-xs leading-relaxed max-w-4xl">
            {office.description}
          </p>
        </div>
      </div>

      {
    /* Office Property Listings */
  }
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            <span>املاک و فایل‌های ثبت‌شده توسط {office.officeName}</span>
          </h2>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
            تعداد فایل‌ها: {properties.length}
          </span>
        </div>

        {properties.length === 0 ? <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-500 text-xs font-bold">
            در حال حاضر هیچ ملکی توسط این دفتر به ثبت نرسیده است.
          </div> : <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
            {properties.map((prop) => <PropertyCard key={prop.id} property={prop} />)}
          </div>}
      </div>

    </div>;
};
export {
  OfficeDetailPage
};
