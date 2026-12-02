import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PROPERTY_STATUSES, PROPERTY_TYPES } from "../../i18n/dari";
import {
  MapPin,
  Maximize2,
  Bed,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Layers,
  ChevronLeft,
  ChevronRight,
  ArrowUpLeft,
  Tag
} from "lucide-react";
const PropertyCard = ({ property }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const navigate = useNavigate();
  const images = property.images && property.images.length > 0 ? property.images : ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"];
  const statusConfig = PROPERTY_STATUSES[property.status] || PROPERTY_STATUSES.available;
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
          label: purpose,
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
    e.preventDefault();
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };
  const handlePrevImg = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const handleCardClick = (e) => {
    if (e.target.closest("a, button")) return;
    navigate(`/properties/${property.id}`);
  };
  return <div
    onClick={handleCardClick}
    className="bg-white rounded-2xl sm:rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-amber-400/70 hover:-translate-y-1 transition-all duration-300 flex flex-col group overflow-hidden cursor-pointer select-none"
  >
      {
    /* Top Image Showcase */
  }
      <div className="relative aspect-[16/10] sm:aspect-[4/3] bg-stone-900 overflow-hidden">
        <img
    src={images[activeImgIndex]}
    alt={property.title}
    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
    loading="lazy"
  />

        {
    /* Gradient Scrim */
  }
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />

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
          <span className="bg-black/60 backdrop-blur-md text-stone-200 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-lg border border-white/10 flex items-center gap-1">
            <Tag className="w-2.5 h-2.5 text-amber-400" />
            <span>{getPropertyTypeLabel(property.propertyType)}</span>
          </span>
        </div>

        {
    /* Image Carousel Navigation Arrows (Hover) */
  }
        {images.length > 1 && <>
            <button
    onClick={handleNextImg}
    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
    title="تصویر بعدی"
  >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
    onClick={handlePrevImg}
    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 shadow-md hover:scale-110 active:scale-95 cursor-pointer"
    title="تصویر قبلی"
  >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>}
      </div>

      {
    /* Card Content Details */
  }
      <div className="p-3.5 sm:p-4.5 flex-1 flex flex-col justify-between space-y-3">
        
        {
    /* Top: Price & Status */
  }
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-black text-stone-900 group-hover:text-amber-700 transition-colors" dir="ltr">
                ${(property.priceUSD || 0).toLocaleString()}
              </span>
              <span className="text-[11px] font-bold text-stone-500">دالر</span>
            </div>

            <div className="text-[11px] font-bold text-stone-500" dir="ltr">
              ~ {property.priceAFN ? property.priceAFN.toLocaleString() : ((property.priceUSD || 0) * 70).toLocaleString()} افغانی
            </div>
          </div>

          {
    /* Title */
  }
          <h3 className="font-extrabold text-stone-900 text-sm sm:text-[15px] leading-snug line-clamp-1 group-hover:text-amber-800 transition-colors">
            {property.title}
          </h3>

          {
    /* Location */
  }
          <div className="flex items-center gap-1.5 text-xs text-stone-600 font-semibold truncate pt-0.5">
            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="truncate">{property.district}</span>
          </div>
        </div>

        {
    /* Specifications Chips Grid */
  }
        <div className="grid grid-cols-3 gap-1.5 py-2 px-2.5 bg-stone-50 rounded-xl sm:rounded-2xl border border-stone-200/70 text-[11px] font-bold text-stone-700">
          
          {
    /* Area */
  }
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-stone-400 flex items-center gap-0.5">
              <Maximize2 className="w-2.5 h-2.5 text-amber-600" />
              <span>مساحت</span>
            </span>
            <span className="font-extrabold text-stone-900 mt-0.5 truncate max-w-full">
              {property.areaSqm}{" "}
              {property.areaUnit === "biswah" ? "\u0628\u0633\u0648\u0647" : property.areaUnit === "jareeb" ? "\u062C\u0631\u06CC\u0628" : "\u0645\u062A\u0631\xB2"}
            </span>
          </div>

          {
    /* Rooms or Condition */
  }
          <div className="flex flex-col items-center justify-center text-center border-x border-stone-200/80">
            <span className="text-[10px] text-stone-400 flex items-center gap-0.5">
              <Bed className="w-2.5 h-2.5 text-amber-600" />
              <span>اتاق‌ها</span>
            </span>
            <span className="font-extrabold text-stone-900 mt-0.5">
              {property.rooms > 0 ? `${property.rooms} \u062E\u0648\u0627\u0628` : "\u0632\u0645\u06CC\u0646/\u062F\u06A9\u0627\u0646"}
            </span>
          </div>

          {
    /* Floors or Condition */
  }
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-stone-400 flex items-center gap-0.5">
              <Layers className="w-2.5 h-2.5 text-amber-600" />
              <span>وضعیت</span>
            </span>
            <span className="font-extrabold text-stone-900 mt-0.5 truncate max-w-full">
              {property.floor ? `\u0645\u0646\u0632\u0644 ${property.floor}` : property.condition.split(" ")[0]}
            </span>
          </div>

        </div>

        {
    /* Office Info & Direct Actions Bar */
  }
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          
          {
    /* Real Estate Agency Info */
  }
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-black text-[10px] shrink-0">
              {property.officeName ? property.officeName.charAt(0) : "\u062F"}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-bold text-stone-800 truncate">
                  {property.officeName || "\u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0647\u0631\u0627\u062A"}
                </span>
                {property.officeIsApproved && <CheckCircle2 className="w-3 h-3 text-amber-600 shrink-0" title="دفتر رسمی تایید شده" />}
              </div>
            </div>
          </div>

          {
    /* Quick Contact Buttons */
  }
          <div className="flex items-center gap-1 shrink-0">
            <a
    href={`https://wa.me/${property.officeWhatsapp || property.contactPhone}?text=${encodeURIComponent(
      `\u0633\u0644\u0627\u0645 \u0648\u0642\u062A \u0628\u062E\u06CC\u0631\u060C \u062F\u0631 \u0645\u0648\u0631\u062F \u062C\u0627\u06CC\u062F\u0627\u062F "${property.title}" \u062F\u0631 \u0647\u0631\u0627\u062A \u0633\u0648\u0627\u0644 \u062F\u0627\u0634\u062A\u0645.`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    title="پیام در واتساپ"
    className="w-7 h-7 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white rounded-lg transition-colors flex items-center justify-center border border-emerald-200/80 active:scale-95"
  >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>

            <a
    href={`tel:${property.contactPhone}`}
    onClick={(e) => e.stopPropagation()}
    title="تماس تلفنی"
    className="w-7 h-7 bg-stone-100 hover:bg-stone-800 text-stone-700 hover:text-white rounded-lg transition-colors flex items-center justify-center border border-stone-200 active:scale-95"
  >
              <PhoneCall className="w-3.5 h-3.5" />
            </a>

            <Link
    to={`/properties/${property.id}`}
    onClick={(e) => e.stopPropagation()}
    className="py-1 px-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-lg text-[11px] font-black transition flex items-center gap-1 shadow-xs active:scale-95"
  >
              <span>مشاهده</span>
              <ArrowUpLeft className="w-3 h-3" />
            </Link>
          </div>

        </div>

      </div>
    </div>;
};
export {
  PropertyCard
};
