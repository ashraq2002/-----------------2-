import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/api";
import { OfficeCard } from "../components/offices/OfficeCard";
import { HeroSlider } from "../components/home/HeroSlider";
import { FeaturedPropertiesCarousel } from "../components/home/FeaturedPropertiesCarousel";
import {
  Building2,
  ShieldCheck,
  Building,
  Home as HomeIcon,
  TreePine,
  Store,
  Layers,
  ArrowLeft,
  PhoneCall,
  Users
} from "lucide-react";
const Home = () => {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [verifiedOffices, setVerifiedOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDistrict, setSelectedDistrict] = useState("\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedPurpose, setSelectedPurpose] = useState("all");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, officesRes] = await Promise.all([
          apiService.getProperties({ sortBy: "newest" }),
          apiService.getOffices({ status: "approved" })
        ]);
        setFeaturedProperties(propsRes.properties.slice(0, 12));
        setVerifiedOffices(officesRes.slice(0, 3));
      } catch (err) {
        console.error("Home data load error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const handleMobileSearch = (e) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (selectedDistrict !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") params.append("district", selectedDistrict);
    if (selectedType !== "all") params.append("propertyType", selectedType);
    if (selectedPurpose !== "all") params.append("purpose", selectedPurpose);
    navigate(`/properties?${params.toString()}`);
  };
  const categories = [
    { id: "house", label: "\u062D\u0648\u06CC\u0644\u06CC \u0648 \u062E\u0627\u0646\u0647", icon: HomeIcon, count: "\u06F8\u06F4 \u0641\u0627\u06CC\u0644" },
    { id: "apartment", label: "\u0622\u067E\u0627\u0631\u062A\u0645\u0627\u0646 \u0645\u0633\u06A9\u0648\u0646\u06CC", icon: Building, count: "\u06F9\u06F6 \u0641\u0627\u06CC\u0644" },
    { id: "land", label: "\u0632\u0645\u06CC\u0646 \u0648 \u0646\u0645\u0631\u0647", icon: Layers, count: "\u06F4\u06F2 \u0641\u0627\u06CC\u0644" },
    { id: "shop", label: "\u062F\u06A9\u0627\u0646 \u0648 \u0645\u0627\u0631\u06A9\u06CC\u062A", icon: Store, count: "\u06F2\u06F8 \u0641\u0627\u06CC\u0644" },
    { id: "garden", label: "\u0628\u0627\u063A \u0648 \u0648\u06CC\u0644\u0627", icon: TreePine, count: "\u06F1\u06F9 \u0641\u0627\u06CC\u0644" },
    { id: "commercial", label: "\u0627\u0645\u0644\u0627\u06A9 \u062A\u062C\u0627\u0631\u062A\u06CC", icon: Building2, count: "\u06F1\u06F5 \u0641\u0627\u06CC\u0644" }
  ];
  const popularDistricts = [
    "\u0634\u0647\u0631 \u0646\u0648",
    "\u0646\u0627\u062D\u06CC\u0647 \u06F2 (\u0686\u0648\u06A9 \u06AF\u0644\u200C\u0647\u0627 / \u062C\u0627\u062F\u0647 \u0648\u0644\u0627\u06CC\u062A)",
    "\u0646\u0627\u062D\u06CC\u0647 \u06F4 (\u0628\u06A9\u0631\u0622\u0628\u0627\u062F / \u062F\u0631\u0648\u0627\u0632\u0647 \u062E\u0648\u0634)",
    "\u0646\u0627\u062D\u06CC\u0647 \u06F5 (\u0634\u06CC\u062F\u0627\u06CC\u06CC)",
    "\u0648\u0644\u0633\u0648\u0627\u0644\u06CC \u0627\u0646\u062C\u06CC\u0644",
    "\u0648\u0644\u0633\u0648\u0627\u0644\u06CC \u06AF\u0630\u0631\u0647"
  ];
  return <div className="pb-20 bg-stone-50 text-stone-900">
      
      {
    /* Full-Width Luxury Hero Slider */
  }
      <HeroSlider />

      {
    /* Section Content Wrapper */
  }
      <div className="space-y-16 sm:space-y-24 lg:space-y-36 mt-6 sm:mt-12">
        {
    /* Property Categories (Clean Architectural Grid) */
  }
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-5 sm:space-y-6 pt-4 sm:pt-8 lg:pt-12">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 sm:pb-4">
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-700 mb-0.5 sm:mb-1">
              [ دسته‌بندی‌ها ]
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-stone-900 tracking-tight">دسته‌بندی جایدادها در هرات</h2>
          </div>
          <Link
    to="/properties"
    className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 hover:text-amber-800 transition"
  >
            <span>مشاهده همه جایدادها</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {categories.map((cat) => {
    const IconComponent = cat.icon;
    return <Link
      key={cat.id}
      to={`/properties?propertyType=${cat.id}`}
      className="bg-white p-5 rounded-3xl border border-stone-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-36 group"
    >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-stone-950 transition duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200/60">
                    {cat.count}
                  </span>
                </div>

                <div>
                  <span className="font-extrabold text-stone-900 text-sm group-hover:text-amber-700 transition block">
                    {cat.label}
                  </span>
                </div>
              </Link>;
  })}
        </div>

        {
    /* Popular Districts Quick Pills embedded inside the category group with clean padding */
  }
        <div className="pt-2 sm:pt-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="text-right">
              <h3 className="font-black text-stone-900 text-sm sm:text-base">مناطق پرطرفدار هرات برای سرمایه‌گذاری:</h3>
              <p className="text-xs text-stone-500 font-medium">املاک مسکونی و تجارتی را بر اساس ناحیه بیابید</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularDistricts.map((d) => <button
    key={d}
    onClick={() => {
      setSelectedDistrict(d);
      navigate(`/properties?district=${encodeURIComponent(d)}`);
    }}
    className="px-4 py-2 bg-stone-100 hover:bg-amber-400 hover:text-stone-950 rounded-full text-xs font-bold text-stone-700 transition duration-200 border border-stone-200/80 cursor-pointer"
  >
                  {d}
                </button>)}
            </div>
          </div>
        </div>
      </section>

      {
    /* Featured Properties Section (Animated Carousel) */
  }
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-5 sm:space-y-6 pt-6 sm:pt-10 lg:pt-16">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 sm:pb-4">
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-700 mb-0.5 sm:mb-1">
              [ پیشنهادات ویژه ]
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-stone-900 tracking-tight">جدیدترین املاک ثبت‌شده</h2>
          </div>
          <Link
    to="/properties"
    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-full text-xs font-bold transition flex items-center gap-1.5 border border-stone-200"
  >
            <span>لیست کامل املاک</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <FeaturedPropertiesCarousel
    properties={featuredProperties}
    loading={loading}
  />
      </section>

      {
    /* Editorial Agencies Banner */
  }
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl sm:rounded-[36px] p-6 sm:p-12 text-[#f5f3ef] shadow-2xl relative overflow-hidden border border-stone-800">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-amber-400 text-[11px] sm:text-xs font-mono tracking-widest">
                <span>[ \ ]</span>
                <span>ویژه صاحبان دفاتر رهنمای معاملات هرات</span>
              </div>
              
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white leading-tight font-serif">
                دفتر رهنمای معاملات خود را به صورت رایگان ثبت کنید
              </h2>

              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-medium">
                با ثبت رسمی دفتر خود، فایل‌های املاک مسکونی و تجارتی خویش را به هزاران خریدار و متقاضی در ولایت هرات و افغان‌های مقیم خارج از کشور به نمایش بگذارید و مستقیم مشتری جذب کنید.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2.5 shrink-0">
              <Link
    to="/register-office"
    className="py-3 sm:py-4 px-6 sm:px-8 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-full font-black text-xs sm:text-sm text-center shadow-lg transition"
  >
                ثبت دفتر معاملات
              </Link>
              <Link
    to="/offices"
    className="py-3 sm:py-4 px-6 sm:px-8 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-xs sm:text-sm text-center transition border border-white/10"
  >
                مشاهده لیست دفاتر معتبر هرات
              </Link>
            </div>
          </div>

        </div>
      </section>

      {
    /* Verified Agencies List */
  }
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-6">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3 sm:pb-4">
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-700 mb-0.5 sm:mb-1">
              [ دفاتر رسمی ]
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-stone-900 tracking-tight">دفاتر رهنمای معاملات تاییدشده</h2>
          </div>
          <Link
    to="/offices"
    className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 hover:text-amber-800 transition"
  >
            <span>همه دفاتر هرات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {verifiedOffices.map((office) => <OfficeCard key={office.id} office={office} />)}
        </div>
      </section>

      {
    /* Trust & Features Banner */
  }
      <section className="bg-white border-y border-stone-200 py-12">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center shrink-0 shadow-xs border border-amber-200">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-stone-900 text-base">دفاتر رسمی و تاییدشده</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-medium">
                تمامی دفاتر رهنمای معاملات قبل از انتشار توسط مدیریت سیستم صحت‌سنجی و تایید می‌گردند.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center shrink-0 shadow-xs border border-amber-200">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-stone-900 text-base">ارتباط مستقیم بدون واسطه</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-medium">
                مستقیماً از طریق تماس تلفنی، پیام واتساپ یا تلگرام با مدیر دفتر رهنمای معاملات در تماس باشید.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center shrink-0 shadow-xs border border-amber-200">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-stone-900 text-base">پوشش کامل تمام نواحی هرات</h3>
              <p className="text-stone-600 text-xs leading-relaxed font-medium">
                از شهر نو و جاده ولایت تا بکرآباد، شیدایی، انجیل و گذره؛ املاک متنوع در دسترس شماست.
              </p>
            </div>
          </div>

        </div>
      </section>

      </div>
    </div>;
};
export {
  Home
};
