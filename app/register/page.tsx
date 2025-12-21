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
import { Lock, Mail, User, Loader2, ArrowRight } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import apiClient from "@/lib/apiClient";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import Loading from "@/components/Loading";

export default function RegisterPage() {
  const { loading, isAuthenticated } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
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

    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      await apiClient.post("/api/auth/register", {
        name,
        email,
        password,
      });

      toast.success("User registered successfully");
      router.push("/login");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.error || "Registration failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center p-4 bg-network relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-dark/80 to-brand-dark pointer-events-none" />

      <Card className="w-full max-w-md relative z-10 glass-card border-white/10 shadow-2xl shadow-brand-purple/10">
        <CardHeader className="space-y-1 text-center pb-8">
          <div className="flex justify-center mb-6">
            <Image src={"/apnisec.svg"} width={120} height={24} alt="Logo" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-white">
            Create Account
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Join ApniSec to secure your digital assets
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="relative group">
                <User className="absolute left-3 top-3 h-4 w-4 text-zinc-500 group-focus-within:text-brand-purple transition-colors" />
                <Input
                  type="text"
                  placeholder="Full Name"
                  className="pl-10 bg-brand-dark/50 border-white/10 focus:border-brand-purple/50 focus:ring-brand-purple/20 text-white placeholder:text-zinc-600"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative group">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500 group-focus-within:text-brand-purple transition-colors" />
                <Input
                  type="email"
                  placeholder="name@company.com"
                  className="pl-10 bg-brand-dark/50 border-white/10 focus:border-brand-purple/50 focus:ring-brand-purple/20 text-white placeholder:text-zinc-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative group">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-500 group-focus-within:text-brand-purple transition-colors" />
                <Input
                  type="password"
                  placeholder="Password"
                  className="pl-10 bg-brand-dark/50 border-white/10 focus:border-brand-purple/50 focus:ring-brand-purple/20 text-white placeholder:text-zinc-600"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-6 pt-4">
            <Button
              type="submit"
              className="w-full h-11 text-base"
              variant="gradient"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Register <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
            <div className="text-center text-sm text-zinc-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-brand-blue hover:text-brand-purple transition-colors font-medium"
              >
                Sign In
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
