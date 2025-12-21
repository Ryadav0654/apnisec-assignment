"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus, Search, Trash2, Filter } from "lucide-react";
import apiClient from "@/lib/apiClient";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { getGreeting } from "@/utils/getGreeting";
import Loading from "@/components/Loading";

interface Issue {
  id: string;
  title: string;
  description: string;
  type: "Cloud Security" | "Redteam Assessment" | "VAPT";
  priority: "High" | "Medium" | "Low";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  createdAt: string;
}

export default function DashboardPage() {
  const { loading, user, isAuthenticated } = useAuth();
  const router = useRouter();

  const [issues, setIssues] = useState<Issue[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [filterType, setFilterType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newType, setNewType] = useState<Issue["type"]>("VAPT");
  const [newPriority, setNewPriority] = useState<Issue["priority"]>("Medium");

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, loading, router]);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      fetchIssue();
    }
  }, [filterType, searchQuery, loading, isAuthenticated]);

  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) return null;

  const handleCreateIssue = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTitle || !newDescription) {
      toast.error("All fields are required");
      return;
    }

    try {
      const { data } = await apiClient.post("/api/issues", {
        title: newTitle,
        description: newDescription,
        type: newType.toUpperCase().replace(" ", "_"),
        priority: newPriority,
      });

      setIssues((prev) => [data.data, ...prev]);
      toast.success("Issue created");

      setIsCreateOpen(false);
      setNewTitle("");
      setNewDescription("");
      setNewType("VAPT");
      setNewPriority("Medium");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.error || "Failed to create issue");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const fetchIssue = async () => {
    try {
      const { data } = await apiClient.get("/api/issues", {
        params: {
          type:
            filterType !== "All"
              ? filterType.toLowerCase().replace(" ", "-")
              : undefined,
          search: searchQuery || undefined,
        },
      });

      setIssues(data.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.error || "Failed to fetch issues");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const handleDeleteIssue = async (id: string) => {
    try {
      await apiClient.delete(`/api/issues/${id}`);
      setIssues((prev) => prev.filter((issue) => issue.id !== id));
      toast.success("Issue deleted");
    } catch (error) {
      toast.error("Failed to delete issue");
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: Issue["status"]) => {
    try {
      const { data } = await apiClient.put(`/api/issues/${id}`, {
        status: newStatus.toUpperCase().replace(" ", "_"),
      });

      setIssues((prev) =>
        prev.map((issue) => (issue.id === id ? data.data : issue))
      );

      toast.success("Status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const filteredIssues =
    filterType === "All"
      ? issues
      : issues.filter((issue) => issue.type === filterType);

  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 px-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Security Dashboard</h1>
          <p className="text-zinc-400">Overview of your security posture</p>
        </div>
        <Button
          variant="gradient"
          onClick={() => setIsCreateOpen(!isCreateOpen)}
        >
          <Plus className="mr-2 h-4 w-4" /> New Issue
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-dark/60 backdrop-blur-xl px-6 py-4 shadow-lg shadow-black/30">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-blue/20 blur-3xl" />

        <div className="relative flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-white">
            {greeting.text}
            {user?.email ? `, ${user.email.split("@")[0]}` : ""}{" "}
            <span className="ml-1">{greeting.emoji}</span>
          </h1>

          <p className="text-base text-zinc-400">
            Here’s an overview of your current security posture.
          </p>
        </div>
      </div>

      {isCreateOpen && (
        <Card className="glass-card border-brand-blue/20 animate-in slide-in-from-top-4">
          <CardHeader>
            <CardTitle>Report New Security Issue</CardTitle>
            <CardDescription>
              Submit a new finding for remediation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateIssue} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">
                    Title
                  </label>
                  <Input
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Issue Title"
                    required
                    className="bg-brand-dark/50 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">
                    Type
                  </label>
                  <select
                    className="flex h-10 w-full rounded-md border border-white/10 bg-brand-dark/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                    value={newType}
                    onChange={(e) =>
                      setNewType(e.target.value as Issue["type"])
                    }
                  >
                    <option value="Cloud Security">Cloud Security</option>
                    <option value="Redteam Assessment">
                      Redteam Assessment
                    </option>
                    <option value="VAPT">VAPT</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">
                  Description
                </label>
                <textarea
                  className="flex min-h-20 w-full rounded-md border border-white/10 bg-brand-dark/50 px-3 py-2 text-sm ring-offset-background placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Detailed description of the issue..."
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">
                  Priority
                </label>
                <div className="flex gap-4">
                  {["Low", "Medium", "High"].map((p) => (
                    <label
                      key={p}
                      className="flex items-center gap-2 cursor-pointer text-zinc-300 hover:text-white"
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={p}
                        checked={newPriority === p}
                        onChange={() => setNewPriority(p as Issue["priority"])}
                        className="text-brand-blue focus:ring-brand-blue"
                      />
                      <span
                        className={
                          p === "High"
                            ? "text-red-400"
                            : p === "Medium"
                            ? "text-yellow-400"
                            : "text-green-400"
                        }
                      >
                        {p}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsCreateOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="gradient">
                  Submit Issue
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card border-white/5 bg-brand-blue/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">
              Total Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{issues.length}</div>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/5 bg-brand-red/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">
              Critical Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">
              {
                issues.filter(
                  (i) => i.priority === "High" && i.status !== "RESOLVED"
                ).length
              }
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/5 bg-brand-green/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">
              Resolved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-brand-green">
              {issues.filter((i) => i.status === "RESOLVED").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-white/10">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Active Issues</CardTitle>
            <CardDescription>
              Manage and track security findings
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-brand-dark/50 border border-white/10 rounded px-2 text-sm text-white py-2"
              >
                <option>All</option>
                <option>Cloud Security</option>
                <option>Redteam Assessment</option>
                <option>VAPT</option>
              </select>
            </div>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
              <Input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-50 bg-brand-dark/50 border-white/10 h-9"
              />
            </div>
            <Button variant="outline" size="icon" className="h-9 w-9">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-white/10 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/5 text-zinc-400 font-medium">
                <tr>
                  <th className="px-4 py-3">Issue</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredIssues.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-zinc-500"
                    >
                      No issues found.
                    </td>
                  </tr>
                ) : (
                  filteredIssues.map((issue) => (
                    <tr
                      key={issue.id}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium text-white">
                          {issue.title}
                        </div>
                        <div className="text-xs text-zinc-500 truncate max-w-75">
                          {issue.description}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className="border-white/10 text-zinc-300"
                        >
                          {issue.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            issue.priority === "High"
                              ? "destructive"
                              : issue.priority === "Medium"
                              ? "secondary"
                              : "default"
                          }
                          className={
                            issue.priority === "High"
                              ? "bg-red-500/10 text-red-400 border-red-500/20"
                              : issue.priority === "Medium"
                              ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                              : "bg-green-500/10 text-green-400 border-green-500/20"
                          }
                        >
                          {issue.priority}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          className="bg-transparent text-xs border border-white/10 rounded px-2 py-1 focus:border-brand-blue outline-none text-zinc-300"
                          value={issue.status}
                          onChange={(e) =>
                            handleStatusUpdate(
                              issue.id,
                              e.target.value as Issue["status"]
                            )
                          }
                        >
                          <option value="OPEN" className="bg-brand-dark">
                            Open
                          </option>
                          <option value="IN_PROGRESS" className="bg-brand-dark">
                            In Progress
                          </option>
                          <option value="RESOLVED" className="bg-brand-dark">
                            Resolved
                          </option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-zinc-400 hover:text-red-400 hover:bg-red-500/10"
                          onClick={() => handleDeleteIssue(issue.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
