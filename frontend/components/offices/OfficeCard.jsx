import { Link } from "react-router-dom";
import {
  Building2,
  MapPin,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Send,
  Instagram,
  UserCheck
} from "lucide-react";
const OfficeCard = ({ office }) => {
  return <div className="bg-white rounded-2xl sm:rounded-[32px] border border-stone-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 p-4 sm:p-6 flex flex-col justify-between group overflow-hidden w-full">
      
      <div className="space-y-3 sm:space-y-4 min-w-0">
        {
    /* Header: Logo, Name & Verified Badge */
  }
        <div className="flex items-start justify-between gap-2 sm:gap-4 min-w-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
    src={office.logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80"}
    alt={office.officeName}
    loading="lazy"
    decoding="async"
    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-stone-200 shadow-2xs shrink-0 group-hover:scale-105 transition"
  />
            <div className="min-w-0">
              <Link to={`/offices/${office.id}`}>
                <h3 className="font-extrabold text-[#221c17] text-sm sm:text-base group-hover:text-amber-900 transition truncate">
                  {office.officeName}
                </h3>
              </Link>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-stone-500 font-medium mt-0.5 truncate">
                <UserCheck className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <span className="truncate">مدیر: {office.ownerName}</span>
              </div>
            </div>
          </div>

          {office.isApproved ? <span className="flex items-center gap-1 px-2.5 sm:px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200/80 rounded-full text-[11px] sm:text-xs font-bold shrink-0 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-800 shrink-0" />
              <span>تایید شده</span>
            </span> : <span className="px-2.5 sm:px-3 py-1 bg-stone-100 text-stone-600 border border-stone-200 rounded-full text-[11px] sm:text-xs font-bold shrink-0 whitespace-nowrap">
              در انتظار تایید
            </span>}
        </div>

        {
    /* Address & Description */
  }
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-stone-800 font-bold bg-stone-100/80 p-2 sm:p-2.5 rounded-2xl border border-stone-200/50 min-w-0 overflow-hidden">
            <MapPin className="w-3.5 h-3.5 text-amber-800 shrink-0" />
            <span className="truncate min-w-0">{office.district} — {office.fullAddress}</span>
          </div>

          <p className="text-stone-600 text-xs leading-relaxed line-clamp-2 font-medium">
            {office.description}
          </p>
        </div>

        {
    /* Listings Badge */
  }
        <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-100 min-w-0">
          <div className="flex items-center gap-1.5 font-bold text-[#221c17] truncate min-w-0">
            <Building2 className="w-4 h-4 text-amber-800 shrink-0" />
            <span className="truncate">{office.totalListingsCount || 0} جایداد فعال</span>
          </div>

          {
    /* Social Links */
  }
          <div className="flex items-center gap-2 shrink-0">
            {office.telegram && <a
    href={`https://t.me/${office.telegram.replace("@", "")}`}
    target="_blank"
    rel="noreferrer"
    className="text-sky-600 hover:text-sky-700 transition"
    title="تلگرام"
  >
                <Send className="w-4 h-4" />
              </a>}
            {office.instagram && <a
    href={`https://instagram.com/${office.instagram}`}
    target="_blank"
    rel="noreferrer"
    className="text-pink-600 hover:text-pink-700 transition"
    title="اینستاگرام"
  >
                <Instagram className="w-4 h-4" />
              </a>}
          </div>
        </div>
      </div>

      {
    /* Action Buttons */
  }
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-stone-100 min-w-0">
        <a
    href={`https://wa.me/${office.whatsapp || office.phone}`}
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-center gap-1 py-2 sm:py-2.5 px-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white rounded-full text-[11px] sm:text-xs font-extrabold transition min-w-0 overflow-hidden whitespace-nowrap text-center"
  >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">واتساپ</span>
        </a>

        <a
    href={`tel:${office.phone}`}
    className="flex items-center justify-center gap-1 py-2 sm:py-2.5 px-1 bg-stone-100 text-stone-700 hover:bg-[#221c17] hover:text-white rounded-full text-[11px] sm:text-xs font-extrabold transition min-w-0 overflow-hidden whitespace-nowrap text-center"
  >
          <PhoneCall className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">تماس</span>
        </a>

        <Link
    to={`/offices/${office.id}`}
    className="flex items-center justify-center py-2 sm:py-2.5 px-1 bg-[#221c17] hover:bg-black text-white rounded-full text-[11px] sm:text-xs font-black transition min-w-0 overflow-hidden whitespace-nowrap text-center"
  >
          <span className="truncate">املاک دفتر</span>
        </Link>
      </div>

    </div>;
};
export {
  OfficeCard
};
