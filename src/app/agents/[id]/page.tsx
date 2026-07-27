"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Bot, 
  ChevronLeft, 
  TrendingUp, 
  Activity, 
  Clock, 
  ShieldCheck, 
  Terminal, 
  AlertTriangle,
  Play,
  CheckCircle2,
  FileText
} from "lucide-react";

interface LogEntry {
  id: string;
  task: string;
  status: "completed" | "failed";
  duration: string;
  tokens: string;
  timestamp: string;
}

export default function AgentDetailPage() {
  const params = useParams();
  const agentId = params?.id as string || "coder-1";

  // Mock mapping for agent details
  const agentNames: Record<string, { name: string; role: string; model: string; accuracy: string; runs: number; active: string }> = {
    "coder-1": { name: "Coding Copilot", role: "Software Architect", model: "gpt-4o", accuracy: "98.4%", runs: 412, active: "Active" },
    "db-1": { name: "Database Analyzer", role: "Database Engineer", model: "claude-3-5-sonnet", accuracy: "99.1%", runs: 280, active: "Idle" },
    "scraper-1": { name: "Web Scraper Agent", role: "Web Data Harvester", model: "gemini-1.5-pro", accuracy: "92.5%", runs: 184, active: "Down" },
    "seo-1": { name: "SEO Optimizer", role: "Digital Marketer", model: "gpt-4o-mini", accuracy: "96.8%", runs: 95, active: "Active" }
  };

  const agent = agentNames[agentId] || { name: "Unknown Agent", role: "Specialist", model: "gpt-4o", accuracy: "95%", runs: 120, active: "Active" };

  // Simulated run history
  const [logs] = useState<LogEntry[]>([
    { id: "log-1", task: "Generate responsive navbar markup", status: "completed", duration: "1.4s", tokens: "4.8K", timestamp: "Today, 14:15" },
    { id: "log-2", task: "Debug typescript interface inheritance error", status: "completed", duration: "0.9s", tokens: "3.2K", timestamp: "Today, 12:40" },
    { id: "log-3", task: "Optimize bundle size with code splitting configurations", status: "completed", duration: "2.1s", tokens: "8.1K", timestamp: "Yesterday, 17:30" },
    { id: "log-4", task: "Scaffold PostgreSQL settings table schema", status: "completed", duration: "1.2s", tokens: "5.4K", timestamp: "Yesterday, 09:12" },
    { id: "log-5", task: "Audit third-party cookie security compliance", status: "failed", duration: "4.5s", tokens: "12.8K", timestamp: "2 days ago" }
  ]);

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleTestRun = async () => {
    setTesting(true);
    setTestResult(null);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setTesting(false);
    setTestResult("Test simulation completed successfully. Runtime latency: 1.2s. 0 code failures detected.");
  };

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-5xl mx-auto w-full animate-fade-in-up">
      {/* Header and Back Link */}
      <div className="flex flex-col gap-2">
        <Link href="/agents" className="flex items-center gap-1 text-xs text-zinc-500 hover:text-white transition-colors w-fit font-semibold">
          <ChevronLeft className="w-4 h-4" />
          Back to Directory
        </Link>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-space-950 border border-space-850 flex items-center justify-center p-2.5 text-cyber-cyan shadow-glow-cyan/5">
              <Bot className="w-full h-full" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                {agent.name}
              </h1>
              <p className="text-zinc-500 text-xs mt-0.5 font-mono uppercase tracking-wider">
                {agent.role} &bull; ENGINE: {agent.model}
              </p>
            </div>
          </div>

          <button
            onClick={handleTestRun}
            disabled={testing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {testing ? "Executing test..." : "Trigger Dry Run"}
          </button>
        </div>
      </div>

      {testResult && (
        <div className="glass-panel border-emerald-500/20 bg-emerald-500/5 p-4 rounded-xl flex items-center gap-2 text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          {testResult}
        </div>
      )}

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Runs count */}
        <div className="glass-panel p-4 rounded-xl flex flex-col justify-between gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 uppercase">Execution Cycles</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{agent.runs}</span>
            <span className="text-[10px] text-zinc-400">runs</span>
          </div>
        </div>

        {/* Accuracy */}
        <div className="glass-panel p-4 rounded-xl flex flex-col justify-between gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 uppercase">Task Accuracy</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{agent.accuracy}</span>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              99th pct
            </span>
          </div>
        </div>

        {/* Latency */}
        <div className="glass-panel p-4 rounded-xl flex flex-col justify-between gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 uppercase">Avg Latency</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">1.18s</span>
            <span className="text-[10px] text-zinc-400">per thread</span>
          </div>
        </div>

        {/* Security verification */}
        <div className="glass-panel p-4 rounded-xl flex flex-col justify-between gap-2">
          <span className="text-[10px] font-semibold text-zinc-500 uppercase">Security Check</span>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs mt-1">
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFIED SECURE</span>
          </div>
        </div>
      </div>

      {/* Execution logs list */}
      <div className="glass-panel rounded-2xl p-5 flex flex-col gap-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-space-850 pb-3">
          <Terminal className="w-4 h-4 text-zinc-400" />
          Execution Log History
        </h2>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs text-zinc-400 border-collapse">
            <thead>
              <tr className="border-b border-space-850 text-zinc-500 font-semibold">
                <th className="py-2.5 px-3">Log ID</th>
                <th className="py-2.5 px-3">Target Task</th>
                <th className="py-2.5 px-3">State</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">Token Cost</th>
                <th className="py-2.5 px-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-space-850/40 hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-[10px] text-zinc-500">{log.id}</td>
                  <td className="py-3 px-3 font-medium text-zinc-200">{log.task}</td>
                  <td className="py-3 px-3">
                    <span className={`
                      inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold border
                      ${log.status === "completed" 
                        ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/10" 
                        : "bg-error-red/5 text-error-red border-error-red/10"
                      }
                    `}>
                      {log.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-zinc-300">{log.duration}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-zinc-300">{log.tokens}</td>
                  <td className="py-3 px-3 text-right font-mono text-[10px] text-zinc-500">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
