"use client";
import React from "react";
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "./ui/Card";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

interface Issue {
  id: string;
  title: string;
  description: string;
  type: "Cloud Security" | "Reteam Assessment" | "VAPT";
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
}

const IssueForm = () => {
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: "1",
      title: "S3 Bucket Public Access",
      description: "Critical S3 bucket found with public read access.",
      type: "Cloud Security",
      priority: "High",
      status: "Open",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Legacy API Endpoint Vulnerability",
      description: "Old API endpoint vulnerable to SQL injection.",
      type: "VAPT",
      priority: "High",
      status: "In Progress",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Weak Password Policy",
      description: "Password policy does not meet complexity requirements.",
      type: "Reteam Assessment",
      priority: "Medium",
      status: "Resolved",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newType, setNewType] = useState<Issue["type"]>("VAPT");
  const [newPriority, setNewPriority] = useState<Issue["priority"]>("Medium");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const newIssue: Issue = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      description: newDescription,
      type: newType,
      priority: newPriority,
      status: "Open",
      createdAt: new Date().toISOString(),
    };
    setIssues([newIssue, ...issues]);
    setIsCreateOpen(false);
    setNewTitle("");
    setNewDescription("");
  };
  return (
    <Card className="glass-card border-brand-blue/20 animate-in slide-in-from-top-4">
      <CardHeader>
        <CardTitle>Report New Security Issue</CardTitle>
        <CardDescription>Submit a new finding for remediation.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreateIssue} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Title</label>
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Issue Title"
                required
                className="bg-brand-dark/50 border-white/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Type</label>
              <select
                className="flex h-10 w-full rounded-md border border-white/10 bg-brand-dark/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                value={newType}
                onChange={(e) => setNewType(e.target.value as Issue["type"])}
              >
                <option value="Cloud Security">Cloud Security</option>
                <option value="Reteam Assessment">Reteam Assessment</option>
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
  );
};

export default IssueForm;
