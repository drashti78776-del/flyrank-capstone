"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  Activity, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  Cpu, 
  HardDrive, 
  Clock, 
  Database,
  Terminal,
  Zap
} from "lucide-react";

interface HealthData {
  status: string;
  timestamp: number;
  environment: string;
  uptime: string;
  api: {
    status: string;
    version: string;
    latencyMs: number;
  };
  services: {
    database: string;
    modelProvider: string;
    redisCache: string;
    vectorDb: string;
  };
  systemMetrics: {
    cpuUsage: string;
    memoryUsage: string;
    activeConnections: number;
  };
}

export default function HealthPage() {
  const [data, setData] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [checkedAt, setCheckedAt] = useState<string>("");

  const fetchHealth = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Add artificial delay to show off beautiful loading states
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const response = await fetch("/api/health");
      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }
      const json = await response.json();
      setData(json);
      setCheckedAt(new Date().toLocaleTimeString());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to retrieve status diagnostics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
  }, [fetchHealth]);

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-4xl mx-auto w-full animate-fade-in-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <Activity className="w-8 h-8 text-cyber-cyan" />
            System Diagnostics
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Real-time status overview of FlyAgent background workers, services, and APIs.
          </p>
        </div>
        
        <button
          onClick={fetchHealth}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-space-700 bg-space-850 hover:bg-space-800 text-zinc-100 hover:border-zinc-600 disabled:opacity-50 disabled:pointer-events-none transition-all group shadow-glass"
        >
          <RefreshCw className={`w-4 h-4 text-cyber-cyan group-hover:rotate-180 transition-transform duration-500 ${loading ? "animate-spin" : ""}`} />
          Run Health Check
        </button>
      </div>

      {/* Primary Status Banner */}
      {loading ? (
        <div className="glass-panel p-6 rounded-2xl flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-space-800 flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-zinc-600 animate-spin" />
            </div>
            <div>
              <div className="h-5 w-32 bg-space-800 rounded mb-2"></div>
              <div className="h-3 w-48 bg-space-800 rounded"></div>
            </div>
          </div>
          <div className="h-8 w-24 bg-space-800 rounded-lg"></div>
        </div>
      ) : error ? (
        <div className="glass-panel border-error-red/20 bg-error-red/5 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-error-red/10 flex items-center justify-center shadow-glow-purple border border-error-red/25">
              <XCircle className="w-6 h-6 text-error-red" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">System Error Detected</h2>
              <p className="text-error-red/80 text-xs font-mono mt-0.5">{error}</p>
            </div>
          </div>
          <button
            onClick={fetchHealth}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-error-red/10 border border-error-red/30 text-error-red hover:bg-error-red/25 transition-colors"
          >
            Retry Fetch
          </button>
        </div>
      ) : data ? (
        <div className="glass-panel border-emerald-500/20 bg-emerald-500/5 p-6 rounded-2xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/25">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-bounce" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">All Systems Operational</h2>
              <p className="text-zinc-400 text-xs mt-0.5">
                Diagnostics succeeded. Active Env: <span className="font-mono text-cyber-cyan">{data.environment}</span>
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
              HEALTHY
            </span>
            <p className="text-[10px] text-zinc-500 mt-1 font-mono">Last Checked: {checkedAt}</p>
          </div>
        </div>
      ) : null}

      {/* Diagnostics Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: System Metrics */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white border-b border-space-800 pb-2 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-electric-indigo" />
            System Metrics
          </h3>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between text-xs text-zinc-400 mb-1">
                <span>CPU Load</span>
                <span className="font-semibold text-zinc-200">{loading ? "..." : data?.systemMetrics.cpuUsage || "N/A"}</span>
              </div>
              <div className="w-full h-1.5 bg-space-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-electric-indigo rounded-full transition-all duration-500"
                  style={{ width: loading ? "0%" : data?.systemMetrics.cpuUsage || "0%" }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-400 mb-1">
                <span>Memory Allocation</span>
                <span className="font-semibold text-zinc-200">{loading ? "..." : data?.systemMetrics.memoryUsage || "N/A"}</span>
              </div>
              <div className="w-full h-1.5 bg-space-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-stellar-purple rounded-full transition-all duration-500"
                  style={{ width: loading ? "0%" : data?.systemMetrics.memoryUsage || "0%" }}
                />
              </div>
            </div>

            <div className="flex justify-between text-xs text-zinc-400 border-t border-space-850 pt-2">
              <span>Concurrent Tasks</span>
              <span className="font-semibold text-white font-mono">{loading ? "..." : data?.systemMetrics.activeConnections || 0}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Microservices */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white border-b border-space-800 pb-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-cyber-cyan" />
            Microservices
          </h3>
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">PostgreSQL DB</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${loading ? "bg-zinc-800 text-zinc-400" : data?.services.database === "connected" ? "bg-emerald-500/10 text-emerald-400" : "bg-error-red/10 text-error-red"}`}>
                {loading ? "CHECKING" : data?.services.database.toUpperCase() || "DOWN"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">LLM Provider API</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${loading ? "bg-zinc-800 text-zinc-400" : data?.services.modelProvider === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-error-red/10 text-error-red"}`}>
                {loading ? "CHECKING" : data?.services.modelProvider.toUpperCase() || "DOWN"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Vector Embeddings DB</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${loading ? "bg-zinc-800 text-zinc-400" : data?.services.vectorDb === "operational" ? "bg-emerald-500/10 text-emerald-400" : "bg-error-red/10 text-error-red"}`}>
                {loading ? "CHECKING" : data?.services.vectorDb.toUpperCase() || "DOWN"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Redis Cache</span>
              <span className="font-semibold text-white font-mono">{loading ? "..." : data?.services.redisCache || "N/A"}</span>
            </div>
          </div>
        </div>

        {/* Card 3: Execution Runtime */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4">
          <h3 className="text-sm font-bold text-white border-b border-space-800 pb-2 flex items-center gap-2">
            <Clock className="w-4 h-4 text-neon-pink" />
            Runtime Info
          </h3>
          <div className="flex flex-col gap-3 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Process Uptime</span>
              <span className="font-semibold text-zinc-200 font-mono">{loading ? "..." : data?.uptime || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">API Health Version</span>
              <span className="font-semibold text-zinc-200 font-mono">{loading ? "..." : data?.api.version || "N/A"}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Ping Latency</span>
              <div className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-cyber-cyan" />
                <span className="font-semibold text-zinc-200 font-mono">{loading ? "..." : `${data?.api.latencyMs}ms`}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* JSON Payload Viewer */}
      <div className="glass-panel rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Terminal className="w-4 h-4 text-zinc-400" />
            Raw Diagnostics Payload
          </h3>
          <span className="text-[10px] text-zinc-500 font-mono">Response MIME: application/json</span>
        </div>
        
        <div className="bg-space-950/80 border border-space-800 rounded-xl p-4 overflow-x-auto max-h-60 font-mono text-xs text-zinc-300">
          {loading ? (
            <div className="space-y-2">
              <div className="h-4 w-3/4 bg-space-800 rounded animate-pulse"></div>
              <div className="h-4 w-1/2 bg-space-800 rounded animate-pulse"></div>
              <div className="h-4 w-5/6 bg-space-800 rounded animate-pulse"></div>
              <div className="h-4 w-2/3 bg-space-800 rounded animate-pulse"></div>
            </div>
          ) : error ? (
            <span className="text-error-red">Failed to read JSON stream payload. Endpoint down or unreachable.</span>
          ) : data ? (
            <pre>{JSON.stringify(data, null, 2)}</pre>
          ) : (
            <span className="text-zinc-500">No diagnostic query executed.</span>
          )}
        </div>
      </div>
    </div>
  );
}
