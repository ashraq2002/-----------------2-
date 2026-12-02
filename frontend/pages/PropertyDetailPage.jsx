import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { apiService } from "../services/api";
import { PropertyCard } from "../components/properties/PropertyCard";
import { PROPERTY_STATUSES } from "../i18n/dari";
import { useToast } from "../context/ToastContext";
import {
  MapPin,
  Maximize2,
  Bed,
  PhoneCall,
  MessageCircle,
  Building2,
  CheckCircle2,
  Eye,
  Calendar,
  Send,
  ArrowRight,
  Share2,
  Sparkles,
  ShieldCheck
} from "lucide-react";
const PropertyDetailPage = () => {
  const { id } = useParams();
  const { showToast } = useToast();
  const [propertyData, setPropertyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await apiService.getPropertyById(id);
        setPropertyData(res);
        if (res.property.images && res.property.images.length > 0) {
          setActiveImage(res.property.images[0]);
        }
      } catch (err) {
        console.error("Error fetching property detail", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
    window.scrollTo(0, 0);
  }, [id]);
  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!senderName || !senderPhone || !message) {
      showToast("\u0644\u0637\u0641\u0627\u064B \u062A\u0645\u0627\u0645\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0641\u0631\u0645 \u067E\u06CC\u0627\u0645 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.", "error");
      return;
    }
    setSubmittingInquiry(true);
    try {
      await apiService.sendInquiry({
        propertyId: propertyData?.property.id,
        propertyTitle: propertyData?.property.title,
        officeId: propertyData?.property.officeId,
        senderName,
        senderPhone,
        message
      });
      showToast("\u067E\u06CC\u0627\u0645 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F. \u062F\u0641\u062A\u0631 \u0627\u0645\u0644\u0627\u06A9 \u0628\u0647\u200C\u0632\u0648\u062F\u06CC \u0628\u0627 \u0634\u0645\u0627 \u062A\u0645\u0627\u0633 \u062E\u0648\u0627\u0647\u062F \u06AF\u0631\u0641\u062A.", "success");
      setMessage("");
      setSenderName("");
      setSenderPhone("");
    } catch (error) {
      showToast(error.message || "\u062E\u0637\u0627 \u062F\u0631 \u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645.", "error");
    } finally {
      setSubmittingInquiry(false);
    }
  };
  const copyPropertyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("\u0644\u06CC\u0646\u06A9 \u0627\u06CC\u0646 \u062C\u0627\u06CC\u062F\u0627\u062F \u06A9\u067E\u06CC \u0634\u062F!", "info");
  };
  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 font-bold text-sm">در حال دریافت مشخصات جایداد از هرات...</p>
      </div>;
  }
  if (!propertyData) {
    return <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">جایداد مورد نظر یافت نشد.</h2>
        <Link to="/properties" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold inline-block">
          بازگشت به لیست املاک
        </Link>
      </div>;
  }
  const { property, similar } = propertyData;
  const statusConfig = PROPERTY_STATUSES[property.status] || PROPERTY_STATUSES.available;
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-10 space-y-5 sm:space-y-10">
      
      {
    /* Back link & Actions Header */
  }
      <div className="flex items-center justify-between">
        <Link
    to="/properties"
    className="flex items-center gap-2 text-slate-600 hover:text-emerald-700 font-bold text-xs transition bg-white px-3.5 py-2 rounded-xl border border-slate-200"
  >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به همه املاک هرات</span>
        </Link>

        <button
    onClick={copyPropertyLink}
    className="flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 transition"
  >
          <Share2 className="w-4 h-4 text-emerald-600" />
          <span>اشتراک‌گذاری لینک</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {
    /* Left Column (2 Cols): Gallery, Specs & Description */
  }
        <div className="lg:col-span-2 space-y-8">
          
          {
    /* Title & Badges */
  }
          <div className="space-y-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-xl">
                {property.purpose === "sale" ? "\u0641\u0631\u0648\u0634\u06CC" : property.purpose === "rent" ? "\u06A9\u0631\u0627\u06CC\u06CC" : "\u06AF\u0631\u0648\u06CC (\u0631\u0647\u0646)"}
              </span>
              <span className={`px-3 py-1 rounded-xl text-xs font-semibold border ${statusConfig.color}`}>
                {statusConfig.label}
              </span>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1 mr-auto">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{new Date(property.createdAt).toLocaleDateString("fa-AF")}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              {property.title}
            </h1>

            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{property.district} — {property.fullAddress}</span>
            </div>
          </div>

          {
    /* Photo Gallery */
  }
          <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="relative aspect-[16/10] bg-slate-900 rounded-2xl overflow-hidden shadow-inner">
              <img
    src={activeImage || property.images[0]}
    alt={property.title}
    loading="lazy"
    decoding="async"
    className="w-full h-full object-cover"
  />
            </div>

            {
    /* Thumbnails */
  }
            {property.images && property.images.length > 1 && <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {property.images.map((imgUrl, index) => <button
    key={index}
    onClick={() => setActiveImage(imgUrl)}
    className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition ${activeImage === imgUrl ? "border-emerald-600 ring-2 ring-emerald-500/30" : "border-transparent opacity-70 hover:opacity-100"}`}
  >
                    <img src={imgUrl} alt="پیش‌نمایش" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </button>)}
              </div>}
          </div>

          {
    /* Key Specifications Grid */
  }
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3">
              مشخصات کلیدی ملک
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Maximize2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500">مساحت</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {property.areaSqm} {property.areaUnit === "biswah" ? "\u0628\u0633\u0648\u0647" : property.areaUnit === "jareeb" ? "\u062C\u0631\u06CC\u0628" : "\u0645\u062A\u0631 \u0645\u0631\u0628\u0639"}
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Bed className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500">تعداد اتاق‌ها</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {property.rooms > 0 ? `${property.rooms} \u0627\u062A\u0627\u0642` : "\u0628\u062F\u0648\u0646 \u0627\u062A\u0627\u0642"}
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Building2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500">طبقه / طبقات</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {property.floor ? `\u0637\u0628\u0642\u0647 ${property.floor}` : "\u0632\u0645\u06CC\u0646 / \u0647\u0645\u06A9\u0641"}
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Eye className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500">بازدیدها</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {property.viewsCount || 1} مرتبه
                </div>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-600 font-medium">
              <span className="font-bold text-slate-800">وضعیت ساخت/شرایط: </span>
              <span>{property.condition}</span>
            </div>
          </div>

          {
    /* Description */
  }
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3">
              توضیحات و مشخصات تکمیلی
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

        </div>

        {
    /* Right Column (1 Col): Price Tag, Office Box & Direct Inquiry Form */
  }
        <div className="space-y-6">
          
          {
    /* Price Box */
  }
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 p-6 rounded-3xl text-white shadow-xl space-y-4">
            <div className="text-xs text-emerald-300 font-bold flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>قیمت پیشنهادی معامله</span>
            </div>

            <div>
              <div className="text-3xl font-black tracking-tight" dir="ltr">
                ${(property.priceUSD || 0).toLocaleString()}{" "}
                <span className="text-sm font-normal text-emerald-200">دالر آمریکایی</span>
              </div>
              <div className="text-xs text-emerald-300 font-medium mt-1" dir="ltr">
                معادل تقریبی: {property.priceAFN ? property.priceAFN.toLocaleString() : ((property.priceUSD || 0) * 70).toLocaleString()} افغانی
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-800/80 flex items-center gap-2 text-xs text-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>امکان مذاکره و ثبت معامله امن با قباله شرعی</span>
            </div>
          </div>

          {
    /* Office Contact Box */
  }
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <img
    src={property.officeLogo || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80"}
    alt={property.officeName}
    loading="lazy"
    decoding="async"
    className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
  />
              <div>
                <Link to={`/offices/${property.officeId}`}>
                  <h3 className="font-extrabold text-slate-900 text-base hover:text-emerald-700 transition">
                    {property.officeName}
                  </h3>
                </Link>
                {property.officeIsApproved && <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">
                    <CheckCircle2 className="w-3 h-3" />
                    دفتر رسمی تایید شده هرات
                  </span>}
              </div>
            </div>

            {
    /* Contact Actions */
  }
            <div className="space-y-3">
              <a
    href={`https://wa.me/${property.officeWhatsapp || property.officePhone}?text=${encodeURIComponent(
      `\u0633\u0644\u0627\u0645 \u0648\u0642\u062A \u0628\u062E\u06CC\u0631\u060C \u062F\u0631 \u0645\u0648\u0631\u062F \u062C\u0627\u06CC\u062F\u0627\u062F "${property.title}" \u0633\u0648\u0627\u0644\u06CC \u062F\u0627\u0634\u062A\u0645.`
    )}`}
    target="_blank"
    rel="noreferrer"
    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
  >
                <MessageCircle className="w-5 h-5" />
                <span>ارتباط مستقیم در واتساپ</span>
              </a>

              <a
    href={`tel:${property.officePhone}`}
    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-xs"
  >
                <PhoneCall className="w-5 h-5" />
                <span dir="ltr">{property.officePhone}</span>
              </a>
            </div>
          </div>

          {
    /* Inquiry Form */
  }
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-base">
              درخواست بازدید یا اطلاعات بیشتر
            </h3>
            <p className="text-slate-500 text-xs">
              پیام خود را ارسال کنید تا مدیر دفتر رهنمای معاملات مستقیم با شما به تماس شود.
            </p>

            <form onSubmit={handleInquirySubmit} className="space-y-3">
              <input
    type="text"
    placeholder="نام و تخلص شما *"
    value={senderName}
    onChange={(e) => setSenderName(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />

              <input
    type="tel"
    placeholder="شماره تماس (واتساپ / موبایل) *"
    value={senderPhone}
    onChange={(e) => setSenderPhone(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />

              <textarea
    placeholder="متن پیام یا سوال شما در مورد این ملک..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    required
    rows={3}
    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />

              <button
    type="submit"
    disabled={submittingInquiry}
    className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2"
  >
                <Send className="w-4 h-4" />
                <span>{submittingInquiry ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644..." : "\u0627\u0631\u0633\u0627\u0644 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0628\u0647 \u062F\u0641\u062A\u0631"}</span>
              </button>
            </form>
          </div>

        </div>

      </div>

      {
    /* Similar Properties */
  }
      {similar && similar.length > 0 && <div className="pt-10 border-t border-slate-200 space-y-6">
          <h2 className="text-2xl font-black text-slate-900">جایدادهای مشابه در هرات</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {similar.map((simProp) => <PropertyCard key={simProp.id} property={simProp} />)}
          </div>
        </div>}

    </div>;
};
export {
  PropertyDetailPage
};
