import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PROPERTY_TYPES } from "../../i18n/dari";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  PhoneCall,
  MessageCircle,
  Tag,
  Layers,
  ArrowUpLeft,
  Eye,
  Pause,
  Play,
  ArrowLeft,
  X
} from "lucide-react";
const FeaturedPropertiesCarousel = ({
  properties,
  loading = false
}) => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(true);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState(null);
  useEffect(() => {
    if (!isAutoPlayEnabled || isPaused || properties.length === 0) return;
    const interval = setInterval(() => {
      if (!scrollContainerRef.current) return;
      const container = scrollContainerRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const step = 380;
      const currentScroll = Math.abs(container.scrollLeft);
      if (currentScroll + step >= maxScroll - 20) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const direction = container.scrollLeft <= 0 ? -1 : 1;
        container.scrollBy({ left: direction * step, behavior: "smooth" });
      }
    }, 3200);
    return () => clearInterval(interval);
  }, [isAutoPlayEnabled, isPaused, properties.length]);
  const handleManualScroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const cardWidth = 380;
    const scrollAmount = direction === "next" ? -cardWidth : cardWidth;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };
  if (loading) {
    return <div className="w-full space-y-4">
        <div className="flex gap-4 overflow-hidden py-4">
          {[1, 2, 3, 4].map((n) => <div
      key={n}
      className="w-[300px] sm:w-[350px] md:w-[370px] h-[440px] bg-stone-200/70 rounded-3xl animate-pulse shrink-0"
    />)}
        </div>
      </div>;
  }
  if (!properties || properties.length === 0) {
    return null;
  }
  return <div
    className="w-full relative space-y-4 select-none"
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}
  >
      {
    /* Top Controls Bar */
  }
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2">
          {
    /* Play/Pause Button */
  }
          <button
    type="button"
    onClick={() => setIsAutoPlayEnabled(!isAutoPlayEnabled)}
    className={`px-3 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 border cursor-pointer ${isAutoPlayEnabled ? "bg-amber-100/80 text-amber-900 border-amber-300 hover:bg-amber-200" : "bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200"}`}
    title={isAutoPlayEnabled ? "\u062A\u0648\u0642\u0641 \u062D\u0631\u06A9\u062A \u062E\u0648\u062F\u06A9\u0627\u0631" : "\u067E\u062E\u0634 \u062D\u0631\u06A9\u062A \u062E\u0648\u062F\u06A9\u0627\u0631"}
  >
            {isAutoPlayEnabled ? <>
                <Pause className="w-3 h-3 text-amber-700" />
                <span className="hidden sm:inline">چرخش خودکار (فعال)</span>
                <span className="sm:hidden">فعال</span>
              </> : <>
                <Play className="w-3 h-3 text-stone-600" />
                <span className="hidden sm:inline">چرخش خودکار (متوقف)</span>
                <span className="sm:hidden">متوقف</span>
              </>}
          </button>

          <span className="text-[11px] font-bold text-stone-500 hidden md:inline">
            (با نگه داشتن نشانگر ماوس، اسکرول متوقف و کارت بزرگ‌نمایی می‌شود)
          </span>
        </div>

        {
    /* Carousel Prev / Next Arrow Controls */
  }
        <div className="flex items-center gap-2">
          <button
    type="button"
    onClick={() => handleManualScroll("prev")}
    className="w-9 h-9 rounded-full bg-white hover:bg-amber-400 hover:text-stone-950 text-stone-800 border-2 border-stone-200 hover:border-amber-400 shadow-xs flex items-center justify-center transition active:scale-90 cursor-pointer"
    title="قبلی"
    aria-label="قبلی"
  >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
    type="button"
    onClick={() => handleManualScroll("next")}
    className="w-9 h-9 rounded-full bg-white hover:bg-amber-400 hover:text-stone-950 text-stone-800 border-2 border-stone-200 hover:border-amber-400 shadow-xs flex items-center justify-center transition active:scale-90 cursor-pointer"
    title="بعدی"
    aria-label="بعدی"
  >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <Link
    to="/properties"
    className="px-3.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-full text-xs font-bold transition flex items-center gap-1 border border-stone-200 mr-1"
  >
            <span>همه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {
    /* Main Animated Carousel Track */
  }
      <div
    ref={scrollContainerRef}
    className="flex gap-4 sm:gap-6 overflow-x-auto py-3 px-1 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    style={{
      WebkitOverflowScrolling: "touch"
    }}
  >
        {properties.map((property, idx) => <div
    key={property.id || `prop-${idx}`}
    className="w-[300px] sm:w-[350px] md:w-[370px] shrink-0 snap-start transform transition-all duration-300 ease-out hover:scale-[1.03] hover:z-30 hover:-translate-y-1.5"
  >
            <CarouselCard
    property={property}
    onCardClick={() => navigate(`/properties/${property.id}`)}
    onQuickViewClick={(e) => {
      e.stopPropagation();
      setSelectedPropertyForModal(property);
    }}
  />
          </div>)}
      </div>

      {
    /* Quick View Details Modal */
  }
      {selectedPropertyForModal && <PropertyQuickModal
    property={selectedPropertyForModal}
    onClose={() => setSelectedPropertyForModal(null)}
    onViewFullDetails={() => {
      navigate(`/properties/${selectedPropertyForModal.id}`);
      setSelectedPropertyForModal(null);
    }}
  />}
    </div>;
};
const CarouselCard = ({
  property,
  onCardClick,
  onQuickViewClick
}) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const images = property.images && property.images.length > 0 ? property.images : ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"];
  const getPurposeBadge = (purpose) => {
    switch (purpose) {
      case "sale":
        return {
          label: "\u0641\u0631\u0648\u0634\u06CC",
          badgeClass: "bg-amber-400 text-stone-950 font-black shadow-amber-400/30"
        };
      case "rent":
        return {
          label: "\u06A9\u0631\u0627\u06CC\u06CC",
          badgeClass: "bg-emerald-600 text-white font-black shadow-emerald-600/30"
        };
      case "mortgage":
        return {
          label: "\u06AF\u0631\u0648\u06CC",
          badgeClass: "bg-indigo-600 text-white font-black shadow-indigo-600/30"
        };
      default:
        return {
          label: purpose || "\u0641\u0631\u0648\u0634\u06CC",
          badgeClass: "bg-stone-800 text-white font-black shadow-stone-800/30"
        };
    }
  };
  const purposeBadge = getPurposeBadge(property.purpose);
  const getPropertyTypeLabel = (typeId) => {
    const found = PROPERTY_TYPES.find((t) => t.id === typeId);
    return found ? found.label.split("/")[0].trim() : "\u062C\u0627\u06CC\u062F\u0627\u062F";
  };
  const handleNextImg = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };
  const handlePrevImg = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const priceUSD = property.priceUSD ?? 0;
  const priceAFN = property.priceAFN ?? priceUSD * 70;
  const areaValue = property.areaSqm ?? 0;
  const areaUnitLabel = property.areaUnit === "biswah" ? "\u0628\u0633\u0648\u0647" : property.areaUnit === "jareeb" ? "\u062C\u0631\u06CC\u0628" : "\u0645\u062A\u0631\xB2";
  return <div
    onClick={onCardClick}
    className="bg-white rounded-3xl border-2 border-stone-200/90 shadow-md hover:shadow-2xl hover:border-amber-400 transition-all duration-300 flex flex-col group overflow-hidden cursor-pointer h-full"
  >
      {
    /* Top Image Box */
  }
      <div className="relative aspect-[16/10] sm:aspect-[4/3] bg-stone-900 overflow-hidden">
        <img
    src={images[activeImgIndex]}
    alt={property.title || "\u062A\u0635\u0648\u06CC\u0631 \u0645\u0644\u06A9"}
    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
    loading="lazy"
  />

        {
    /* Gradient Scrim */
  }
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/40 pointer-events-none" />

        {
    /* Top Badges */
  }
        <div className="absolute top-2.5 sm:top-3 inset-x-2.5 sm:inset-x-3 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span
    className={`px-2.5 py-1 rounded-full text-xs shadow-md transition ${purposeBadge.badgeClass}`}
  >
              {purposeBadge.label}
            </span>

            {property.isFeatured && <span className="bg-stone-950/80 backdrop-blur-md text-amber-300 border border-amber-400/40 text-[10px] sm:text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>ویژه</span>
              </span>}
          </div>

          {
    /* Photo Count */
  }
          {images.length > 1 && <div className="bg-black/60 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20 shadow-md">
              <Layers className="w-3 h-3 text-amber-300" />
              <span>
                {activeImgIndex + 1} از {images.length}
              </span>
            </div>}
        </div>

        {
    /* Bottom Property Type on Image */
  }
        <div className="absolute bottom-2.5 right-2.5 z-10 pointer-events-none">
          <span className="bg-black/70 backdrop-blur-md text-stone-100 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-lg border border-white/15 flex items-center gap-1">
            <Tag className="w-2.5 h-2.5 text-amber-400" />
            <span>{getPropertyTypeLabel(property.propertyType)}</span>
          </span>
        </div>

        {
    /* Quick View Button on Image Hover */
  }
        <button
    type="button"
    onClick={onQuickViewClick}
    className="absolute bottom-2.5 left-2.5 z-20 bg-amber-400 hover:bg-amber-300 text-stone-950 text-[11px] font-black px-2.5 py-1 rounded-lg shadow-lg flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 active:scale-95 cursor-pointer"
    title="مشاهده سریع مشخصات"
  >
          <Eye className="w-3.5 h-3.5" />
          <span>نمایش جزئیات</span>
        </button>

        {
    /* Image Slider Controls (Left / Right) */
  }
        {images.length > 1 && <>
            <button
    type="button"
    onClick={handleNextImg}
    className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
    title="تصویر بعدی"
  >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
    type="button"
    onClick={handlePrevImg}
    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
    title="تصویر قبلی"
  >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>}
      </div>

      {
    /* Card Content */
  }
      <div className="p-4 sm:p-4.5 flex-1 flex flex-col justify-between space-y-3">
        {
    /* Price & Title */
  }
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-stone-950 tracking-tight">
                ${priceUSD.toLocaleString()}
              </span>
              <span className="text-xs font-black text-stone-700">دالر</span>
            </div>

            <div className="text-[11px] font-bold text-stone-500" dir="ltr">
              ~ {priceAFN.toLocaleString()} <span className="font-semibold text-stone-600">افغانی</span>
            </div>
          </div>

          <h3 className="font-black text-stone-900 text-sm sm:text-base line-clamp-1 leading-snug group-hover:text-amber-700 transition">
            {property.title}
          </h3>

          <div className="flex items-center gap-1 text-xs text-stone-600">
            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="truncate">{property.district}</span>
          </div>
        </div>

        {
    /* Feature Grid Chips */
  }
        <div className="grid grid-cols-3 gap-1.5 py-2.5 px-2 bg-stone-50 rounded-2xl border border-stone-200/70 text-center">
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-500 font-bold block">مساحت</span>
            <span className="text-xs font-black text-stone-900 block truncate">
              {areaValue} {areaUnitLabel}
            </span>
          </div>

          <div className="space-y-0.5 border-r border-stone-200">
            <span className="text-[10px] text-stone-500 font-bold block">اتاق‌ها</span>
            <span className="text-xs font-black text-stone-900 block truncate">
              {property.rooms ? `${property.rooms} \u062E\u0648\u0627\u0628` : property.propertyType === "land" ? "\u0632\u0645\u06CC\u0646" : "\u2014"}
            </span>
          </div>

          <div className="space-y-0.5 border-r border-stone-200">
            <span className="text-[10px] text-stone-500 font-bold block">منزل</span>
            <span className="text-xs font-black text-stone-900 block truncate">
              {property.floor !== void 0 ? `\u0645\u0646\u0632\u0644 ${property.floor}` : "\u0647\u0645\u06A9\u0641"}
            </span>
          </div>
        </div>

        {
    /* Footer: Office info & Direct Click Action */
  }
        <div className="pt-2 border-t border-stone-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 flex items-center justify-center font-black text-[10px] shrink-0">
              {property.officeName ? property.officeName.charAt(0) : "\u0631"}
            </div>
            <span className="text-[11px] font-bold text-stone-700 truncate">
              {property.officeName || "\u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0647\u0631\u0627\u062A"}
            </span>
          </div>

          <button
    type="button"
    onClick={onCardClick}
    className="px-3 py-1.5 bg-amber-400 group-hover:bg-amber-300 text-stone-950 font-black text-xs rounded-xl flex items-center gap-1 shadow-xs transition active:scale-95 shrink-0 cursor-pointer"
  >
            <span>مشاهده</span>
            <ArrowUpLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>;
};
const PropertyQuickModal = ({
  property,
  onClose,
  onViewFullDetails
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState(
    property.images && property.images.length > 0 ? property.images[0] : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
  );
  const priceUSD = property.priceUSD ?? 0;
  const priceAFN = property.priceAFN ?? priceUSD * 70;
  const areaValue = property.areaSqm ?? 0;
  const areaUnitLabel = property.areaUnit === "biswah" ? "\u0628\u0633\u0648\u0647" : property.areaUnit === "jareeb" ? "\u062C\u0631\u06CC\u0628" : "\u0645\u062A\u0631\xB2";
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200"
    onClick={onClose}
    dir="rtl"
  >
      <div
    className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-stone-200"
    onClick={(e) => e.stopPropagation()}
  >
        {
    /* Modal Header */
  }
        <div className="flex items-center justify-between p-4 border-b border-stone-200 bg-stone-50">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-stone-950 shrink-0">
              {property.purpose === "sale" ? "\u0641\u0631\u0648\u0634\u06CC" : property.purpose === "rent" ? "\u06A9\u0631\u0627\u06CC\u06CC" : "\u06AF\u0631\u0648\u06CC"}
            </span>
            <h3 className="font-black text-stone-950 text-base sm:text-lg truncate">
              {property.title}
            </h3>
          </div>

          <button
    type="button"
    onClick={onClose}
    className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition cursor-pointer shrink-0"
  >
            <X className="w-4 h-4" />
          </button>
        </div>

        {
    /* Modal Body */
  }
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
          {
    /* Main Photo Showcase */
  }
          <div className="relative aspect-[16/9] bg-stone-950 rounded-2xl overflow-hidden">
            <img
    src={selectedPhoto}
    alt={property.title || "عکس ملک"}
    loading="lazy"
    decoding="async"
    className="w-full h-full object-cover"
  />
          </div>

          {
    /* Photo Thumbnails */
  }
          {property.images && property.images.length > 1 && <div className="flex gap-2 overflow-x-auto pb-1">
              {property.images.map((img, i) => <button
    key={i}
    type="button"
    onClick={() => setSelectedPhoto(img)}
    className={`w-16 h-12 rounded-xl overflow-hidden shrink-0 border-2 transition cursor-pointer ${selectedPhoto === img ? "border-amber-500 scale-105" : "border-stone-200 opacity-70"}`}
  >
                  <img src={img} alt="Thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </button>)}
            </div>}

          {
    /* Price & Address Summary */
  }
          <div className="flex flex-wrap items-center justify-between gap-3 bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
            <div>
              <span className="text-xs text-amber-900 font-bold block">قیمت کل:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-stone-950">
                  ${priceUSD.toLocaleString()} دالر
                </span>
                <span className="text-xs font-bold text-stone-600">
                  (~ {priceAFN.toLocaleString()} افغانی)
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-stone-500 font-bold block">موقعیت:</span>
              <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-stone-800">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{property.district}، {property.fullAddress || ""}</span>
              </div>
            </div>
          </div>

          {
    /* Key Specifications */
  }
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500 font-bold block">مساحت</span>
              <span className="font-black text-stone-900 text-sm mt-0.5 block">
                {areaValue} {areaUnitLabel}
              </span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500 font-bold block">تعداد اتاق‌ها</span>
              <span className="font-black text-stone-900 text-sm mt-0.5 block">
                {property.rooms ? `${property.rooms} \u0627\u062A\u0627\u0642` : "\u2014"}
              </span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500 font-bold block">منزل</span>
              <span className="font-black text-stone-900 text-sm mt-0.5 block">
                {property.floor !== void 0 ? `\u0645\u0646\u0632\u0644 ${property.floor}` : "\u0647\u0645\u06A9\u0641"}
              </span>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500 font-bold block">تعداد کل منازل</span>
              <span className="font-black text-stone-900 text-sm mt-0.5 block">
                {property.totalFloors ? `${property.totalFloors} \u0645\u0646\u0632\u0644` : "\u2014"}
              </span>
            </div>
          </div>

          {
    /* Description */
  }
          {property.description && <div className="space-y-1">
              <h4 className="text-xs font-bold text-stone-900">توضیحات ملک:</h4>
              <p className="text-xs text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-xl border border-stone-200">
                {property.description}
              </p>
            </div>}

          {
    /* Office / Agent Information */
  }
          <div className="bg-stone-900 text-white p-4 rounded-2xl flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-amber-400 font-black block">دفتر ثبت‌کننده ملک</span>
              <h4 className="font-black text-sm">{property.officeName || "\u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0647\u0631\u0627\u062A"}</h4>
            </div>

            <div className="flex items-center gap-2">
              {property.officePhone && <a
    href={`tel:${property.officePhone}`}
    className="px-3 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-md"
  >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>تماس مستقیم</span>
                </a>}
              {property.officeWhatsapp && <a
    href={`https://wa.me/${property.officeWhatsapp.replace(/[^0-9]/g, "")}`}
    target="_blank"
    rel="noopener noreferrer"
    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl flex items-center gap-1.5 shadow-md"
  >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>واتساپ</span>
                </a>}
            </div>
          </div>
        </div>

        {
    /* Modal Footer */
  }
        <div className="p-4 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
          <button
    type="button"
    onClick={onClose}
    className="px-4 py-2 bg-white hover:bg-stone-100 text-stone-700 font-bold text-xs rounded-xl border border-stone-300 cursor-pointer"
  >
            بستن پنجره
          </button>

          <button
    type="button"
    onClick={onViewFullDetails}
    className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
  >
            <span>مشاهده صفحه کامل ملک</span>
            <ArrowUpLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>;
};
export {
  FeaturedPropertiesCarousel
};
