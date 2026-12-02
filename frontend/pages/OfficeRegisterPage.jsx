import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { HERAT_DISTRICTS, DARI } from "../i18n/dari";
import {
  Building2,
  CheckCircle2,
  Upload,
  ArrowRight,
  Lock,
  LogIn,
  UserPlus,
  Building,
  Phone,
  User,
  MapPin,
  FileText,
  ShieldAlert
} from "lucide-react";
const OfficeRegisterPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const { showToast } = useToast();
  const [officeName, setOfficeName] = useState("");
  const [ownerName, setOwnerName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [whatsapp, setWhatsapp] = useState("");
  const [telegram, setTelegram] = useState("");
  const [instagram, setInstagram] = useState("");
  const [district, setDistrict] = useState(HERAT_DISTRICTS[1]);
  const [fullAddress, setFullAddress] = useState("");
  const [description, setDescription] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  if (!user) {
    return <div className="min-h-screen flex flex-col justify-center items-center px-4 py-8 bg-stone-50/90 select-none">
        <div className="w-full max-w-md space-y-4">
          
          {
      /* Top Navigation */
    }
          <div className="flex items-center justify-between">
            <Link
      to="/"
      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 hover:text-stone-950 text-xs font-bold shadow-xs transition active:scale-95 group"
    >
              <ArrowRight className="w-4 h-4 text-stone-600 group-hover:-translate-x-0.5 transition-transform" />
              <span>بازگشت به صفحه اصلی</span>
            </Link>

            <span className="text-xs font-extrabold text-stone-600 bg-stone-200/70 px-2.5 py-1 rounded-lg">
              املاک هرات
            </span>
          </div>

          {
      /* Authentication Barrier Card */
    }
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-stone-200 shadow-xl text-center space-y-5">
            
            <div className="w-16 h-16 bg-amber-100 border-2 border-amber-300 text-amber-900 rounded-3xl flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-8 h-8 text-amber-800" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-50 border border-amber-300 text-amber-900 rounded-full text-xs font-black">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                <span>احراز هویت الزامی است</span>
              </span>
              
              <h1 className="text-xl sm:text-2xl font-black text-stone-950 tracking-tight">
                ثبت دفتر رهنمای معاملات
              </h1>
              
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-medium">
                برای ثبت دفتر رهنمای معاملات و انتشار فایل‌های ملکی، ابتدا باید وارد حساب کاربری خود شوید یا حساب جدید ایجاد نمایید.
              </p>
            </div>

            {
      /* Features list */
    }
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-right space-y-2 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>ثبت و مدیریت مستقیم ملک‌ها در بازار آنلاین هرات</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>صفحه اختصاصی و آدرس عمومی دفتر برای متقاضیان</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>ارتباط مستقیم با خریداران از طریق واتساپ و تماس</span>
              </div>
            </div>

            {
      /* Action Buttons */
    }
            <div className="space-y-2.5 pt-2">
              <Link
      to="/login"
      className="w-full py-3 px-4 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl font-black text-xs sm:text-sm transition-all shadow-md shadow-amber-400/25 flex items-center justify-center gap-2 active:scale-[0.98]"
    >
                <LogIn className="w-4 h-4 text-stone-950" />
                <span>ورود به حساب کاربری</span>
              </Link>

              <Link
      to="/register?role=office_owner"
      className="w-full py-3 px-4 bg-white hover:bg-stone-50 text-stone-900 border-2 border-stone-300 hover:border-stone-400 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 active:scale-[0.98]"
    >
                <UserPlus className="w-4 h-4 text-stone-700" />
                <span>ثبت‌نام حساب جدید (مدیر دفتر)</span>
              </Link>
            </div>

          </div>

        </div>
      </div>;
  }
  if (user.role === "office_owner" && user.officeId) {
    return <div className="min-h-screen flex flex-col justify-center items-center px-4 py-8 bg-stone-50/90">
        <div className="w-full max-w-md space-y-4">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-stone-200 shadow-xl text-center space-y-5">
            <div className="w-14 h-14 bg-amber-400 text-stone-950 rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Building2 className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-stone-950">شما قبلاً دفتر ثبت کرده‌اید</h1>
            <p className="text-stone-600 text-xs sm:text-sm">
              دفتر رهنمای معاملات شما در سامانه ثبت است. برای مدیریت فایل‌های ملکی به پنل مدیریت دفتر مراجعه نمایید.
            </p>
            <button
      onClick={() => navigate("/dashboard/office")}
      className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl font-black text-xs sm:text-sm shadow-md"
    >
              ورود به پنل مدیریت دفتر
            </button>
          </div>
        </div>
      </div>;
  }
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result);
        showToast("\u0644\u0648\u06AF\u0648\u06CC \u062F\u0641\u062A\u0631 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06AF\u0631\u062F\u06CC\u062F.", "success");
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!officeName || !ownerName || !phone || !district || !fullAddress) {
      showToast("\u0644\u0637\u0641\u0627\u064B \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0636\u0631\u0648\u0631\u06CC \u062F\u0641\u062A\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.", "error");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiService.registerOffice({
        ownerId: user.id,
        officeName,
        ownerName,
        phone,
        whatsapp: whatsapp || phone,
        telegram,
        instagram,
        district,
        fullAddress,
        description: description || "\u062F\u0641\u062A\u0631 \u0631\u0633\u0645\u06CC \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u062F\u0631 \u0648\u0644\u0627\u06CC\u062A \u0647\u0631\u0627\u062A.",
        logoUrl: logoUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=300&q=80"
      });
      showToast("\u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F!", "success");
      setUser({ ...user, role: "office_owner", officeId: res.office.id });
      navigate("/dashboard/office");
    } catch (error) {
      showToast(error.message || "\u062E\u0637\u0627 \u062F\u0631 \u062B\u0628\u062A \u062F\u0641\u062A\u0631.", "error");
    } finally {
      setSubmitting(false);
    }
  };
  return <div className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 bg-stone-50/80">
      <div className="w-full max-w-3xl space-y-5 sm:space-y-6">
        
        {
    /* Back to Home Button */
  }
        <div className="flex items-center justify-between">
          <Link
    to="/"
    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 hover:text-stone-950 text-xs font-bold shadow-2xs transition active:scale-95 group"
  >
            <ArrowRight className="w-4 h-4 text-stone-600 group-hover:-translate-x-0.5 transition-transform" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-bold text-stone-600">
            <span>حساب متصل:</span>
            <span className="font-black text-stone-900 bg-stone-200/80 px-2.5 py-0.5 rounded-lg">{user.name}</span>
          </div>
        </div>
        
        {
    /* Header Title */
  }
        <div className="text-center space-y-1.5">
          <div className="w-14 h-14 bg-amber-400 text-stone-950 rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-amber-400/30">
            <Building2 className="w-7 h-7" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-stone-950">{DARI.navRegisterOffice}</h1>
          <p className="text-stone-600 text-xs sm:text-sm font-medium">
            مشخصات آژانس مسکن خود را ثبت کنید تا فایل‌های جایداد شما در هرات دیده شوند
          </p>
        </div>

        {
    /* Form Card */
  }
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-stone-200 shadow-xl space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-amber-600" />
                <span>نام دفتر رهنمای معاملات *</span>
              </label>
              <input
    type="text"
    placeholder="مثلاً: رهنمای معاملات مروارید هرات"
    value={officeName}
    onChange={(e) => setOfficeName(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-600" />
                <span>نام و تخلص مدیر دفتر *</span>
              </label>
              <input
    type="text"
    placeholder="مثلاً: حاج محمد اسماعیل هروی"
    value={ownerName}
    onChange={(e) => setOwnerName(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                <span>شماره تماس اصلی (موبایل) *</span>
              </label>
              <input
    type="tel"
    placeholder="0799001122"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    required
    dir="ltr"
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>شماره واتساپ کاری</span>
              </label>
              <input
    type="tel"
    placeholder="0799001122"
    value={whatsapp}
    onChange={(e) => setWhatsapp(e.target.value)}
    dir="ltr"
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>ناحیه دفتر در هرات *</span>
              </label>
              <select
    value={district}
    onChange={(e) => setDistrict(e.target.value)}
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition outline-none"
  >
                {HERAT_DISTRICTS.filter((d) => d !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627").map((d) => <option key={d} value={d}>
                    {d}
                  </option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>آدرس دقیق دفتر *</span>
              </label>
              <input
    type="text"
    placeholder="هرات، جاده ولایت، روبروی پارک ترقی"
    value={fullAddress}
    onChange={(e) => setFullAddress(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900">آیدی تلگرام (اختیاری)</label>
              <input
    type="text"
    placeholder="amlak_herat@"
    value={telegram}
    onChange={(e) => setTelegram(e.target.value)}
    dir="ltr"
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900">صفحه اینستاگرام (اختیاری)</label>
              <input
    type="text"
    placeholder="amlak_herat_office"
    value={instagram}
    onChange={(e) => setInstagram(e.target.value)}
    dir="ltr"
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none"
  />
            </div>

          </div>

          {
    /* Description */
  }
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-900 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-amber-600" />
              <span>درباره دفتر و سابقه فعالیت (اختیاری)</span>
            </label>
            <textarea
    rows={3}
    placeholder="توضیحات کوتاه درباره سابقه کاری، خدمات ویژه، مشاوره حقوقی و ملکی..."
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="w-full px-3.5 py-2.5 border-2 border-stone-300 hover:border-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 rounded-xl text-xs sm:text-sm font-semibold text-stone-900 bg-white transition placeholder:text-stone-400 outline-none resize-none"
  />
          </div>

          {
    /* Logo Upload */
  }
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-900">لوگو یا تصویر تابلوی دفتر</label>
            <div className="flex items-center gap-4">
              {logoUrl ? <img src={logoUrl} alt="Logo" loading="lazy" decoding="async" className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-sm" /> : <div className="w-16 h-16 rounded-2xl bg-stone-100 border-2 border-dashed border-stone-300 flex items-center justify-center text-stone-400">
                  <Building2 className="w-6 h-6" />
                </div>}
              <label className="cursor-pointer py-2 px-4 border-2 border-stone-300 hover:border-amber-400 hover:bg-stone-50 rounded-xl text-xs font-bold text-stone-800 transition flex items-center gap-2 shadow-2xs">
                <Upload className="w-4 h-4 text-stone-600" />
                <span>انتخاب فایل عکس</span>
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>
          </div>

          {
    /* Submit */
  }
          <div className="pt-2">
            <button
    type="submit"
    disabled={submitting}
    className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-stone-950 font-black rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-amber-400/30 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
  >
              <CheckCircle2 className="w-4 h-4 text-stone-950" />
              <span>{submitting ? "\u062F\u0631 \u062D\u0627\u0644 \u062B\u0628\u062A \u062F\u0641\u062A\u0631..." : "\u062B\u0628\u062A \u0646\u0647\u0627\u06CC\u06CC \u0648 \u0627\u06CC\u062C\u0627\u062F \u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A"}</span>
            </button>
          </div>

        </form>

      </div>
    </div>;
};
export {
  OfficeRegisterPage
};
