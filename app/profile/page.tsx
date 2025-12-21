"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { User, Mail, Shield } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import Loading from "@/components/Loading";

export default function ProfilePage() {
  const { isAuthenticated, loading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
      }
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">User Profile</h1>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-r from-cyber-green/20 to-cyber-blue/20" />

          <CardHeader className="relative pt-16 pb-8 text-center">
            <div className="mx-auto w-24 h-24 rounded-full bg-zinc-900 border-4 border-cyber-green flex items-center justify-center mb-4">
              <Image
                src={
                  user?.avatar ||
                  "https://api.dicebear.com/7.x/identicon/png?seed=default"
                }
                width={100}
                height={100}
                alt="avatar"
              />
            </div>
            <CardTitle className="text-2xl">{user?.name}</CardTitle>
            <p className="text-zinc-400">Security Analyst</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  value={user?.name}
                  readOnly
                  className="pl-10 bg-zinc-900/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                <Input
                  value={user?.email}
                  readOnly
                  className="pl-10 bg-zinc-900/50"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Shield className="h-4 w-4 text-cyber-green" />
                Security Status
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                  <p className="text-sm text-zinc-400">2FA Status</p>
                  <p className="text-green-400 font-medium">Enabled</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                  <p className="text-sm text-zinc-400">Last Login</p>
                  <p className="text-white font-medium">Just now</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                variant="outline"
                onClick={() => router.push("/dashboard")}
              >
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
