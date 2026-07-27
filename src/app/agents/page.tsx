"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Bot, 
  Search, 
  Plus, 
  Terminal, 
  Settings, 
  Eye, 
  Sliders, 
  Sparkles,
  TrendingUp
} from "lucide-react";

interface AgentItem {
  id: string;
  name: string;
  role: string;
  model: string;
  status: "active" | "idle" | "down";
  description: string;
  temperature: number;
  tokensUsed: string;
}

export default function AgentsPage() {
  const initialAgents: AgentItem[] = [
    { id: "coder-1", name: "Coding Copilot", role: "Software Architect", model: "gpt-4o", status: "active", description: "Scaffolds standard layout configurations, resolves TypeScript type constraints, and optimizes build directories.", temperature: 0.2, tokensUsed: "1.8M" },
    { id: "db-1", name: "Database Analyzer", role: "Database Engineer", model: "claude-3-5-sonnet", status: "idle", description: "Audits query plans, runs SQL query optimization scripts, and designs normalized schemas.", temperature: 0.1, tokensUsed: "820K" },
    { id: "scraper-1", name: "Web Scraper Agent", role: "Web Data Harvester", model: "gemini-1.5-pro", status: "down", description: "Traverses target HTML schemas, downloads tables, resolves pagination links, and exports clean CSV formats.", temperature: 0.4, tokensUsed: "1.2M" },
    { id: "seo-1", name: "SEO Optimizer", role: "Digital Marketer", model: "gpt-4o-mini", status: "active", description: "Performs semantic keyword checks, audits web accessibility labels, and reviews website metadata layouts.", temperature: 0.7, tokensUsed: "410K" }
  ];

  const [search, setSearch] = useState("");
  const [agents] = useState<AgentItem[]>(initialAgents);

  const filteredAgents = agents.filter((agent) =>
    agent.name.toLowerCase().includes(search.toLowerCase()) ||
    agent.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-6xl w-full animate-fade-in-up">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <Bot className="w-8 h-8 text-cyber-cyan" />
            Agent Directory
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Build, configure, and review credentials for your customized autonomous LLM workforce.
          </p>
        </div>
        
        <Link
          href="/agents/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-zinc-200 text-zinc-950 shadow-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Agent
        </Link>
      </div>

      {/* Filter panel */}
      <div className="flex items-center gap-3 glass-panel px-4 py-3 rounded-2xl w-full max-w-md">
        <Search className="w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by agent name or role..."
          className="bg-transparent border-none focus:outline-none text-xs text-white placeholder-zinc-500 w-full"
        />
      </div>

      {/* Grid listing */}
      {filteredAgents.length === 0 ? (
        <div className="glass-panel p-10 rounded-2xl text-center flex flex-col items-center justify-center gap-3">
          <Bot className="w-12 h-12 text-zinc-600 animate-bounce" />
          <p className="text-zinc-400 text-sm">No agents match your active filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAgents.map((agent) => (
            <div key={agent.id} className="glass-panel-interactive p-5 rounded-2xl flex flex-col justify-between gap-5 relative overflow-hidden group">
              {/* Outer status badge */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-space-950 border border-space-850 flex items-center justify-center p-2 text-cyber-cyan group-hover:scale-110 transition-transform">
                    <Bot className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-snug">{agent.name}</h3>
                    <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">{agent.role}</span>
                  </div>
                </div>
                
                <span className={`
                  px-2 py-0.5 rounded-full text-[9px] font-bold border
                  ${agent.status === "active" ? "bg-emerald-400/5 text-emerald-400 border-emerald-400/20 shadow-glow-indigo/5" :
                    agent.status === "idle" ? "bg-amber-400/5 text-amber-400 border-amber-400/20" :
                    "bg-error-red/5 text-error-red border-error-red/20"
                  }
                `}>
                  {agent.status.toUpperCase()}
                </span>
              </div>

              {/* Description */}
              <p className="text-zinc-400 text-xs leading-relaxed min-h-12">
                {agent.description}
              </p>

              {/* Configurations Summary Row */}
              <div className="grid grid-cols-3 gap-2 border-t border-b border-space-850/60 py-3 text-[10px] font-mono text-zinc-500">
                <div className="flex flex-col gap-0.5">
                  <span>MODEL</span>
                  <span className="font-semibold text-zinc-200 uppercase">{agent.model}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span>TEMP</span>
                  <span className="font-semibold text-zinc-200">{(agent.temperature).toFixed(1)}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span>TOKENS</span>
                  <span className="font-semibold text-zinc-200 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    {agent.tokensUsed}
                  </span>
                </div>
              </div>

              {/* Action items */}
              <div className="flex justify-end gap-2 pt-1">
                <Link
                  href={`/agents/${agent.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-space-800 bg-space-950 hover:bg-space-900 text-[10px] font-bold text-zinc-300 hover:text-white transition-colors"
                >
                  <Eye className="w-3 h-3 text-cyber-cyan" />
                  Performance
                </Link>
                
                <Link
                  href="/chat"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-electric-indigo/10 hover:bg-electric-indigo/20 text-electric-indigo border border-electric-indigo/20 text-[10px] font-bold transition-all"
                >
                  <Sparkles className="w-3 h-3" />
                  Chat Workspace
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
