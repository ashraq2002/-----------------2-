import { HERAT_DISTRICTS, PROPERTY_TYPES, PROPERTY_PURPOSES, DARI } from "../../i18n/dari";
import { Search, RotateCcw, SlidersHorizontal, MapPin, Building, Tag } from "lucide-react";
const PropertyFilter = ({ filters, onChange, onReset }) => {
  return <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 font-black text-slate-900 text-base">
          <SlidersHorizontal className="w-5 h-5 text-emerald-600" />
          <span>{DARI.filterTitle}</span>
        </div>
        <button
    onClick={onReset}
    className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition p-1.5 rounded-lg hover:bg-slate-50"
  >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{DARI.resetFilters}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {
    /* Search Keyword */
  }
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Search className="w-3.5 h-3.5 text-emerald-600" />
            <span>جستجو</span>
          </label>
          <input
    type="text"
    value={filters.searchQuery || ""}
    onChange={(e) => onChange({ ...filters, searchQuery: e.target.value })}
    placeholder={DARI.searchPlaceholder}
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50"
  />
        </div>

        {
    /* District Selector */
  }
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>{DARI.districtLabel}</span>
          </label>
          <select
    value={filters.district || "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627"}
    onChange={(e) => onChange({ ...filters, district: e.target.value })}
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50"
  >
            {HERAT_DISTRICTS.map((district) => <option key={district} value={district}>
                {district}
              </option>)}
          </select>
        </div>

        {
    /* Property Type */
  }
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-emerald-600" />
            <span>{DARI.typeLabel}</span>
          </label>
          <select
    value={filters.propertyType || "all"}
    onChange={(e) => onChange({ ...filters, propertyType: e.target.value })}
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50"
  >
            {PROPERTY_TYPES.map((type) => <option key={type.id} value={type.id}>
                {type.label}
              </option>)}
          </select>
        </div>

        {
    /* Purpose (Sale/Rent/Mortgage) */
  }
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 text-emerald-600" />
            <span>{DARI.purposeLabel}</span>
          </label>
          <select
    value={filters.purpose || "all"}
    onChange={(e) => onChange({ ...filters, purpose: e.target.value })}
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 bg-slate-50/50"
  >
            {PROPERTY_PURPOSES.map((purpose) => <option key={purpose.id} value={purpose.id}>
                {purpose.label}
              </option>)}
          </select>
        </div>

      </div>

      {
    /* Row 2: Price range & Sorting */
  }
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">حداقل قیمت (دالر $)</label>
          <input
    type="number"
    placeholder="مثلا ۵,۰۰۰"
    value={filters.minPrice || ""}
    onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : void 0 })}
    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-slate-50/50"
  />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">حداکثر قیمت (دالر $)</label>
          <input
    type="number"
    placeholder="مثلا ۱۰۰,۰۰۰"
    value={filters.maxPrice || ""}
    onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : void 0 })}
    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-slate-50/50"
  />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">{DARI.sortBy}</label>
          <select
    value={filters.sortBy || "newest"}
    onChange={(e) => onChange({ ...filters, sortBy: e.target.value })}
    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-slate-50/50"
  >
            <option value="newest">{DARI.sortNewest}</option>
            <option value="oldest">{DARI.sortOldest}</option>
            <option value="price_asc">{DARI.sortPriceLow}</option>
            <option value="price_desc">{DARI.sortPriceHigh}</option>
            <option value="area_desc">{DARI.sortAreaHigh}</option>
          </select>
        </div>

      </div>
    </div>;
};
export {
  PropertyFilter
};
