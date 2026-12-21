import { Users, Star, ShieldCheck, LineChart } from "lucide-react";

export default function TrustStrip() {
  return (
    <>
      {/* Trust & Credibility Strip (4 horizontal boxes) */}
      <section className="py-6 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded flex flex-col gap-1 hover:border-primary-brand/50 transition-colors shadow-sm">
            <Users className="w-5 h-5 text-secondary-brand mb-1" />
            <p className="font-bold text-secondary-brand">Kannada <span className="text-slate-800 text-sm font-normal">ಭಾಷೆಯಲ್ಲಿ</span></p>
            <p className="text-[10px] text-slate-500 leading-tight">Kannada ಭಾಷೆಯಲ್ಲಿ market education</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded flex flex-col gap-1 hover:border-primary-brand/50 transition-colors shadow-sm">
            <Star className="w-5 h-5 text-secondary-brand mb-1" />
            <p className="font-bold text-secondary-brand">BSE <span className="text-slate-800 text-sm font-normal">Enlistment No. 6804</span></p>
            <p className="text-[10px] text-slate-500 leading-tight">BSE Ltd. Research Analyst enlistment.</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded flex flex-col gap-1 hover:border-primary-brand/50 transition-colors shadow-sm">
            <ShieldCheck className="w-5 h-5 text-secondary-brand mb-1" />
            <p className="font-bold text-secondary-brand">SEBI <span className="text-slate-800 text-sm font-normal">Registered Research Analyst</span></p>
            <p className="text-[10px] text-slate-500 leading-tight">Reg. No. INH000023700</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded flex flex-col gap-1 hover:border-primary-brand/50 transition-colors shadow-sm">
            <LineChart className="w-5 h-5 text-secondary-brand mb-1" />
            <p className="font-bold text-secondary-brand">Disclaimer <span className="text-slate-800 text-sm font-normal">Educational Only</span></p>
            <p className="text-[10px] text-slate-500 leading-tight">SEBI registration ಎಂದರೆ SEBI ಅನುಮೋದನೆ ಅಥವಾ returns ನ guarantee ಅಲ್ಲ.</p>
          </div>
        </div>
      </section>
    </>
  );
}
