"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import Link from "next/link";
import { Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import Loading from "@/components/Loading";

export default function LoginPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated) {
        router.push("/dashboard");
      }
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return <Loading />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      await login(email, password);
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.error || "Invalid credentials");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center bg-brand-dark px-4">
      <div className="absolute inset-0 bg-network opacity-20" />
      <div className="absolute inset-0 bg-linear-to-b from-brand-dark/60 via-brand-dark/80 to-brand-dark" />
      <div className="absolute left-1/2 top-1/2 h-105 w-105 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/20 blur-[140px]" />

      <Card className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-brand-dark/70 backdrop-blur-xl shadow-2xl shadow-black/40">
        <CardHeader className="space-y-2 pb-8 text-center">
          <div className="mx-auto mb-4 flex  items-center justify-center ">
            <Image src="/apnisec.svg" width={110} height={24} alt="ApniSec" />
          </div>

          <CardTitle className="text-2xl font-semibold text-white">
            Welcome back
          </CardTitle>

          <CardDescription className="text-sm text-zinc-400">
            Sign in to access your secure dashboard
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-zinc-500" />
              <Input
                type="email"
                placeholder="name@company.com"
                className="h-11 pl-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-brand-blue/50 focus:ring-brand-blue/20"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-zinc-500" />
              <Input
                type="password"
                placeholder="Password"
                className="h-11 pl-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus:border-brand-blue/50 focus:ring-brand-blue/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-6 pt-4">
            <Button
              type="submit"
              variant="gradient"
              disabled={isLoading}
              className="h-11 w-full text-base shadow-lg shadow-brand-blue/30"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-center text-sm text-zinc-500">
              Don’t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-brand-blue transition-colors hover:text-brand-purple"
              >
                Register
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
