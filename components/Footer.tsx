import Link from "next/link";
import { Shield, Award, CheckCircle } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center">
              <Image src="/apnisec.svg" width={120} height={24} alt="Logo" />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Securing the digital frontier with advanced cybersecurity solutions,
              aligned with global security standards.
            </p>

            <div className="flex gap-3">
              {/* Social icons later */}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-200">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><Link href="#" className="transition-colors hover:text-white">Penetration Testing</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Cloud Security</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Red Teaming</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Virtual CISO</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-200">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><Link href="#" className="transition-colors hover:text-white">About Us</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Careers</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link href="#" className="transition-colors hover:text-white">Blog</Link></li>
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-200">
              Certifications
            </h3>

            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
                <Award className="h-3.5 w-3.5 text-brand-blue" />
                AICPA Certified
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
                <CheckCircle className="h-3.5 w-3.5 text-brand-green" />
                ISO 27001
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
                <Shield className="h-3.5 w-3.5 text-brand-purple" />
                GDPR Compliant
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} ApniSec. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
