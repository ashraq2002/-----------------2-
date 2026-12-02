import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { DARI } from "../i18n/dari";
import {
  Building2,
  LogIn,
  Sparkles,
  User,
  Shield,
  Building,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";
const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const loggedUser = await login({ email, password });
      showToast("\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0648\u0627\u0631\u062F \u0634\u062F\u06CC\u062F.", "success");
      if (loggedUser.role === "admin") {
        navigate("/dashboard/admin");
      } else if (loggedUser.role === "office_owner") {
        navigate("/dashboard/office");
      } else {
        navigate("/");
      }
    } catch (error) {
      showToast(error.message || "\u062E\u0637\u0627 \u062F\u0631 \u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628.", "error");
    } finally {
      setSubmitting(false);
    }
  };
  const handleSelectAccount = (roleType) => {
    if (roleType === "admin") {
      setEmail("admin@amlakherat.af");
      setPassword("123456");
      showToast("\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0628 \u0645\u062F\u06CC\u0631 \u06A9\u0644 \u062F\u0631\u062C \u0634\u062F. \u0644\u0637\u0641\u0627\u064B \u0631\u0648\u06CC \u062F\u06A9\u0645\u0647 \u0648\u0631\u0648\u062F \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F.", "info");
    } else if (roleType === "office_owner") {
      setEmail("owner@abrisham.af");
      setPassword("123456");
      showToast("\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0628 \u0645\u062F\u06CC\u0631 \u062F\u0641\u062A\u0631 \u062F\u0631\u062C \u0634\u062F. \u0644\u0637\u0641\u0627\u064B \u0631\u0648\u06CC \u062F\u06A9\u0645\u0647 \u0648\u0631\u0648\u062F \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F.", "info");
    } else {
      setEmail("user@gmail.com");
      setPassword("123456");
      showToast("\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631 \u0639\u0627\u062F\u06CC \u062F\u0631\u062C \u0634\u062F. \u0644\u0637\u0641\u0627\u064B \u0631\u0648\u06CC \u062F\u06A9\u0645\u0647 \u0648\u0631\u0648\u062F \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F.", "info");
    }
  };
  return <div className="h-screen w-full flex flex-col justify-center items-center px-4 py-2 bg-stone-50/90 overflow-hidden select-none">
      <div className="w-full max-w-sm sm:max-w-md space-y-2.5 sm:space-y-3 my-auto">
        
        {
    /* Top Navigation Bar */
  }
        <div className="flex items-center justify-between">
          <Link
    to="/"
    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 hover:text-stone-950 text-[11px] font-bold shadow-2xs transition active:scale-95 group"
  >
            <ArrowRight className="w-3.5 h-3.5 text-stone-600 group-hover:-translate-x-0.5 transition-transform" />
            <span>صفحه اصلی</span>
          </Link>

          <span className="text-[11px] font-extrabold text-stone-700 bg-stone-200/80 px-2.5 py-0.5 rounded-lg">
            املاک هرات
          </span>
        </div>
        
        {
    /* Main Card */
  }
        <div className="bg-white p-4.5 sm:p-6 rounded-3xl border-2 border-stone-200 shadow-xl space-y-3.5">
          
          {
    /* Header Branding */
  }
          <div className="text-center space-y-1">
            <div className="w-10 h-10 bg-amber-400 text-stone-950 rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-amber-400/30">
              <Building2 className="w-5 h-5" />
            </div>
            <h1 className="text-base sm:text-lg font-black text-stone-950 tracking-tight">{DARI.navLogin}</h1>
            <p className="text-stone-500 text-[11px]">برای مدیریت آگهی‌ها وارد حساب شوید</p>
          </div>

          {
    /* Login Form */
  }
          <form onSubmit={handleSubmit} className="space-y-2.5">
            
            {
    /* Email Field */
  }
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-900 flex items-center gap-1">
                <Mail className="w-3 h-3 text-amber-600" />
                <span>آدرس ایمیل</span>
              </label>
              <input
    type="email"
    placeholder="example@gmail.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    dir="ltr"
    className="w-full px-3 py-1.5 sm:py-2 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            {
    /* Password Field */
  }
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-900 flex items-center gap-1">
                <Lock className="w-3 h-3 text-amber-600" />
                <span>رمز عبور</span>
              </label>
              <div className="relative">
                <input
    type={showPassword ? "text" : "password"}
    placeholder="••••••••"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    dir="ltr"
    className="w-full px-3 py-1.5 sm:py-2 pl-9 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
                <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition cursor-pointer p-0.5"
    title={showPassword ? "\u0645\u062E\u0641\u06CC \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632" : "\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632"}
  >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {
    /* Submit Button */
  }
            <button
    type="submit"
    disabled={submitting}
    className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-stone-950 font-black rounded-xl text-xs transition-all shadow-md shadow-amber-400/30 flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] mt-1"
  >
              <LogIn className="w-3.5 h-3.5 text-stone-950" />
              <span>{submitting ? "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC..." : "\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC"}</span>
            </button>

            {
    /* Sign Up Link */
  }
            <div className="text-center text-[11px] text-stone-600 pt-2 border-t border-stone-200">
              هنوز حساب ندارید؟{" "}
              <Link to="/register" className="font-black text-amber-700 hover:text-amber-800 hover:underline">
                ثبت‌نام سریع
              </Link>
            </div>

          </form>

          {
    /* Quick Demo Credentials */
  }
          <div className="bg-stone-50 p-2.5 rounded-2xl border border-stone-300 space-y-1.5">
            <div className="text-[10px] sm:text-[11px] font-extrabold text-stone-800 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>درج سریع مشخصات حساب‌های پیش‌فرض:</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
    type="button"
    onClick={() => handleSelectAccount("user")}
    className="py-1.5 px-1 bg-white hover:bg-amber-50 hover:border-amber-400 text-stone-900 rounded-xl text-[11px] font-bold border-2 border-stone-200 transition flex items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-2xs"
  >
                <User className="w-3 h-3 text-stone-700" />
                <span>کاربر عادی</span>
              </button>

              <button
    type="button"
    onClick={() => handleSelectAccount("office_owner")}
    className="py-1.5 px-1 bg-white hover:bg-amber-50 hover:border-amber-400 text-stone-900 rounded-xl text-[11px] font-bold border-2 border-stone-200 transition flex items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-2xs"
  >
                <Building className="w-3 h-3 text-amber-700" />
                <span>مدیر دفتر</span>
              </button>

              <button
    type="button"
    onClick={() => handleSelectAccount("admin")}
    className="py-1.5 px-1 bg-white hover:bg-amber-50 hover:border-amber-400 text-stone-900 rounded-xl text-[11px] font-bold border-2 border-stone-200 transition flex items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-2xs"
  >
                <Shield className="w-3 h-3 text-stone-900" />
                <span>مدیر کل</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>;
};
export {
  LoginPage
};
