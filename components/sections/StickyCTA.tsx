import RazorpayButton from "../ui/RazorpayButton";

export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-2 sm:px-4 sm:py-2 bg-white/90 backdrop-blur-md border-t border-slate-200 z-50 transform translate-y-0 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
        <div>
          <p className="font-bold text-slate-900">3-Day Educational Webinar — Kannada &amp; English · Fee: ₹99</p>
          <p className="text-xs text-slate-500">SEBI Reg. No. INH000023700 | Educational purposes ಮಾತ್ರ. Securities market investments market risks ಗೆ subject. Returns ನ guarantee ಇಲ್ಲ. Past performance future results ನ indication ಅಲ್ಲ.</p>
        </div>
        <div className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-lg p-1 flex justify-center shrink-0 [&_a]:!w-auto [&_a]:whitespace-nowrap [&_span]:whitespace-nowrap [&_span]:text-sm">
          <RazorpayButton text="Register for the Webinar — ₹99" />
        </div>
      </div>
    </div>
  );
}
