import { useState } from "react";
import { useToast } from "../context/ToastContext";
import { Phone, MapPin, Send, MessageCircle } from "lucide-react";
const ContactPage = () => {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      showToast("\u067E\u06CC\u0627\u0645 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0628\u0647 \u0645\u0631\u06A9\u0632 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0631\u0633\u0627\u0644 \u06AF\u0631\u062F\u06CC\u062F.", "success");
      setName("");
      setPhone("");
      setMessage("");
      setSubmitting(false);
    }, 600);
  };
  return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-10">
      
      <div className="text-center space-y-2 max-w-2xl mx-auto px-2">
        <h1 className="text-xl sm:text-3xl font-black text-slate-900 leading-snug">
          ارتباط با پشتیبانی املاک هرات
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
          جهت مشاوره، ثبت دفتر رهنمای معاملات، یا گزارش تخلف با ما در تماس باشید
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
        
        {
    /* Contact info cards */
  }
        <div className="space-y-3 sm:space-y-4">
          
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
            <div className="p-2.5 sm:p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">آدرس دفتر مرکزی</h3>
              <p className="text-slate-600 text-[11px] sm:text-xs mt-1 leading-relaxed">
                افغانستان، ولایت هرات، شهر نو، جاده ولایت، برج تجارتی هرات، طبقه ۳
              </p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
            <div className="p-2.5 sm:p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">شماره‌های تماس</h3>
              <p className="text-slate-600 text-[11px] sm:text-xs mt-1 font-mono" dir="ltr">
                0799 00 11 22 <br /> 0788 22 33 44
              </p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
            <div className="p-2.5 sm:p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm">واتساپ پشتیبانی</h3>
              <p className="text-slate-600 text-[11px] sm:text-xs mt-1 font-mono" dir="ltr">
                +93 799 001 122
              </p>
            </div>
          </div>

        </div>

        {
    /* Form */
  }
        <div className="lg:col-span-2 bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-2.5 sm:pb-3">
            ارسال پیام مستقیم
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">نام کامل *</label>
                <input
    type="text"
    placeholder="نام شما"
    value={name}
    onChange={(e) => setName(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">شماره تماس / واتساپ *</label>
                <input
    type="tel"
    placeholder="0799001122"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    required
    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">متن پیام یا درخواست شما *</label>
              <textarea
    placeholder="توضیحات پیام..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    required
    rows={4}
    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
  />
            </div>

            <button
    type="submit"
    disabled={submitting}
    className="w-full sm:w-auto py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
  >
              <Send className="w-4 h-4" />
              <span>{submitting ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644..." : "\u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645"}</span>
            </button>
          </form>
        </div>

      </div>

    </div>;
};
export {
  ContactPage
};
