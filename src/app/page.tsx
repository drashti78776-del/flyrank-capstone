import React from "react";
import Link from "next/link";
import { 
  Bot, 
  Terminal, 
  MessageSquare, 
  ArrowUpRight, 
  TrendingUp, 
  Cpu, 
  Users, 
  Activity, 
  Layers,
  Settings,
  Zap
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    { name: "Active Agents", value: "8 / 12", change: "+2 this week", icon: Bot, color: "text-electric-indigo", bg: "bg-electric-indigo/10" },
    { name: "Jobs Executed", value: "1,482", change: "+14% vs last cycle", icon: Terminal, color: "text-cyber-cyan", bg: "bg-cyber-cyan/10" },
    { name: "Tokens Consumed", value: "4.8M", change: "Approx. cost $24.80", icon: Layers, color: "text-stellar-purple", bg: "bg-stellar-purple/10" },
    { name: "Runtime Efficiency", value: "99.84%", change: "Avg. response 480ms", icon: Cpu, color: "text-neon-pink", bg: "bg-neon-pink/10" },
  ];

  const recentActivity = [
    { id: 1, agent: "Coding Copilot", event: "Generated React routing hooks", time: "2 min ago", status: "completed" },
    { id: 2, agent: "Database Analyzer", event: "Optimized index on users table", time: "12 min ago", status: "completed" },
    { id: 3, agent: "Web Scraper Agent", event: "Crawled technical spec schemas", time: "45 min ago", status: "failed" },
    { id: 4, agent: "SEO Optimizer", event: "Regenerated meta tags for index site", time: "1 hour ago", status: "completed" },
    { id: 5, agent: "Data Harvester", event: "Batched API extraction logs", time: "3 hours ago", status: "running" },
  ];

  return (
    <div className="flex-1 flex flex-col gap-8 max-w-6xl w-full animate-fade-in-up">
      {/* Welcome Banner */}
      <div className="relative glass-panel rounded-3xl p-6 sm:p-8 overflow-hidden flex flex-col justify-between gap-6 md:flex-row md:items-center">
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-electric-indigo/20 blur-3xl -z-10 animate-pulse-glow" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-cyber-cyan/15 blur-3xl -z-10 animate-pulse-glow" />
        
        <div className="flex flex-col gap-2 max-w-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-electric-indigo/15 text-electric-indigo border border-electric-indigo/20 w-fit">
            <Zap className="w-3.5 h-3.5" />
            Phase: FE-05 Capstone Skeleton
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
            Welcome to FlyAgent Space
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Monitor and orchestrate your autonomous LLM workforce from a unified command deck. Define capabilities, monitor tasks, and run diagnostics.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/chat"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors shadow-lg"
          >
            <MessageSquare className="w-4 h-4" />
            Launch Workspace
          </Link>
          
          <Link
            href="/agents/new"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold bg-space-850 hover:bg-space-800 text-white border border-space-800 hover:border-zinc-700 transition-colors shadow-glass"
          >
            <Bot className="w-4 h-4 text-cyber-cyan" />
            Build Agent
          </Link>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="glass-panel p-5 rounded-2xl flex flex-col justify-between gap-4 relative overflow-hidden group">
              {/* Subtle hover background highlight */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">{stat.name}</span>
                <div className={`p-2 rounded-xl ${stat.bg} ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{stat.value}</span>
                <span className="text-[10px] font-semibold text-zinc-500 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity List */}
        <div className="glass-panel rounded-2xl p-5 lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-space-850 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyber-cyan animate-pulse" />
              Recent Agent Activity
            </h2>
            <Link href="/tasks" className="text-xs text-cyber-cyan hover:underline flex items-center gap-1 font-semibold">
              View Log Stream <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {recentActivity.map((activity) => (
              <div 
                key={activity.id}
                className="flex items-center justify-between border border-space-850 bg-space-950/30 px-4 py-3 rounded-xl hover:bg-space-850/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === "completed" ? "bg-emerald-400" :
                    activity.status === "failed" ? "bg-error-red animate-pulse" :
                    "bg-amber-400 animate-ping"
                  }`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-zinc-200">{activity.agent}</span>
                    <span className="text-[11px] text-zinc-400 mt-0.5">{activity.event}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-mono">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workspace Quick Settings summary */}
        <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-space-850 pb-3">
              <Settings className="w-4 h-4 text-stellar-purple" />
              Environment Specs
            </h2>
            
            <div className="flex flex-col gap-3 text-xs text-zinc-400">
              <div className="flex justify-between border-b border-space-850/40 pb-2">
                <span>Next.js Framework</span>
                <span className="font-semibold text-zinc-200">v15.0+ (App Router)</span>
              </div>
              <div className="flex justify-between border-b border-space-850/40 pb-2">
                <span>Styling Engine</span>
                <span className="font-semibold text-zinc-200">Tailwind CSS v4.0</span>
              </div>
              <div className="flex justify-between border-b border-space-850/40 pb-2">
                <span>Deployment Pipeline</span>
                <span className="font-semibold text-zinc-200">Vercel Auto-deploy</span>
              </div>
              <div className="flex justify-between">
                <span>Secured Sandbox</span>
                <span className="font-mono text-emerald-400">PASSED</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t border-space-850">
            <Link
              href="/settings"
              className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold border border-space-800 bg-space-900/60 hover:bg-space-850 text-zinc-200 hover:text-white transition-all w-full"
            >
              Configure Workspace
            </Link>
            <Link
              href="/health"
              className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold border border-space-800 bg-space-900/60 hover:bg-space-850 text-zinc-200 hover:text-white transition-all w-full"
            >
              Verify Health Metrics
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
