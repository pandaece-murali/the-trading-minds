import { Target, BookOpen, Brain, LineChart, ShieldCheck, MonitorPlay } from "lucide-react";

export default function LearnerTypes() {
  return (
    <section className="py-8 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-12 text-primary-brand">Who Is This For?</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {[
            { title: "Beginners", desc: "Stock market ಬಗ್ಗೆ ಕಲಿಯಲು ಬಯಸುವ beginners", icon: Target },
            { title: "Working Professionals", desc: "Market ಬಗ್ಗೆ curious ಆಗಿರುವ working professionals", icon: BookOpen },
            { title: "Business Owners", desc: "Stock market fundamentals ಕಲಿಯಲು ಬಯಸುವ business owners", icon: Brain },
            { title: "Students", desc: "ಮೂಲಭೂತ stock market education ಬಯಸುವ students", icon: LineChart },
            { title: "Not Sure Where to Start?", desc: "ಎಲ್ಲಿ start ಮಾಡಬೇಕು ಎಂದು ತಿಳಿಯದ ಯಾರಾದರೂ", icon: ShieldCheck },
            { title: "Requirements", desc: "ಯಾವುದೂ ಇಲ್ಲ. Learn ಮಾಡುವ interest ಸಾಕು.", icon: MonitorPlay }
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-accent-pink transition-colors group shadow-sm hover:shadow-md">
              <item.icon className="w-8 h-8 text-primary-brand mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold text-lg mb-2 text-primary-brand">{item.title}</h4>
              <p className="text-slate-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
