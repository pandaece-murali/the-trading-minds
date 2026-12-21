import { Check } from "lucide-react";
import RazorpayButton from "../ui/RazorpayButton";

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-8 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-primary-brand">Curriculum</h3>
          <p className="text-xl text-slate-600">3 Days of Simple &amp; Practical Stock Market Education</p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto before:-translate-x-px md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-yellow-500/30 before:to-transparent">

          {/* Day 1 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-orange text-slate-900 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
              1
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-slate-50 border border-primary-brand rounded-2xl shadow-sm hover:border-accent-pink hover:shadow-md transition-all">
              <div className="text-secondary-brand text-sm font-bold mb-2 tracking-wider uppercase">Day 1 — 10 January, 7:30 PM</div>
              <h4 className="text-xl font-bold mb-4 text-primary-brand">Market Basics</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Stock market ಹೇಗೆ work ಮಾಡುತ್ತದೆ</li>
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Key terms simple language ನಲ್ಲಿ</li>
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Prices ಏಕೆ move ಆಗುತ್ತವೆ: demand &amp; supply</li>
              </ul>
            </div>
          </div>

          {/* Day 2 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-orange text-slate-900 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
              2
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-slate-50 border border-primary-brand rounded-2xl shadow-sm hover:border-accent-pink hover:shadow-md transition-all">
              <div className="text-secondary-brand text-sm font-bold mb-2 tracking-wider uppercase">Day 2 — 11 January, 7:30 PM</div>
              <h4 className="text-xl font-bold mb-4 text-primary-brand">Charts &amp; Risk Basics</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Candlesticks ಮತ್ತು charts ಪರಿಚಯ</li>
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Demand/supply zones, RSI, moving averages (educational overview)</li>
                <li className="flex gap-2 text-slate-700"><Check className="w-5 h-5 text-secondary-brand shrink-0" /> Risk management ಮತ್ತು stop-loss ಪರಿಕಲ್ಪನೆ</li>
              </ul>
            </div>
          </div>

          {/* Day 3 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent-orange text-slate-900 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
              3
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-slate-50 border border-primary-brand rounded-2xl shadow-sm hover:border-accent-pink hover:shadow-md transition-all">
              <div className="text-secondary-brand text-sm font-bold mb-2 tracking-wider uppercase">Day 3 — 12 January</div>
              <h4 className="text-xl font-bold mb-4 text-primary-brand">Chart Reading &amp; Mindset</h4>

              <div className="mb-4">
                <p className="font-semibold text-slate-900 mb-2">Session 1 (9:00 AM)</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2 text-slate-700"><Check className="w-4 h-4 text-secondary-brand shrink-0 mt-0.5" /> ಹಳೆಯ examples ಬಳಸಿ chart-reading walkthrough ಮತ್ತು Q&amp;A</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-primary-brand/30">
                <p className="font-semibold text-slate-900 mb-2">Session 2 (7:30 PM)</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2 text-slate-700"><Check className="w-4 h-4 text-secondary-brand shrink-0 mt-0.5" /> Trading psychology</li>
                  <li className="flex gap-2 text-slate-700"><Check className="w-4 h-4 text-secondary-brand shrink-0 mt-0.5" /> Fear &amp; Greed ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು</li>
                  <li className="flex gap-2 text-slate-700"><Check className="w-4 h-4 text-secondary-brand shrink-0 mt-0.5" /> Learning roadmap</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-8"><span className="text-slate-900 font-semibold">Requirements:</span> ಯಾವುದೂ ಇಲ್ಲ. Learn ಮಾಡುವ interest ಸಾಕು.<br />All examples are for education only. They are not buy/sell recommendations.<br />Educational purposes ಮಾತ್ರ. Securities market investments market risks ಗೆ subject. Returns ನ guarantee ಇಲ್ಲ. Past performance future results ನ indication ಅಲ್ಲ.</p>
          <div className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 flex justify-center">
            <RazorpayButton text="Register for the Webinar — ₹99" />
          </div>
        </div>
      </div>
    </section>
  );
}
