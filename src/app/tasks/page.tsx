"use client";

import React, { useState } from "react";
import { 
  Terminal, 
  Search, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ChevronDown, 
  ChevronUp,
  Cpu,
  Layers,
  Database
} from "lucide-react";

interface JobTask {
  id: string;
  name: string;
  agent: string;
  status: "completed" | "failed" | "running";
  startTime: string;
  duration: string;
  cost: string;
  logs: string[];
}

export default function TasksPage() {
  const initialJobs: JobTask[] = [
    {
      id: "job-008",
      name: "Generate responsive navbar markup",
      agent: "Coding Copilot",
      status: "completed",
      startTime: "2026-07-27T14:15:00Z",
      duration: "1.4s",
      cost: "$0.0072",
      logs: [
        "Initializing GPT-4o thread context...",
        "Prompt loaded. Processing token constraints...",
        "Resolving structural styles: glassmorphism utilities.",
        "Generating clean TSX component with Lucide imports.",
        "Component code generated (182 lines). Output verified.",
        "Process exit code: 0."
      ]
    },
    {
      id: "job-007",
      name: "Optimize query plan index on users",
      agent: "Database Analyzer",
      status: "completed",
      startTime: "2026-07-27T12:40:00Z",
      duration: "0.9s",
      cost: "$0.0024",
      logs: [
        "Connecting to PostgreSQL sandbox instance...",
        "Executing EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = $1...",
        "Identifying sequential scan bottle-neck on email index search.",
        "Compiling refactored command: CREATE UNIQUE INDEX CONCURRENTLY idx_users_email...",
        "Query successfully optimized. Latency reduced by 85%.",
        "Process exit code: 0."
      ]
    },
    {
      id: "job-006",
      name: "Crawl documentation schemas on target site",
      agent: "Web Scraper Agent",
      status: "failed",
      startTime: "2026-07-27T09:12:00Z",
      duration: "4.5s",
      cost: "$0.0185",
      logs: [
        "Initializing scraper cluster configuration...",
        "Target URL reached: https://docs.example.com/api-spec",
        "Error: Connection timed out after 4000ms.",
        "Retrying socket allocation (Attempt 2)...",
        "Error: Forbidden (403) status returned on fetch.",
        "User agent request blocked by proxy filter.",
        "Process exit code: 1."
      ]
    },
    {
      id: "job-005",
      name: "Parse XML reports for analytical tables",
      agent: "Database Analyzer",
      status: "running",
      startTime: "2026-07-27T14:26:00Z",
      duration: "Active",
      cost: "$0.0041",
      logs: [
        "Reading raw input XML payload (size: 420KB)...",
        "Initializing regex parse compiler...",
        "Streaming nodes: mapping attributes to JSON structures...",
        "Buffering records... 2410/5000 mapped."
      ]
    }
  ];

  const [jobs, setJobs] = useState<JobTask[]>(initialJobs);
  const [filter, setFilter] = useState<"all" | "completed" | "failed" | "running">("all");
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedJob((prev) => (prev === id ? null : id));
  };

  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    return job.status === filter;
  });

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-6xl w-full animate-fade-in-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <Terminal className="w-8 h-8 text-cyber-cyan" />
            Task Monitor
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Audit ongoing processes, inspect task logs, and monitor token consumption costs.
          </p>
        </div>
      </div>

      {/* Filter tab bar */}
      <div className="flex flex-wrap gap-2 border-b border-space-850 pb-1">
        {(["all", "completed", "failed", "running"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`
              px-4 py-2 text-xs font-semibold rounded-lg capitalize border border-transparent transition-all
              ${filter === tab 
                ? "bg-white/5 border-white/10 text-white shadow-glass-sm" 
                : "text-zinc-500 hover:text-zinc-300"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Task logs table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs text-zinc-400 border-collapse">
            <thead>
              <tr className="border-b border-space-850 text-zinc-500 font-semibold bg-space-950/20">
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Worker Agent</th>
                <th className="py-3 px-4">Target Job Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Token Cost</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => {
                const isExpanded = expandedJob === job.id;
                return (
                  <React.Fragment key={job.id}>
                    {/* Row item */}
                    <tr 
                      onClick={() => toggleExpand(job.id)}
                      className="border-b border-space-850/40 hover:bg-white/5 transition-colors cursor-pointer select-none"
                    >
                      <td className="py-3.5 px-4 font-mono text-[10px] text-zinc-500">{job.id}</td>
                      <td className="py-3.5 px-4 font-bold text-zinc-300">{job.agent}</td>
                      <td className="py-3.5 px-4 font-medium text-zinc-200">{job.name}</td>
                      <td className="py-3.5 px-4">
                        <span className={`
                          inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold border
                          ${job.status === "completed" ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20" :
                            job.status === "failed" ? "bg-error-red/5 text-error-red border-error-red/20" :
                            "bg-amber-400/5 text-amber-400 border-amber-400/20 animate-pulse"
                          }
                        `}>
                          {job.status === "running" && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />}
                          {job.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-300">{job.duration}</td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-300">{job.cost}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button className="text-zinc-500 hover:text-white p-1 rounded-lg">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>

                    {/* Collapsible log console */}
                    {isExpanded && (
                      <tr>
                        <td colSpan={7} className="py-4 px-6 bg-space-950/80 border-b border-space-850">
                          <div className="flex flex-col gap-2.5">
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                              <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
                              Console Logs Stream
                            </span>
                            <div className="bg-black/40 border border-space-800 rounded-xl p-4 font-mono text-[11px] text-zinc-400 space-y-1.5 max-h-48 overflow-y-auto">
                              {job.logs.map((log, idx) => (
                                <div key={idx} className="flex gap-2.5">
                                  <span className="text-zinc-600 select-none">[{idx + 1}]</span>
                                  <span className={log.includes("Error") ? "text-error-red font-medium" : log.includes("success") || log.includes("exit") ? "text-emerald-400" : ""}>{log}</span>
                                </div>
                              ))}
                              {job.status === "running" && (
                                <div className="flex gap-2.5 items-center text-zinc-500 animate-pulse">
                                  <span>[{job.logs.length + 1}]</span>
                                  <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                                    Listening for stdout logs...
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
