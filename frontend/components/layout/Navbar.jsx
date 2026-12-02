import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../../context/AuthContext";
import { DARI } from "../../i18n/dari";
import {
  Building2,
  Home,
  PlusCircle,
  Search,
  User,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
  Building,
  Sparkles,
  ChevronLeft
} from "lucide-react";
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isActive = (path) => location.pathname === path;
  const isHome = location.pathname === "/";
  return <>
      {
    /* Top Header Layered Directly on Top of Image / Page */
  }
      <header
    className={`z-50 w-full transition-all duration-300 ${isHome ? "absolute top-0 inset-x-0 px-4 sm:px-8 lg:px-12 xl:px-16 py-3 sm:py-4 max-w-[1720px] mx-auto" : "sticky top-0 bg-[#221c17] text-white px-4 sm:px-8 lg:px-12 xl:px-16 py-2.5 border-b border-stone-800/80 shadow-md"}`}
  >
        <div className="flex items-center justify-between h-11 sm:h-12">
          
          {
    /* Logo & Brand */
  }
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-bold bg-amber-400 text-stone-950 shadow-md group-hover:bg-amber-300 transition">
              <Building2 className="w-4 h-4 text-stone-950" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black tracking-tight text-white drop-shadow-md flex items-center gap-1">
                {DARI.appName}
                <span className="text-[9px] font-serif border border-amber-400/40 text-amber-300 rounded-full px-1.5 py-0.2 bg-black/40 backdrop-blur-xs">
                  هرات
                </span>
              </span>
              <span className="text-[10px] font-medium text-stone-300 drop-shadow-sm hidden sm:inline">
                پلتفرم تخصصی مسکن و رهنمای معاملات
              </span>
            </div>
          </Link>

          {
    /* Desktop Navigation Links */
  }
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/20 backdrop-blur-md">
            <Link
    to="/"
    className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition ${isActive("/") ? "bg-amber-400 text-stone-950 font-black shadow-sm" : "text-stone-200 hover:text-white hover:bg-white/15"}`}
  >
              <Home className="w-3.5 h-3.5" />
              <span>{DARI.navHome}</span>
            </Link>

            <Link
    to="/properties"
    className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition ${isActive("/properties") ? "bg-amber-400 text-stone-950 font-black shadow-sm" : "text-stone-200 hover:text-white hover:bg-white/15"}`}
  >
              <Search className="w-3.5 h-3.5" />
              <span>{DARI.navProperties}</span>
            </Link>

            <Link
    to="/offices"
    className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition ${isActive("/offices") ? "bg-amber-400 text-stone-950 font-black shadow-sm" : "text-stone-200 hover:text-white hover:bg-white/15"}`}
  >
              <Building className="w-3.5 h-3.5" />
              <span>{DARI.navOffices}</span>
            </Link>

            <Link
    to="/about"
    className={`px-3.5 py-1 rounded-full text-xs font-bold transition ${isActive("/about") ? "bg-amber-400 text-stone-950 font-black shadow-sm" : "text-stone-200 hover:text-white hover:bg-white/15"}`}
  >
              <span>{DARI.navAbout}</span>
            </Link>

            <Link
    to="/contact"
    className={`px-3.5 py-1 rounded-full text-xs font-bold transition ${isActive("/contact") ? "bg-amber-400 text-stone-950 font-black shadow-sm" : "text-stone-200 hover:text-white hover:bg-white/15"}`}
  >
              <span>{DARI.navContact}</span>
            </Link>
          </nav>

          {
    /* Desktop Action Buttons & User Profile */
  }
          <div className="hidden lg:flex items-center gap-2.5">
            {user?.role === "office_owner" && <button
    onClick={() => navigate("/dashboard/office")}
    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-full text-xs font-black shadow-md transition active:scale-95 cursor-pointer"
  >
                <PlusCircle className="w-3.5 h-3.5 text-stone-950" />
                <span>ثبت ملک جدید</span>
              </button>}

            {user?.role === "admin" && <button
    onClick={() => navigate("/dashboard/admin")}
    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-900 hover:bg-amber-950 text-white rounded-full text-xs font-bold shadow-sm transition active:scale-95 cursor-pointer"
  >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>داشبورد مدیریتی</span>
              </button>}

            {user ? <div className="flex items-center gap-1.5 p-1 rounded-full border bg-black/40 border-white/20 backdrop-blur-md">
                <button
    onClick={() => {
      if (user.role === "admin") navigate("/dashboard/admin");
      else if (user.role === "office_owner") navigate("/dashboard/office");
      else navigate("/dashboard/user");
    }}
    className="flex items-center gap-2 px-2.5 py-1 rounded-full font-bold text-xs text-white hover:bg-white/10 transition cursor-pointer"
  >
                  <div className="w-5 h-5 bg-amber-400 text-stone-950 rounded-full flex items-center justify-center font-black text-[10px]">
                    {user.name.charAt(0)}
                  </div>
                  <span className="truncate max-w-[100px]">{user.name}</span>
                </button>

                <button
    onClick={logout}
    title={DARI.navLogout}
    className="p-1 rounded-full text-stone-300 hover:text-rose-400 hover:bg-white/10 transition cursor-pointer"
  >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div> : <div className="flex items-center gap-1.5">
                <Link
    to="/login"
    className="px-3.5 py-1.5 font-bold text-xs text-stone-200 hover:text-white transition drop-shadow-sm"
  >
                  {DARI.navLogin}
                </Link>
                <Link
    to="/register-office"
    className="px-4 py-1.5 rounded-full font-extrabold text-xs tracking-wide transition shadow-md bg-amber-400 hover:bg-amber-300 text-stone-950 font-black"
  >
                  {DARI.navRegisterOffice}
                </Link>
              </div>}
          </div>

          {
    /* Mobile & Tablet Action Controls */
  }
          <div className="lg:hidden flex items-center gap-2">
            <button
    onClick={() => navigate("/properties")}
    className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 text-white backdrop-blur-md flex items-center justify-center transition active:scale-95 shadow-md"
    title="جستجوی املاک"
  >
              <Search className="w-4 h-4" />
            </button>

            <button
    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
    className="w-9 h-9 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center shadow-lg active:scale-95 transition"
    aria-label="منو"
  >
              {mobileMenuOpen ? <X className="w-5 h-5 text-stone-950" /> : <Menu className="w-5 h-5 text-stone-950" />}
            </button>
          </div>

        </div>
      </header>

      {
    /* Mobile Luxury Slide-Over Sheet with Smooth Spring Animation */
  }
      <AnimatePresence>
        {mobileMenuOpen && <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25, ease: "easeInOut" }}
    className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/60 backdrop-blur-sm"
  >
            {
    /* Backdrop dismissal */
  }
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />

            {
    /* Drawer Sheet */
  }
            <motion.div
    initial={{ y: "100%" }}
    animate={{ y: 0 }}
    exit={{ y: "100%" }}
    transition={{ type: "spring", damping: 30, stiffness: 350 }}
    className="bg-[#f5f3ef] rounded-t-[36px] p-6 space-y-5 border-t border-stone-300 shadow-2xl max-h-[85vh] overflow-y-auto"
  >
              
              {
    /* Top Sheet Header */
  }
              <div className="flex items-center justify-between border-b border-stone-300/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#221c17] text-amber-300 rounded-2xl flex items-center justify-center font-black">
                    {user ? user.name.charAt(0) : <Building2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#221c17] text-sm">
                      {user ? `\u0633\u0644\u0627\u0645\u060C ${user.name}` : "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F \u0628\u0647 \u0647\u0631\u0627\u062A \u0627\u0645\u0644\u0627\u06A9"}
                    </h3>
                    <p className="text-xs text-stone-500 font-medium">
                      {user ? user.phone : "\u0645\u0631\u062C\u0639 \u0631\u0633\u0645\u06CC \u0627\u0645\u0644\u0627\u06A9 \u0648 \u062F\u0641\u0627\u062A\u0631 \u0645\u0639\u0627\u0645\u0644\u0627\u062A"}
                    </p>
                  </div>
                </div>

                <button
    onClick={() => setMobileMenuOpen(false)}
    className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition"
  >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {
    /* Quick Links List */
  }
              <nav className="space-y-1.5">
                <Link
    to="/"
    onClick={() => setMobileMenuOpen(false)}
    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-xs transition ${isActive("/") ? "bg-[#221c17] text-white shadow-md" : "bg-white text-stone-800 hover:bg-stone-200"}`}
  >
                  <div className="flex items-center gap-3">
                    <Home className="w-4 h-4 text-amber-400" />
                    <span>صفحه اصلی</span>
                  </div>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </Link>

                <Link
    to="/properties"
    onClick={() => setMobileMenuOpen(false)}
    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-xs transition ${isActive("/properties") ? "bg-[#221c17] text-white shadow-md" : "bg-white text-stone-800 hover:bg-stone-200"}`}
  >
                  <div className="flex items-center gap-3">
                    <Search className="w-4 h-4 text-amber-400" />
                    <span>جستجو و لیست املاک</span>
                  </div>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </Link>

                <Link
    to="/offices"
    onClick={() => setMobileMenuOpen(false)}
    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-xs transition ${isActive("/offices") ? "bg-[#221c17] text-white shadow-md" : "bg-white text-stone-800 hover:bg-stone-200"}`}
  >
                  <div className="flex items-center gap-3">
                    <Building className="w-4 h-4 text-amber-400" />
                    <span>دفاتر رهنمای معاملات</span>
                  </div>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </Link>

                <Link
    to="/about"
    onClick={() => setMobileMenuOpen(false)}
    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-xs transition ${isActive("/about") ? "bg-[#221c17] text-white shadow-md" : "bg-white text-stone-800 hover:bg-stone-200"}`}
  >
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>درباره ما</span>
                  </div>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </Link>

                <Link
    to="/contact"
    onClick={() => setMobileMenuOpen(false)}
    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-xs transition ${isActive("/contact") ? "bg-[#221c17] text-white shadow-md" : "bg-white text-stone-800 hover:bg-stone-200"}`}
  >
                  <div className="flex items-center gap-3">
                    <PhoneCall className="w-4 h-4 text-amber-400" />
                    <span>ارتباط با پشتیبانی</span>
                  </div>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </Link>
              </nav>

              {
    /* Mobile Actions / Auth section */
  }
              <div className="pt-2 border-t border-stone-300/80 space-y-2">
                {user ? <>
                    <button
    onClick={() => {
      setMobileMenuOpen(false);
      if (user.role === "admin") navigate("/dashboard/admin");
      else if (user.role === "office_owner") navigate("/dashboard/office");
      else navigate("/dashboard/user");
    }}
    className="flex items-center justify-center gap-2 w-full py-3 bg-[#221c17] text-amber-300 rounded-2xl font-extrabold text-xs shadow-md"
  >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>ورود به داشبورد کاربری</span>
                    </button>

                    <button
    onClick={() => {
      logout();
      setMobileMenuOpen(false);
    }}
    className="flex items-center justify-center gap-2 w-full py-2.5 bg-rose-100 text-rose-800 rounded-2xl font-bold text-xs"
  >
                      <LogOut className="w-4 h-4" />
                      <span>خروج از حساب</span>
                    </button>
                  </> : <div className="grid grid-cols-2 gap-2">
                    <Link
    to="/login"
    onClick={() => setMobileMenuOpen(false)}
    className="flex items-center justify-center py-3 bg-stone-200 text-stone-900 rounded-2xl font-extrabold text-xs text-center"
  >
                      ورود به حساب
                    </Link>
                    <Link
    to="/register-office"
    onClick={() => setMobileMenuOpen(false)}
    className="flex items-center justify-center py-3 bg-[#221c17] text-amber-300 rounded-2xl font-extrabold text-xs text-center shadow-md"
  >
                      ثبت دفتر جدید
                    </Link>
                  </div>}
              </div>

            </motion.div>
          </motion.div>}
      </AnimatePresence>

      {
    /* Modern Floating Bottom Navigation Dock (Reference App Concept in Screenshot) */
  }
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40 bg-[#221c17]/95 backdrop-blur-xl rounded-full p-2 border border-stone-800 shadow-2xl flex items-center justify-around">
        <Link
    to="/"
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${isActive("/") ? "bg-amber-400 text-stone-950 shadow-md font-black" : "text-stone-300 hover:text-white"}`}
  >
          <Home className="w-4 h-4" />
          {isActive("/") && <span>خانه</span>}
        </Link>

        <Link
    to="/properties"
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${isActive("/properties") ? "bg-amber-400 text-stone-950 shadow-md font-black" : "text-stone-300 hover:text-white"}`}
  >
          <Search className="w-4 h-4" />
          {isActive("/properties") && <span>املاک</span>}
        </Link>

        {user?.role === "office_owner" ? <Link
    to="/dashboard/office"
    className="w-10 h-10 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-black shadow-lg transition active:scale-90"
    title="ثبت ملک"
  >
            <PlusCircle className="w-5 h-5 text-stone-950" />
          </Link> : <Link
    to="/offices"
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${isActive("/offices") ? "bg-amber-400 text-stone-950 shadow-md font-black" : "text-stone-300 hover:text-white"}`}
  >
            <Building className="w-4 h-4" />
            {isActive("/offices") && <span>دفاتر</span>}
          </Link>}

        <button
    onClick={() => {
      if (user?.role === "admin") navigate("/dashboard/admin");
      else if (user?.role === "office_owner") navigate("/dashboard/office");
      else if (user) navigate("/dashboard/user");
      else navigate("/login");
    }}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${location.pathname.startsWith("/dashboard") || location.pathname === "/login" ? "bg-amber-400 text-stone-950 shadow-md font-black" : "text-stone-300 hover:text-white"}`}
  >
          <User className="w-4 h-4" />
          {(location.pathname.startsWith("/dashboard") || location.pathname === "/login") && <span>حساب</span>}
        </button>
      </div>
    </>;
};
export {
  Navbar
};
