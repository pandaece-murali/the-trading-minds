import { Calendar, Clock, Video, BookOpen } from "lucide-react";
import RazorpayButton from "../ui/RazorpayButton";
import HeroVideo from "../ui/HeroVideo";

export default function Hero() {
  return (
    <section className="relative pt-12 pb-16 px-4 bg-white">
      {/* Top Titles */}
      <div className="max-w-6xl mx-auto text-center mb-10">
        <p className="text-secondary-brand font-medium mb-4">
          SEBI Reg. No. INH000023700<br />
          ಇದು Educational webinar ಮಾತ್ರ. Investment advice ಅಲ್ಲ.<br />
          Educational purposes ಮಾತ್ರ. Securities market investments market risks ಗೆ subject. Returns ನ guarantee ಇಲ್ಲ. Past performance future results ನ indication ಅಲ್ಲ.
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-tight text-primary-brand">
          <span className="border-b-2 border-primary-brand pb-1">Stock market</span> ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?<br className="hidden md:block" /> ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲೇ ಕಲಿಯಿರಿ.
        </h1>
        <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
          Beginners ಗಾಗಿ simple ಮತ್ತು practical stock market education — Kannada & English ನಲ್ಲಿ.
        </p>
      </div>

      {/* 2-Column Hero */}
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">

        {/* Left Video Element */}
        <HeroVideo />

        {/* Right Details */}
        <div className="flex flex-col justify-center">
          <h3 className="text-center md:text-left text-lg font-semibold mb-6 text-primary-brand">
            Learn stock market basics through <span className="text-secondary-brand">simple education.</span>
          </h3>

          {/* Details Box */}
          <div className="border border-slate-200 rounded-3xl p-6 mb-6 bg-slate-50 relative shadow-sm">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-50 px-4 text-xs text-slate-500 border border-slate-200 rounded-full">
              Webinar Details · Fee: ₹99
            </div>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm mt-2">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-secondary-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs">Date:</p>
                  <p className="font-semibold text-slate-900">10, 11, 12 January 2027</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-secondary-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs">Time:</p>
                  <p className="font-semibold text-slate-900">7:30 PM IST (Additional Day 3 session: 9:00 AM IST)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Video className="w-5 h-5 text-secondary-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs">Platform:</p>
                  <p className="font-semibold text-slate-900">Zoom</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-secondary-brand shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs">Language:</p>
                  <p className="font-semibold text-slate-900">Kannada & English</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 flex justify-center">
            <RazorpayButton text="Register for the Webinar" />
          </div>
        </div>
      </div>
    </section>
  );
}
