"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Bot, 
  ChevronLeft, 
  Sliders, 
  Sparkles, 
  Terminal, 
  Globe, 
  Database,
  ArrowRight,
  Loader
} from "lucide-react";
import Link from "next/link";

interface AgentForm {
  name: string;
  role: string;
  model: string;
  temperature: number;
  prompt: string;
  enableScraper: boolean;
  enableSQL: boolean;
  enableSandbox: boolean;
}

export default function NewAgentPage() {
  const router = useRouter();
  const [form, setForm] = useState<AgentForm>({
    name: "",
    role: "Assistant",
    model: "gpt-4o",
    temperature: 0.5,
    prompt: "",
    enableScraper: false,
    enableSQL: false,
    enableSandbox: true
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Please specify a name for the agent.");
      return;
    }

    if (!form.prompt.trim()) {
      setError("Please supply a system prompt guiding the agent's behavior.");
      return;
    }

    setSaving(true);
    try {
      // Simulate API registration
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push("/agents");
    } catch (err) {
      setError("Connection failure. Failed to compile agent config.");
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setForm((prev) => ({
      ...prev,
      [name]: type === "range" ? parseFloat(value) : val
    }));
  };

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-2xl mx-auto w-full animate-fade-in-up">
      {/* Back button and page header */}
      <div className="flex flex-col gap-2">
        <Link href="/agents" className="flex items-center gap-1 text-xs text-zinc-500 hover:text-white transition-colors w-fit font-semibold">
          <ChevronLeft className="w-4 h-4" />
          Back to Directory
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-stellar-purple" />
          Build Agent
        </h1>
        <p className="text-zinc-400 text-sm">
          Scaffold a custom agent persona, configure runtime credentials, and specify active toolsets.
        </p>
      </div>

      {error && (
        <div className="glass-panel border-error-red/20 bg-error-red/5 p-4 rounded-xl text-error-red text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Form panel */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2 border-b border-space-850 pb-3">
            <Bot className="w-4 h-4 text-electric-indigo" />
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">Persona Specs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Agent Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-zinc-400">Agent Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Code Reviewer"
                className="w-full px-3 py-2 rounded-xl text-sm border border-space-800 bg-space-950/60 text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 focus:border-electric-indigo/60 transition-all"
              />
            </div>

            {/* Agent Role */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="role" className="text-xs font-semibold text-zinc-400">Functional Role</label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl text-sm border border-space-800 bg-space-950 text-white focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 focus:border-electric-indigo/60 transition-all cursor-pointer"
              >
                <option value="Software Architect">Software Architect</option>
                <option value="Database Engineer">Database Engineer</option>
                <option value="Security Auditor">Security Auditor</option>
                <option value="Content Creator">Content Creator</option>
                <option value="Assistant">General Assistant</option>
              </select>
            </div>
          </div>

          {/* System prompt directive */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prompt" className="text-xs font-semibold text-zinc-400 font-mono">System Prompt Instructions *</label>
            <textarea
              id="prompt"
              name="prompt"
              rows={4}
              value={form.prompt}
              onChange={handleChange}
              placeholder="e.g. You are an expert system auditor. Review instructions, catch buffer leaks, and structure output schemas as clean JSON..."
              className="w-full px-3 py-2 rounded-xl text-sm border border-space-800 bg-space-950/60 text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 focus:border-electric-indigo/60 transition-all resize-none font-mono"
            />
          </div>
        </section>

        {/* Sliders and tools */}
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2 border-b border-space-850 pb-3">
            <Sliders className="w-4 h-4 text-cyber-cyan" />
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">Engine Tuning</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Model engine selection */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="model" className="text-xs font-semibold text-zinc-400">LLM Core Model</label>
              <select
                id="model"
                name="model"
                value={form.model}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl text-sm border border-space-800 bg-space-950 text-white focus:outline-none focus:ring-2 focus:ring-cyber-cyan/25 focus:border-cyber-cyan/60 transition-all cursor-pointer"
              >
                <option value="gpt-4o">GPT-4o (OpenAI)</option>
                <option value="claude-3-5-sonnet">Claude 3.5 Sonnet (Anthropic)</option>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro (Google)</option>
                <option value="gpt-4o-mini">GPT-4o Mini (OpenAI)</option>
              </select>
            </div>

            {/* Temperature Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-zinc-400">Temperature</span>
                <span className="font-mono text-cyber-cyan">{form.temperature.toFixed(2)}</span>
              </div>
              <input
                type="range"
                id="temperature"
                name="temperature"
                min="0"
                max="1"
                step="0.1"
                value={form.temperature}
                onChange={handleChange}
                className="w-full h-1.5 bg-space-950 rounded-lg appearance-none cursor-pointer accent-cyber-cyan"
              />
              <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                <span>DETERMINISTIC (0.0)</span>
                <span>CREATIVE (1.0)</span>
              </div>
            </div>
          </div>

          {/* Tools switchboards */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold text-zinc-400">Sandbox Tool Permissions</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Web Scraper Tool */}
              <label className={`
                flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all
                ${form.enableScraper ? "border-cyber-cyan/30 bg-cyber-cyan/5 text-white" : "border-space-800 bg-space-950/20 text-zinc-400 hover:border-zinc-800"}
              `}>
                <div className="flex items-center gap-2">
                  <Globe className={`w-4 h-4 ${form.enableScraper ? "text-cyber-cyan" : "text-zinc-500"}`} />
                  <span className="text-xs font-bold">Web Scraper</span>
                </div>
                <input
                  type="checkbox"
                  name="enableScraper"
                  checked={form.enableScraper}
                  onChange={handleChange}
                  className="hidden"
                />
              </label>

              {/* SQL Audit Tool */}
              <label className={`
                flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all
                ${form.enableSQL ? "border-cyber-cyan/30 bg-cyber-cyan/5 text-white" : "border-space-800 bg-space-950/20 text-zinc-400 hover:border-zinc-800"}
              `}>
                <div className="flex items-center gap-2">
                  <Database className={`w-4 h-4 ${form.enableSQL ? "text-cyber-cyan" : "text-zinc-500"}`} />
                  <span className="text-xs font-bold">SQL Editor</span>
                </div>
                <input
                  type="checkbox"
                  name="enableSQL"
                  checked={form.enableSQL}
                  onChange={handleChange}
                  className="hidden"
                />
              </label>

              {/* Code Sandbox Tool */}
              <label className={`
                flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all
                ${form.enableSandbox ? "border-cyber-cyan/30 bg-cyber-cyan/5 text-white" : "border-space-800 bg-space-950/20 text-zinc-400 hover:border-zinc-800"}
              `}>
                <div className="flex items-center gap-2">
                  <Terminal className={`w-4 h-4 ${form.enableSandbox ? "text-cyber-cyan" : "text-zinc-500"}`} />
                  <span className="text-xs font-bold">Code Sandbox</span>
                </div>
                <input
                  type="checkbox"
                  name="enableSandbox"
                  checked={form.enableSandbox}
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Footer buttons */}
        <div className="flex justify-end gap-3 border-t border-space-850 pt-5">
          <Link
            href="/agents"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-space-800 bg-transparent hover:bg-space-900 text-zinc-300 hover:text-white transition-colors"
          >
            Cancel
          </Link>
          
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-electric-indigo to-stellar-purple hover:from-indigo-500 hover:to-purple-500 text-white shadow-glow-indigo transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
          >
            {saving ? (
              <>
                <Loader className="w-3.5 h-3.5 animate-spin" />
                Compiling Persona...
              </>
            ) : (
              <>
                Deploy Agent
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
