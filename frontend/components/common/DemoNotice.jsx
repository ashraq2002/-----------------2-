import { useAuth } from "../../context/AuthContext";
import { ShieldCheck, Building2, UserCheck, Sparkles } from "lucide-react";
const DemoNotice = () => {
  const { user, demoSwitch, isLoading } = useAuth();
  return <div className="bg-slate-900 text-slate-100 border-b border-slate-800 text-xs py-2 px-4 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-slate-300">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
          <span>
            حالت ارزیابی و دمو آماده است — نقش فعلی شما:{" "}
            <strong className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              {user?.role === "admin" ? "\u0645\u062F\u06CC\u0631 \u06A9\u0644 \u0633\u06CC\u0633\u062A\u0645" : user?.role === "office_owner" ? "\u0635\u0627\u062D\u0628 \u062F\u0641\u062A\u0631 \u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A" : "\u062E\u0631\u06CC\u062F\u0627\u0631 / \u06A9\u0627\u0631\u0628\u0631 \u0639\u0627\u062F\u06CC"}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          <span className="text-slate-400 text-[11px] font-medium hidden sm:inline">سویچ نقش:</span>
          
          <button
    onClick={() => demoSwitch("user")}
    disabled={isLoading || user?.role === "user"}
    className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition font-medium text-[11px] ${user?.role === "user" ? "bg-emerald-600 text-white font-bold ring-1 ring-emerald-400" : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"}`}
  >
            <UserCheck className="w-3.5 h-3.5" />
            <span>کاربر عادی (خریدار)</span>
          </button>

          <button
    onClick={() => demoSwitch("office_owner")}
    disabled={isLoading || user?.role === "office_owner"}
    className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition font-medium text-[11px] ${user?.role === "office_owner" ? "bg-emerald-600 text-white font-bold ring-1 ring-emerald-400" : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"}`}
  >
            <Building2 className="w-3.5 h-3.5" />
            <span>صاحب رهنمای معاملات</span>
          </button>

          <button
    onClick={() => demoSwitch("admin")}
    disabled={isLoading || user?.role === "admin"}
    className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition font-medium text-[11px] ${user?.role === "admin" ? "bg-emerald-600 text-white font-bold ring-1 ring-emerald-400" : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"}`}
  >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>مدیر کل (Admin)</span>
          </button>
        </div>
      </div>
    </div>;
};
export {
  DemoNotice
};
