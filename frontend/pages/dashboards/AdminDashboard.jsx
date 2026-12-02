import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { apiService } from "../../services/api";
import { useToast } from "../../context/ToastContext";
import {
  ShieldCheck,
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trash2,
  Lock,
  Unlock,
  Building,
  Database,
  Server,
  RefreshCw,
  Search,
  ExternalLink,
  MapPin,
  Phone,
  Eye,
  Check
} from "lucide-react";

export const AdminDashboard = () => {
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);
  const [offices, setOffices] = useState([]);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending_offices");

  // Database Management State
  const [dbStatus, setDbStatus] = useState(null);
  const [mongoUriInput, setMongoUriInput] = useState("");
  const [connectingMongo, setConnectingMongo] = useState(false);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, officesRes, usersRes, propsRes, dbRes] = await Promise.all([
        apiService.getAdminStats(),
        apiService.getOffices({ status: "all" }),
        apiService.getAdminUsers(),
        apiService.getProperties({ sortBy: "newest" }),
        apiService.getDbStatus().catch(() => null)
      ]);
      setStats(statsRes);
      setOffices(officesRes || []);
      setUsers(usersRes || []);
      setProperties(propsRes?.properties || []);
      if (dbRes) setDbStatus(dbRes);
    } catch (err) {
      console.error("Failed to load admin data", err);
      showToast("خطا در بارگیری اطلاعات مدیریت.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleConnectMongo = async (e) => {
    e.preventDefault();
    if (!mongoUriInput.trim()) return;
    setConnectingMongo(true);
    try {
      const res = await apiService.connectMongo(mongoUriInput.trim());
      setDbStatus(res);
      if (res.isMongoOnline) {
        showToast("اتصال به MongoDB برقرار شد و داده‌ها همگام شدند!", "success");
      } else {
        showToast("اتصال ناموفق بود؛ دیتابیس پایدار محلی JSON فعال باقی ماند.", "info");
      }
    } catch (err) {
      showToast("خطا در تست اتصال پایگاه‌داده.", "error");
    } finally {
      setConnectingMongo(false);
    }
  };

  const handleApproveOffice = async (officeId, isApproved) => {
    try {
      await apiService.approveOffice(officeId, isApproved);
      showToast(isApproved ? "دفتر با موفقیت تایید و نشان رسمی صادر شد." : "وضعیت تایید دفتر لغو گردید.", "success");
      loadAdminData();
    } catch (err) {
      showToast("خطا در تغییر وضعیت تایید دفتر.", "error");
    }
  };

  const handleToggleBlockUser = async (userId) => {
    try {
      const res = await apiService.toggleBlockUser(userId);
      showToast(res.message, "info");
      loadAdminData();
    } catch (err) {
      showToast("خطا در تغییر وضعیت دسترسی کاربر.", "error");
    }
  };

  const handleDeleteProperty = async (propId) => {
    if (!window.confirm("آیا از حذف این آگهی ملک اطمینان کامل دارید؟")) return;
    try {
      await apiService.deleteProperty(propId);
      showToast("آگهی با موفقیت از پلتفرم حذف گردید.", "info");
      loadAdminData();
    } catch (err) {
      showToast("خطا در حذف ملک.", "error");
    }
  };

  const pendingOffices = useMemo(() => offices.filter((o) => !o.isApproved), [offices]);

  const filteredOffices = useMemo(() => {
    if (!searchQuery.trim()) return offices;
    const q = searchQuery.toLowerCase();
    return offices.filter(
      (o) =>
        o.officeName?.toLowerCase().includes(q) ||
        o.ownerName?.toLowerCase().includes(q) ||
        o.district?.toLowerCase().includes(q) ||
        o.phone?.includes(q)
    );
  }, [offices, searchQuery]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = userRoleFilter === "all" || u.role === userRoleFilter;
      if (!matchesRole) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.phone?.includes(q)
      );
    });
  }, [users, userRoleFilter, searchQuery]);

  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties;
    const q = searchQuery.toLowerCase();
    return properties.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.district?.toLowerCase().includes(q) ||
        p.officeName?.toLowerCase().includes(q)
    );
  }, [properties, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-stone-500 text-sm font-medium">در حال دریافت داده‌های مرکز مدیریت هرات...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. Executive Top Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
            <span>مدیریت سیستم</span>
            <span aria-hidden="true">/</span>
            <span>نظارت مرکزی هرات</span>
          </div>
          <h1 className="text-2xl font-black text-stone-900 mt-1">مرکز کنترل و نظارت پلتفرم املاک هرات</h1>
          <p className="text-stone-500 text-xs mt-1">
            بررسی دفاتر معاملات، احراز صلاحیت، تایید فایل‌های مسکن و مدیریت کاربران کل پلتفرم
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadAdminData}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-stone-700 bg-white border border-stone-200 rounded-xl hover:bg-stone-50 transition shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-stone-500" />
            <span>بروزرسانی زنده</span>
          </button>
        </div>
      </header>

      {/* 2. Key Metrics Grid (Anti-slop, clean single-elevation cards) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">دفاتر در انتظار بررسی</span>
            <span className={`w-2.5 h-2.5 rounded-full ${pendingOffices.length > 0 ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{pendingOffices.length}</div>
          <p className="text-[11px] text-stone-500">
            {pendingOffices.length > 0 ? "نیازمند بررسی و تایید مدارک" : "تمام درخواست‌ها تایید شده‌اند"}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">دفاتر فعال رهنمای معاملات</span>
            <Building className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{stats?.totalOffices || offices.length}</div>
          <p className="text-[11px] text-stone-500">فعال در نواحی مختلف هرات</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">کل جایدادهای منتشرشده</span>
            <Building2 className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{stats?.totalProperties || properties.length}</div>
          <p className="text-[11px] text-stone-500">حویلی، آپارتمان، زمین، دکان</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">کاربران ثبت‌نامی</span>
            <Users className="w-4 h-4 text-stone-400" />
          </div>
          <div className="text-3xl font-black text-stone-900 font-mono tabular-nums">{stats?.totalUsers || users.length}</div>
          <p className="text-[11px] text-stone-500">صاحبان دفاتر و خریداران</p>
        </div>
      </section>

      {/* 3. Database & Engine Status Panel */}
      <section className="bg-white p-6 rounded-2xl border border-stone-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              dbStatus?.isMongoOnline ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
            }`}>
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-900">وضعیت پایگاه‌داده:</span>
                {dbStatus?.isMongoOnline ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    MongoDB آنلاین و متصل ({dbStatus?.databaseName || "Database"})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                    <Server className="w-3.5 h-3.5 text-amber-600" />
                    JSON Database محلی (آفلاین و پایدار در سرور)
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {dbStatus?.isMongoOnline
                  ? "تمامی عملیات‌ها بلافاصله در کلاستر ابری MongoDB اعمال شده و با حافظه محلی سینک می‌شوند."
                  : "در حالت آفلاین، کلیه اطلاعات در فایل پایدار backend/data/db.json نگهداری می‌شوند."}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleConnectMongo} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-stone-100">
          <input
            type="text"
            placeholder="آدرس اتصال به MongoDB (مثال: mongodb+srv://user:pass@cluster.mongodb.net/amlak_herat)"
            value={mongoUriInput}
            onChange={(e) => setMongoUriInput(e.target.value)}
            dir="ltr"
            className="flex-1 px-3.5 py-2 text-xs font-mono bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 placeholder:font-sans placeholder:text-stone-400"
          />
          <button
            type="submit"
            disabled={connectingMongo || !mongoUriInput.trim()}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs font-semibold rounded-xl transition shadow-xs flex items-center justify-center gap-1.5 shrink-0"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{connectingMongo ? "در حال اعتبارسنجی..." : "تست و اتصال به MongoDB"}</span>
          </button>
        </form>
      </section>

      {/* 4. Tab Navigation Bar (Clean Segmented Controls) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="بخش‌های مدیریت" className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
          <button
            onClick={() => { setActiveTab("pending_offices"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "pending_offices"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <span>درخواست‌های تایید</span>
            {pendingOffices.length > 0 && (
              <span className="mr-1.5 px-1.5 py-0.2 bg-amber-500 text-white rounded-full text-[10px] font-mono tabular-nums">
                {pendingOffices.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab("all_offices"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "all_offices"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            لیست کل دفاتر ({offices.length})
          </button>

          <button
            onClick={() => { setActiveTab("users"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "users"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            مدیریت کاربران ({users.length})
          </button>

          <button
            onClick={() => { setActiveTab("properties"); setSearchQuery(""); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === "properties"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            نظارت بر املاک ({properties.length})
          </button>
        </nav>

        {/* Global Search within active tab */}
        {activeTab !== "pending_offices" && (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="جستجو در این بخش..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-8 pl-3 py-1.5 text-xs bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-stone-900 placeholder:text-stone-400"
            />
          </div>
        )}
      </div>

      {/* Tab 1: Pending Offices */}
      {activeTab === "pending_offices" && (
        <div className="space-y-4">
          {pendingOffices.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200/90 p-12 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <h3 className="text-sm font-bold text-stone-900">هیچ درخواست جدیدی در انتظار تایید نیست</h3>
              <p className="text-xs text-stone-500">تمام دفاتر رهنمای معاملات بررسی و تعیین وضعیت شده‌اند.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingOffices.map((office) => (
                <div key={office.id} className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={office.logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80"}
                        alt={office.officeName}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm">{office.officeName}</h3>
                        <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                          <span>مدیر: {office.ownerName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono" dir="ltr">{office.phone}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      در انتظار تایید
                    </span>
                  </div>

                  <div className="text-xs text-stone-600 bg-stone-50 p-3 rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-stone-700">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span>{office.district} — {office.fullAddress}</span>
                    </div>
                    {office.description && <p className="text-stone-500 pt-1 leading-relaxed">{office.description}</p>}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleApproveOffice(office.id, true)}
                      className="flex-1 py-2 px-3 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>تایید و صدور مجوز رسمی</span>
                    </button>
                    <button
                      onClick={() => handleApproveOffice(office.id, false)}
                      className="py-2 px-3 text-stone-600 hover:text-rose-700 hover:bg-rose-50 border border-stone-200 rounded-xl text-xs font-semibold transition"
                    >
                      رد درخواست
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: All Offices High-Density Data Grid */}
      {activeTab === "all_offices" && (
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-stone-50 text-stone-600 border-b border-stone-200">
                <tr>
                  <th className="p-4 font-semibold">نام دفتر</th>
                  <th className="p-4 font-semibold">صاحب امتیاز</th>
                  <th className="p-4 font-semibold">شماره تماس</th>
                  <th className="p-4 font-semibold">ناحیه</th>
                  <th className="p-4 font-semibold">وضعیت جواز</th>
                  <th className="p-4 font-semibold text-center">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                {filteredOffices.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-stone-500">
                      هیچ دفتری با این مشخصات یافت نشد.
                    </td>
                  </tr>
                ) : (
                  filteredOffices.map((off) => (
                    <tr key={off.id} className="hover:bg-stone-50/80 transition">
                      <td className="p-4 font-bold text-stone-900">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={off.logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80"}
                            alt={off.officeName}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            className="w-7 h-7 rounded-lg object-cover border border-stone-200 shrink-0"
                          />
                          <span>{off.officeName}</span>
                        </div>
                      </td>
                      <td className="p-4 text-stone-700">{off.ownerName}</td>
                      <td className="p-4 font-mono text-stone-600" dir="ltr">{off.phone}</td>
                      <td className="p-4 text-stone-600">{off.district}</td>
                      <td className="p-4">
                        {off.isApproved ? (
                          <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                            تایید شده
                          </span>
                        ) : (
                          <span className="text-amber-700 font-bold bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                            در انتظار
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleApproveOffice(off.id, !off.isApproved)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                            off.isApproved
                              ? "border-stone-200 text-stone-600 hover:text-rose-700 hover:bg-rose-50"
                              : "border-stone-900 bg-stone-900 text-white hover:bg-stone-800"
                          }`}
                        >
                          {off.isApproved ? "تعلیق مجوز" : "تایید دفتر"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Users Management */}
      {activeTab === "users" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-500">فیلتر نقش:</span>
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl text-xs">
              {["all", "admin", "office_owner", "user"].map((role) => (
                <button
                  key={role}
                  onClick={() => setUserRoleFilter(role)}
                  className={`px-3 py-1 rounded-lg font-medium transition ${
                    userRoleFilter === role ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {role === "all" ? "همه کاربران" : role === "admin" ? "مدیران" : role === "office_owner" ? "صاحبان دفاتر" : "خریداران"}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-stone-50 text-stone-600 border-b border-stone-200">
                  <tr>
                    <th className="p-4 font-semibold">نام کاربر</th>
                    <th className="p-4 font-semibold">ایمیل</th>
                    <th className="p-4 font-semibold">شماره تماس</th>
                    <th className="p-4 font-semibold">نقش سیستمی</th>
                    <th className="p-4 font-semibold">وضعیت حساب</th>
                    <th className="p-4 font-semibold text-center">اقدام</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-medium">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-500">
                        کاربری با این مشخصات یافت نشد.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-stone-50/80 transition">
                        <td className="p-4 font-bold text-stone-900">{u.name}</td>
                        <td className="p-4 text-stone-600 font-mono text-[11px]">{u.email}</td>
                        <td className="p-4 font-mono text-stone-600" dir="ltr">{u.phone}</td>
                        <td className="p-4">
                          <span className="text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md font-semibold text-[11px]">
                            {u.role === "admin" ? "مدیر کل" : u.role === "office_owner" ? "صاحب دفتر" : "کاربر عادی"}
                          </span>
                        </td>
                        <td className="p-4">
                          {u.isBlocked ? (
                            <span className="text-rose-700 font-bold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">مسدود</span>
                          ) : (
                            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">فعال</span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {u.role !== "admin" && (
                            <button
                              onClick={() => handleToggleBlockUser(u.id)}
                              className={`p-1.5 rounded-lg border transition ${
                                u.isBlocked
                                  ? "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                                  : "border-stone-200 text-stone-600 hover:text-rose-700 hover:bg-rose-50"
                              }`}
                              title={u.isBlocked ? "رفع انسداد کاربر" : "مسدودسازی کاربر"}
                            >
                              {u.isBlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Properties Moderation */}
      {activeTab === "properties" && (
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-stone-50 text-stone-600 border-b border-stone-200">
                <tr>
                  <th className="p-4 font-semibold">عنوان آگهی جایداد</th>
                  <th className="p-4 font-semibold">دفتر معاملاتی</th>
                  <th className="p-4 font-semibold">قیمت دالری</th>
                  <th className="p-4 font-semibold">ناحیه</th>
                  <th className="p-4 font-semibold text-center">مشاهده / حذف</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                {filteredProperties.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-stone-500">
                      هیچ آگهی ملکی مطابق فیلتر یافت نشد.
                    </td>
                  </tr>
                ) : (
                  filteredProperties.map((prop) => (
                    <tr key={prop.id} className="hover:bg-stone-50/80 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={prop.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=80"}
                            alt={prop.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            className="w-10 h-8 rounded-lg object-cover border border-stone-200 shrink-0"
                          />
                          <span className="font-bold text-stone-900 line-clamp-1">{prop.title}</span>
                        </div>
                      </td>
                      <td className="p-4 text-stone-600">{prop.officeName}</td>
                      <td className="p-4 font-bold text-stone-900 font-mono tabular-nums" dir="ltr">
                        ${(prop.priceUSD || 0).toLocaleString()}
                      </td>
                      <td className="p-4 text-stone-600">{prop.district}</td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/properties/${prop.id}`}
                            className="p-1.5 text-stone-500 hover:text-stone-900 border border-stone-200 rounded-lg hover:bg-stone-50 transition"
                            title="مشاهده آگهی"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteProperty(prop.id)}
                            className="p-1.5 text-stone-500 hover:text-rose-700 border border-stone-200 rounded-lg hover:bg-rose-50 transition"
                            title="حذف آگهی نامناسب"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
