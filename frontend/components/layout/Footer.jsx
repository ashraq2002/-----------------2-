import { Link } from "react-router-dom";
import { DARI, HERAT_DISTRICTS } from "../../i18n/dari";
import { Building2, Phone, MapPin, Mail, Shield } from "lucide-react";
const Footer = () => {
  return <footer className="bg-white text-stone-600 border-t border-stone-200/80 pt-10 pb-8 text-xs">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-stone-200">
          
          {
    /* Brand Col */
  }
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-stone-950 font-bold shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-base font-black text-stone-900">{DARI.appName}</span>
            </div>
            <p className="text-stone-500 text-xs leading-relaxed">
              پلتفرم تخصصی املاک هرات. بستر شفاف خرید، فروش، کرایه و گروی مسکن با ارتباط مستقیم دفاتر معتبر.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-900 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 w-fit font-medium">
              <Shield className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>دفاتر رسمی و تاییدشده</span>
            </div>
          </div>

          {
    /* Districts Cloud */
  }
          <div>
            <h4 className="text-stone-900 font-bold text-xs uppercase tracking-wider mb-3 text-amber-800 flex items-center gap-1.5">
              <span>[ نواحی هرات ]</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {HERAT_DISTRICTS.slice(1, 9).map((district) => <Link
    key={district}
    to={`/properties?district=${encodeURIComponent(district)}`}
    className="px-2.5 py-1 bg-stone-100 hover:bg-amber-400 hover:text-stone-950 text-stone-700 rounded-md text-[11px] font-medium border border-stone-200/80 transition"
  >
                  {district.replace(/\s*\(.*?\)\s*/g, "")}
                </Link>)}
            </div>
          </div>

          {
    /* Quick Platform Links */
  }
          <div>
            <h4 className="text-stone-900 font-bold text-xs uppercase tracking-wider mb-3 text-amber-800 flex items-center gap-1.5">
              <span>[ دسترسی سریع ]</span>
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/properties?purpose=sale" className="hover:text-amber-700 transition text-stone-600">
                  خرید و فروش ملک
                </Link>
              </li>
              <li>
                <Link to="/properties?purpose=rent" className="hover:text-amber-700 transition text-stone-600">
                  املاک کرایی
                </Link>
              </li>
              <li>
                <Link to="/properties?purpose=mortgage" className="hover:text-amber-700 transition text-stone-600">
                  املاک گروی (رهنی)
                </Link>
              </li>
              <li>
                <Link to="/offices" className="hover:text-amber-700 transition text-stone-600">
                  دفاتر رهنمای معاملات
                </Link>
              </li>
              <li>
                <Link to="/register-office" className="hover:text-amber-700 transition text-stone-600">
                  ثبت دفتر جدید
                </Link>
              </li>
            </ul>
          </div>

          {
    /* Contact Col */
  }
          <div>
            <h4 className="text-stone-900 font-bold text-xs uppercase tracking-wider mb-3 text-amber-800 flex items-center gap-1.5">
              <span>[ پشتیبانی ]</span>
            </h4>
            <div className="space-y-2 text-xs text-stone-600 font-medium">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-tight">هرات، شهر نو، جاده ولایت</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span dir="ltr" className="text-right">0799001122 / 0788223344</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>info@amlakherat.af</span>
              </div>
            </div>
          </div>

        </div>

        {
    /* Bottom Bar */
  }
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-2 text-center">
          <p>{DARI.footerNotice}</p>
          <p dir="ltr" className="font-mono text-stone-400">
            Herat Real Estate Platform © 2026
          </p>
        </div>

      </div>
    </footer>;
};
export {
  Footer
};
