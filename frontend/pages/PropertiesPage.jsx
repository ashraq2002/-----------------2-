import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { apiService } from "../services/api";
import { PropertyCard } from "../components/properties/PropertyCard";
import { PropertyFilter } from "../components/properties/PropertyFilter";
import { Building2, Frown } from "lucide-react";
const PropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    district: searchParams.get("district") || "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627",
    propertyType: searchParams.get("propertyType") || "all",
    purpose: searchParams.get("purpose") || "all",
    searchQuery: searchParams.get("searchQuery") || "",
    minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : void 0,
    maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : void 0,
    sortBy: searchParams.get("sortBy") || "newest"
  });
  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await apiService.getProperties(filters);
      setProperties(res.properties);
    } catch (error) {
      console.error("Failed to fetch properties", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchListings();
  }, [filters]);
  const handleFilterChange = (updated) => {
    setFilters(updated);
    const params = new URLSearchParams();
    if (updated.district && updated.district !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") params.set("district", updated.district);
    if (updated.propertyType && updated.propertyType !== "all") params.set("propertyType", updated.propertyType);
    if (updated.purpose && updated.purpose !== "all") params.set("purpose", updated.purpose);
    if (updated.searchQuery) params.set("searchQuery", updated.searchQuery);
    if (updated.minPrice) params.set("minPrice", String(updated.minPrice));
    if (updated.maxPrice) params.set("maxPrice", String(updated.maxPrice));
    if (updated.sortBy) params.set("sortBy", updated.sortBy);
    setSearchParams(params);
  };
  const handleReset = () => {
    const defaultFilters = {
      district: "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627",
      propertyType: "all",
      purpose: "all",
      searchQuery: "",
      sortBy: "newest"
    };
    setFilters(defaultFilters);
    setSearchParams(new URLSearchParams());
  };
  return <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-10 space-y-5 sm:space-y-8">
      
      {
    /* Title & Stats */
  }
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            املاک و جایدادهای ولایت هرات
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            خرید، فروش، اجاره و گروی انواع حویلی، آپارتمان، زمین و دکان با قیمت‌های روز
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 font-bold px-4 py-2.5 rounded-2xl text-sm border border-emerald-200 shrink-0">
          <Building2 className="w-5 h-5 text-emerald-600" />
          <span>تعداد کل املاک پیدا شده: {properties.length} جایداد</span>
        </div>
      </div>

      {
    /* Filter Component */
  }
      <PropertyFilter
    filters={filters}
    onChange={handleFilterChange}
    onReset={handleReset}
  />

      {
    /* Property Cards Grid */
  }
      {loading ? <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <div key={n} className="h-96 bg-stone-200/70 rounded-3xl animate-pulse" />)}
        </div> : properties.length === 0 ? <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4 max-w-md mx-auto my-12">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <Frown className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">هیچ جایدادی با این مشخصات یافت نشد!</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            لطفاً فیلترهای جستجو مانند ناحیه، نوع معامله یا قیمت را تغییر دهید یا دوباره امتحان کنید.
          </p>
          <button
    onClick={handleReset}
    className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition shadow-md cursor-pointer"
  >
            پاک‌سازی فیلترها
          </button>
        </div> : <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
        </div>}

    </div>;
};
export {
  PropertiesPage
};
