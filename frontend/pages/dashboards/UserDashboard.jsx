import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiService } from "../../services/api";
import {
  UserCheck,
  Building2,
  Search,
  MapPin,
  ExternalLink,
  ShieldCheck,
  FileText,
  Phone,
  Bookmark,
  ChevronLeft,
  Sparkles
} from "lucide-react";

export const UserDashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [properties, setProperties] = useState([]);
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("recommended");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, officesRes] = await Promise.all([
          apiService.getProperties({ sortBy: "newest" }),
          apiService.getOffices({ status: "approved" })
        ]);
        setProperties(propsRes?.properties || []);
        setOffices(officesRes || []);
      } catch (err) {
        console.error("Failed to load user dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProperties = properties.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title?.toLowerCase().includes(q) ||
      p.district?.toLowerCase().includes(q) ||
      p.fullAddress?.toLowerCase().includes(q)
    );
  }).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. User Profile Header */}
      <header className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-stone-900 text-white flex items-center justify-center font-black text-xl shrink-0">
            {user?.name ? user.name.charAt(0) : "U"}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-stone-900">{user?.name || "کاربر گرامی"}</h1>
              <span className="text-[11px] font-bold text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md">
                {user?.role === "admin" ? "مدیر کل" : user?.role === "office_owner" ? "صاحب دفتر" : "متقاضی مسکن"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
              <span className="font-mono text-[11px]">{user?.email}</span>
              {user?.phone && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono" dir="ltr">{user?.phone}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>عضو پلتفرم املاک هرات</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/properties"
            className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl text-xs transition shadow-xs flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5 text-amber-400" />
            <span>جستجوی کل املاک</span>
          </Link>
          <Link
            to="/offices"
            className="px-4 py-2.5 bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 font-semibold rounded-xl text-xs transition"
          >
            <span>دفاتر معتبر</span>
          </Link>
        </div>
      </header>

      {/* 2. Key Summary Tiles */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span>فایل‌های املاک فعال در هرات</span>
            <Building2 className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{properties.length}</div>
          <p className="text-[11px] text-stone-500">حویلی، آپارتمان، دکان و زمین</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span>دفاتر تاییدشده رهنمای معاملات</span>
            <ShieldCheck className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{offices.length}</div>
          <p className="text-[11px] text-stone-500">دارای جواز رسمی و آدرس مشخص</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span>نواحی شهری تحت پوشش</span>
            <MapPin className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">۱۲</div>
          <p className="text-[11px] text-stone-500">شهر نو، بکرآباد، جاده ولایت و ولسوالی‌ها</p>
        </div>
      </section>

      {/* 3. Tabbed Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="بخش‌های پنل کاربری" className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
          <button
            onClick={() => setActiveTab("recommended")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "recommended" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            جایدادهای پیشنهادی هرات
          </button>

          <button
            onClick={() => setActiveTab("legal_guide")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "legal_guide" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            راهنمای حقوقی معامله امن
          </button>

          <button
            onClick={() => setActiveTab("profile_info")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "profile_info" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            مشخصات حساب کاربری
          </button>
        </nav>

        {activeTab === "recommended" && (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="جستجو در جایدادها..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-8 pl-3 py-1.5 text-xs bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 placeholder:text-stone-400"
            />
          </div>
        )}
      </div>

      {/* Tab 1: Recommended Properties */}
      {activeTab === "recommended" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProperties.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden flex flex-col hover:border-stone-300 transition"
              >
                <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
                  <img
                    src={prop.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"}
                    alt={prop.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {prop.purpose === "sale" ? "فروشی" : prop.purpose === "rent" ? "کرایی" : "گروی/رهن"}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-bold text-stone-900 text-sm line-clamp-1">{prop.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{prop.district}</span>
                      <span aria-hidden="true">·</span>
                      <span>{prop.areaSqm} متر مربع</span>
                      {prop.rooms > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{prop.rooms} اتاق</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-stone-900 font-mono tabular-nums" dir="ltr">
                        ${(prop.priceUSD || 0).toLocaleString()}
                      </div>
                      <div className="text-[10px] text-stone-500 font-mono tabular-nums" dir="ltr">
                        {(prop.priceAFN || 0).toLocaleString()} افغانی
                      </div>
                    </div>

                    <Link
                      to={`/properties/${prop.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold transition"
                    >
                      <span>جزئیات</span>
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-800 hover:text-stone-950 underline underline-offset-4"
            >
              <span>مشاهده تمام فایل‌های املاک در هرات ({properties.length} جایداد)</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Tab 2: Legal Guide */}
      {activeTab === "legal_guide" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-stone-900 text-sm">نکات مهم بررسی قباله و اسناد شرعی در هرات</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              پیش از هرگونه پرداخت پیش‌پرداخت، حتماً از دفتر رهنمای معاملات بخواهید اصل قباله شرعی و تاییدیه ریاست عدلیه را ارائه دهد و حدود اربعه ملک را در محل بررسی نمایید.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-stone-900 text-sm">قراردادهای کرایه و گروی استاندارد</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              در معاملات کرایه و رهن، قرارداد باید با امضای حداقل دو شاهد معتبر و مهر رسمی دفتر رهنمای معاملات ثبت شود تا از هرگونه اختلاف آتی در موعد بازپرداخت گروی جلوگیری گردد.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Account Info */}
      {activeTab === "profile_info" && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 shadow-xs max-w-xl space-y-5">
          <h2 className="text-base font-bold text-stone-900">مشخصات حساب کاربری</h2>
          
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-stone-50 rounded-xl flex items-center justify-between">
              <span className="text-stone-500">نام و تخلص:</span>
              <span className="font-bold text-stone-900">{user?.name}</span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl flex items-center justify-between">
              <span className="text-stone-500">ایمیل ثبت‌شده:</span>
              <span className="font-mono text-stone-900">{user?.email}</span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl flex items-center justify-between">
              <span className="text-stone-500">شماره تماس:</span>
              <span className="font-mono text-stone-900" dir="ltr">{user?.phone || "ثبت نشده"}</span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl flex items-center justify-between">
              <span className="text-stone-500">نقش در سیستم:</span>
              <span className="font-bold text-stone-900">
                {user?.role === "admin" ? "مدیر کل پلتفرم" : user?.role === "office_owner" ? "صاحب دفتر رهنمای معاملات" : "کاربر متقاضی مسکن"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 4. Upgrade / Register Office CTA */}
      {user?.role !== "office_owner" && user?.role !== "admin" && (
        <section className="bg-stone-900 text-white p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold">آیا شما صاحب دفتر رهنمای معاملات در هرات هستید؟</h3>
            </div>
            <p className="text-xs text-stone-400 max-w-xl">
              با ثبت نام رایگان دفتر خود در پلتفرم املاک هرات، فایل‌های املاک حویلی، آپارتمان و زمین خود را به هزاران متقاضی فعال در هرات معرفی کنید.
            </p>
          </div>

          <Link
            to="/register-office"
            className="px-5 py-2.5 bg-white text-stone-900 hover:bg-stone-100 font-bold rounded-xl text-xs transition shrink-0 self-start sm:self-auto"
          >
            ثبت رایگان دفتر رهنمای معاملات
          </Link>
        </section>
      )}

    </div>
  );
};
