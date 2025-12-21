import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { StatItem } from "@/components/StatItem";
import {
  Shield,
  Cloud,
  Eye,
  Lock,
  Server,
  Users,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-brand-dark">
      <Navbar />
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 bg-network opacity-[0.15]" />
        <div className="absolute inset-0 bg-linear-to-b from-brand-dark/40 via-brand-dark/70 to-brand-dark" />
        <div className="absolute left-1/2 top-[45%] h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/20 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="mb-8 inline-flex items-center rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-1.5 text-sm text-brand-blue backdrop-blur">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-brand-blue" />
            OWASP • NIST • SANS Aligned
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-6xl">
            Defend Against,{" "}
            <span className="text-brand-blue">Cyber Threats</span>
            <p className="mt-3">Before They Strike</p>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            Elevate your security posture with elite penetration testing,
            continuous monitoring, and real-world attack simulations.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button
                size="lg"
                variant="gradient"
                className="h-12 px-8 shadow-xl shadow-brand-blue/30"
              >
                Get Quote
              </Button>
            </Link>

            <Link href="#services">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 border-white/15 bg-white/5 hover:bg-white/10"
              >
                Download Free Report
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/5 bg-brand-charcoal py-16 md:py-20">
        <div className="absolute inset-0 bg-network-dots opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-y-0 md:divide-x">
            <StatItem value="849M+" label="Lines of Code Reviewed" />
            <StatItem value="3Bn+" label="Records Scraped" />
            <StatItem value="99.99%" label="Threat Mitigation" />
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative overflow-hidden bg-brand-dark py-24 md:py-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-brand-blue/10 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-5 text-3xl font-bold md:text-5xl">
              Elite Security Services
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-zinc-400">
              Comprehensive protection across your cloud, applications, and
              infrastructure.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              title="Dark Eye Watcher"
              description="Proactive dark web monitoring to detect leaked credentials before exploitation."
              icon={Eye}
            />
            <ServiceCard
              title="Cloud Security"
              description="Security assessment and monitoring for AWS, Azure, and GCP environments."
              icon={Cloud}
            />
            <ServiceCard
              title="Red Team Assessment"
              description="Real-world attack simulations to validate detection and response."
              icon={Users}
            />
            <ServiceCard
              title="End-to-End VAPT"
              description="Comprehensive vulnerability assessments for web, mobile, and networks."
              icon={Shield}
            />
            <ServiceCard
              title="Virtual CISO"
              description="Executive-level security leadership without full-time overhead."
              icon={Lock}
            />
            <ServiceCard
              title="Infrastructure Audit"
              description="Deep architectural review to uncover hidden security gaps."
              icon={Server}
            />
          </div>
        </div>
      </section>

      {/* <section className="mx-auto max-w-9xl px-6 py-24 md:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-r from-brand-blue/20 to-brand-purple/20 p-10 text-center backdrop-blur-sm md:p-20">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-blue/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-purple/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              Ready to Secure Your Business?
            </h2>

            <p className="mb-10 text-lg text-zinc-300 md:text-xl">
              Join hundreds of companies that trust ApniSec for proactive,
              battle-tested cybersecurity.
            </p>

            <Link href="/register">
              <Button
                size="lg"
                variant="gradient"
                className="h-14 px-10 text-lg shadow-xl shadow-brand-blue/20"
              >
                Start Your Assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section> */}
      <section className="py-20 container mx-auto px-16">
        <div className="rounded-3xl bg-linear-to-r from-brand-blue/20 to-brand-purple/20 border border-white/10 p-8 md:p-24 text-center relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-96 w-96 rounded-full bg-brand-purple/20 blur-3xl"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Ready to Secure Your Business?
            </h2>
            <p className="text-zinc-300 text-xl mb-12">
              Join hundreds of companies that trust ApniSec with their
              cybersecurity needs. Get a comprehensive security assessment
              today.
            </p>
            <Link href="/register">
              <Button
                size="lg"
                variant="gradient"
                className="text-lg px-10 h-14 shadow-xl shadow-brand-blue/20"
              >
                Start Your Assessment <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
