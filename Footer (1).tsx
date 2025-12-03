import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">CertifyAI</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">Contact</a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">API</a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/70">
            © 2024 CertifyAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
