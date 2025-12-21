"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={cn(
        "sticky top-4 z-50 px-4 transition-transform duration-300",
        hidden && "-translate-y-32"
      )}
    >
      <div className="mx-auto max-w-6xl rounded-full p-[1.5px] bg-linear-to-r from-red-500/40 via-purple-500/40 to-blue-500/40 animate-gradient">
        <div className="rounded-full bg-brand-dark/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          <div className="flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center">
              <Image src="/apnisec.svg" width={110} height={24} alt="Logo" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/#services"
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="/#contact"
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Contact
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Button
                    variant="outline"
                    onClick={logout}
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link href="/login">
                  <Button variant="gradient">Login</Button>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden px-6 pb-6 pt-4 flex flex-col gap-4 rounded-b-3xl bg-brand-dark/90 backdrop-blur-xl border-t border-white/10">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/#services"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="/#contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Contact
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full border-red-500/50 text-red-400"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="gradient" className="w-full">
                    Login
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
