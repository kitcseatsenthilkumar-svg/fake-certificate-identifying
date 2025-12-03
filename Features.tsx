import { Shield, Search, Database, FileCheck, Zap, Lock } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "OCR Text Extraction",
    description: "Advanced optical character recognition extracts all text and details from uploaded certificates automatically.",
  },
  {
    icon: Database,
    title: "Database Verification",
    description: "Cross-reference certificate details against official institution databases for instant validation.",
  },
  {
    icon: Shield,
    title: "AI Forgery Detection",
    description: "Machine learning algorithms analyze fonts, seals, signatures, and layouts to detect manipulation.",
  },
  {
    icon: FileCheck,
    title: "Template Matching",
    description: "Compare uploaded certificates against verified templates from registered institutions.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get comprehensive verification results with authenticity scores in seconds, not days.",
  },
  {
    icon: Lock,
    title: "Secure Storage",
    description: "All verified certificates are securely stored with encryption for future reference.",
  },
];

export const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Verification Features
          </h2>
          <p className="text-lg text-muted-foreground">
            Our comprehensive suite of tools ensures thorough certificate authentication
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
