import { Upload, Scan, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Certificate",
    description: "Upload your certificate image or PDF document. We support JPEG, PNG, WebP, and PDF formats.",
  },
  {
    icon: Scan,
    step: "02",
    title: "AI Analysis",
    description: "Our AI extracts text using OCR and analyzes the document for signs of tampering or forgery.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Get Results",
    description: "Receive a detailed verification report with authenticity score and extracted information.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Verify in Three Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our streamlined process makes certificate verification quick and easy.
          </p>
        </div>

        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-primary/20 via-accent/40 to-success/20" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Step number */}
                  <div className="relative z-10 mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-card border-2 border-border shadow-medium flex items-center justify-center">
                      <Icon className="w-9 h-9 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-accent text-accent-foreground text-sm font-bold flex items-center justify-center shadow-soft">
                      {item.step}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
