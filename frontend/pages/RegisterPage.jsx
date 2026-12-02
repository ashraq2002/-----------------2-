import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { DARI } from "../i18n/dari";
import {
  Building2,
  UserPlus,
  ArrowRight,
  User,
  Mail,
  Phone,
  Lock,
  Building,
  Eye,
  EyeOff
} from "lucide-react";
const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const { showToast } = useToast();
  const urlRole = searchParams.get("role");
  const initialRole = urlRole === "office_owner" || urlRole === "office" ? "office_owner" : "user";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState(initialRole);
  const [officeName, setOfficeName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    if (urlRole === "office_owner" || urlRole === "office") {
      setRole("office_owner");
    }
  }, [urlRole]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register({ name, email, phone, password, role, officeName });
      showToast("\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u06CC\u062C\u0627\u062F \u0634\u062F.", "success");
      if (role === "office_owner") {
        navigate("/dashboard/office");
      } else {
        navigate("/");
      }
    } catch (error) {
      showToast(error.message || "\u062E\u0637\u0627 \u062F\u0631 \u0627\u06CC\u062C\u0627\u062F \u062D\u0633\u0627\u0628.", "error");
    } finally {
      setSubmitting(false);
    }
  };
  return <div className="h-screen w-full flex flex-col justify-center items-center px-4 py-2 bg-stone-50/90 overflow-hidden select-none">
      <div className="w-full max-w-md space-y-2 sm:space-y-2.5 my-auto">
        
        {
    /* Top Navigation */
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
        <div className="bg-white p-4 sm:p-5 rounded-3xl border-2 border-stone-200 shadow-xl space-y-2.5 sm:space-y-3">
          
          {
    /* Header Branding */
  }
          <div className="text-center space-y-0.5">
            <div className="w-9 h-9 bg-amber-400 text-stone-950 rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-amber-400/30">
              <Building2 className="w-4.5 h-4.5" />
            </div>
            <h1 className="text-base sm:text-lg font-black text-stone-950 tracking-tight">{DARI.navRegister}</h1>
            <p className="text-stone-500 text-[10px] sm:text-[11px]">
              {role === "office_owner" ? "\u0627\u06CC\u062C\u0627\u062F \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0631\u0627\u06CC \u0635\u0627\u062D\u0628 \u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A" : "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062C\u062F\u06CC\u062F \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0627\u0645\u0644\u0627\u06A9 \u0647\u0631\u0627\u062A \u0628\u0633\u0627\u0632\u06CC\u062F"}
            </p>
          </div>

          {
    /* Register Form */
  }
          <form onSubmit={handleSubmit} className="space-y-2">
            
            {
    /* High-Contrast Role Selector */
  }
            <div className="space-y-1">
              <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 block">نوع حساب کاربری</label>
              <div className="grid grid-cols-2 gap-2">
                <button
    type="button"
    onClick={() => setRole("user")}
    className={`py-1.5 px-2 rounded-xl text-[11px] font-black transition-all border-2 flex items-center justify-center gap-1.5 cursor-pointer ${role === "user" ? "bg-amber-400 text-stone-950 border-amber-500 shadow-xs" : "bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100"}`}
  >
                  <User className="w-3.5 h-3.5" />
                  <span>خریدار / کاربر عادی</span>
                </button>

                <button
    type="button"
    onClick={() => setRole("office_owner")}
    className={`py-1.5 px-2 rounded-xl text-[11px] font-black transition-all border-2 flex items-center justify-center gap-1.5 cursor-pointer ${role === "office_owner" ? "bg-amber-400 text-stone-950 border-amber-500 shadow-xs" : "bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100"}`}
  >
                  <Building className="w-3.5 h-3.5" />
                  <span>مدیر دفتر رهنمای معاملات</span>
                </button>
              </div>
            </div>

            {
    /* Name & Phone Grid */
  }
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-0.5">
                <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 flex items-center gap-1">
                  <User className="w-3 h-3 text-amber-600" />
                  <span>نام و تخلص *</span>
                </label>
                <input
    type="text"
    placeholder="احمد رحیمی"
    value={name}
    onChange={(e) => setName(e.target.value)}
    required
    className="w-full px-2.5 py-1.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
              </div>

              <div className="space-y-0.5">
                <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-amber-600" />
                  <span>شماره تماس *</span>
                </label>
                <input
    type="tel"
    placeholder="0799001122"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    required
    dir="ltr"
    className="w-full px-2.5 py-1.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
              </div>
            </div>

            {
    /* Conditional Real Estate Office Name */
  }
            {role === "office_owner" && <div className="space-y-0.5 bg-amber-50/70 p-2 rounded-xl border-2 border-amber-300">
                <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 flex items-center gap-1">
                  <Building className="w-3 h-3 text-amber-700" />
                  <span>نام رسمی دفتر رهنمای معاملات *</span>
                </label>
                <input
    type="text"
    placeholder="رهنمای معاملات نوین هرات"
    value={officeName}
    onChange={(e) => setOfficeName(e.target.value)}
    required
    className="w-full px-2.5 py-1.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
              </div>}

            {
    /* Email & Password Grid */
  }
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-0.5">
                <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-amber-600" />
                  <span>ایمیل *</span>
                </label>
                <input
    type="email"
    placeholder="example@gmail.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    dir="ltr"
    className="w-full px-2.5 py-1.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
              </div>

              <div className="space-y-0.5">
                <label className="text-[10px] sm:text-[11px] font-bold text-stone-900 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-amber-600" />
                  <span>رمز عبور *</span>
                </label>
                <div className="relative">
                  <input
    type={showPassword ? "text" : "password"}
    placeholder="••••••••"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    minLength={6}
    dir="ltr"
    className="w-full px-2.5 py-1.5 pl-8 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
                  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute left-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition cursor-pointer p-0.5"
    title={showPassword ? "\u0645\u062E\u0641\u06CC \u06A9\u0631\u062F\u0646 \u0631\u0645\u0632" : "\u0646\u0645\u0627\u06CC\u0634 \u0631\u0645\u0632"}
  >
                    {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </button>
                </div>
              </div>
            </div>

            {
    /* Submit Button */
  }
            <button
    type="submit"
    disabled={submitting}
    className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-stone-950 font-black rounded-xl text-xs transition-all shadow-md shadow-amber-400/30 flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] mt-1.5"
  >
              <UserPlus className="w-3.5 h-3.5 text-stone-950" />
              <span>{submitting ? "\u062F\u0631 \u062D\u0627\u0644 \u062B\u0628\u062A..." : "\u0627\u06CC\u062C\u0627\u062F \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC"}</span>
            </button>

            {
    /* Login Link */
  }
            <div className="text-center text-[11px] text-stone-600 pt-1.5 border-t border-stone-200">
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link to="/login" className="font-black text-amber-700 hover:text-amber-800 hover:underline">
                ورود به حساب
              </Link>
            </div>

          </form>

        </div>

      </div>
    </div>;
};
export {
  RegisterPage
};
