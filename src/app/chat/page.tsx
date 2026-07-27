"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Bot, 
  User as UserIcon, 
  Sparkles, 
  Terminal, 
  Plus, 
  ChevronRight,
  Database,
  Globe
} from "lucide-react";

interface Message {
  id: number;
  sender: "user" | "agent";
  agentName?: string;
  text: string;
  timestamp: string;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  icon: typeof Bot;
  color: string;
  intro: string;
}

export default function ChatPage() {
  const agents: Agent[] = [
    { id: "coder", name: "Coding Copilot", role: "Software Architect", icon: Bot, color: "text-electric-indigo", intro: "Hello! I am Coding Copilot. Ask me to refactor code, generate scripts, or design system components." },
    { id: "analyst", name: "Database Analyzer", role: "Database Engineer", icon: Database, color: "text-cyber-cyan", intro: "Greetings. I can inspect query plans, write optimized SQL schemas, or review index structures." },
    { id: "scraper", name: "Web Scraper Agent", role: "Web Data Harvester", icon: Globe, color: "text-stellar-purple", intro: "Hi! I am specialized in crawling HTML schemas, extracting JSON endpoints, and compiling dataset sheets." }
  ];

  const [activeAgent, setActiveAgent] = useState<Agent>(agents[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    coder: [
      { id: 1, sender: "agent", agentName: "Coding Copilot", text: "Welcome to your AI workspace. Let's design something amazing today!", timestamp: "14:20" }
    ],
    analyst: [
      { id: 1, sender: "agent", agentName: "Database Analyzer", text: "System ready. Input database details or SQL schemas to audit optimization plans.", timestamp: "14:21" }
    ],
    scraper: [
      { id: 1, sender: "agent", agentName: "Web Scraper Agent", text: "Ready to harvest data. Provide any target URLs or scraping layouts.", timestamp: "14:22" }
    ]
  });

  const [inputValue, setInputValue] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typing]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update messages with user message
    setMessages((prev) => ({
      ...prev,
      [activeAgent.id]: [...prev[activeAgent.id], userMsg]
    }));
    
    const userPrompt = inputValue;
    setInputValue("");
    setTyping(true);

    // Simulate Agent thinking and response
    await new Promise((resolve) => setTimeout(resolve, 1200));

    let responseText = "";
    if (activeAgent.id === "coder") {
      responseText = `I have analyzed your prompt: "${userPrompt}". I will scaffold the React layout with matching Tailwind classes and export standard TypeScript interfaces. Let's verify type safety.`;
    } else if (activeAgent.id === "analyst") {
      responseText = `Acknowledged prompt "${userPrompt}". To optimize this request, I suggest implementing an index on your foreign keys and analyzing performance metrics with EXPLAIN ANALYZE.`;
    } else {
      responseText = `Initializing web crawling cluster for request: "${userPrompt}". Querying target DOM nodes, resolving pagination links, and downloading JSON payloads.`;
    }

    const agentMsg: Message = {
      id: Date.now() + 1,
      sender: "agent",
      agentName: activeAgent.name,
      text: responseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => ({
      ...prev,
      [activeAgent.id]: [...prev[activeAgent.id], agentMsg]
    }));
    setTyping(false);
  };

  const currentChat = messages[activeAgent.id] || [];

  return (
    <div className="flex-1 flex flex-col md:flex-row gap-6 h-[calc(100vh-100px)] md:h-[calc(100vh-64px)] w-full overflow-hidden animate-fade-in-up">
      {/* Sidebar: Agent Selectors */}
      <div className="w-full md:w-[240px] flex-shrink-0 flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <span className="text-[11px] font-bold text-zinc-500 tracking-wider uppercase">Active Workers</span>
          <button className="text-zinc-500 hover:text-white p-1 rounded-lg border border-space-850 bg-space-950 hover:bg-space-900 transition-colors">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible gap-2 pb-2 md:pb-0 scrollbar-none">
          {agents.map((agent) => {
            const Icon = agent.icon;
            const isSelected = activeAgent.id === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => {
                  setActiveAgent(agent);
                }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold flex-shrink-0 md:flex-shrink border transition-all duration-200 w-[170px] md:w-full
                  ${isSelected 
                    ? "bg-white/5 border-white/10 text-white shadow-glass-sm" 
                    : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
                  }
                `}
              >
                <div className={`p-1.5 rounded-lg bg-space-900 border border-space-800 ${agent.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="truncate">{agent.name}</span>
                  <span className="text-[10px] text-zinc-500 font-normal truncate mt-0.5">{agent.role}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 glass-panel rounded-2xl flex flex-col justify-between overflow-hidden relative">
        {/* Chat Area Header */}
        <div className="px-5 py-4 border-b border-space-800/80 bg-space-950/20 backdrop-blur flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-electric-indigo to-cyber-cyan flex items-center justify-center p-1.5">
              <Bot className="w-full h-full text-white" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-xs font-bold text-white">{activeAgent.name}</h2>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE
              </span>
            </div>
          </div>
          <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">Engine: GPT-4o-mini</span>
        </div>

        {/* Message Log Window */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="glass-panel border-white/5 bg-white/5 rounded-xl p-4 text-xs leading-relaxed text-zinc-400">
            <Sparkles className="w-4 h-4 text-electric-indigo mb-2" />
            {activeAgent.intro}
          </div>

          {currentChat.map((msg) => (
            <div 
              key={msg.id}
              className={`flex gap-3 max-w-[80%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              <div className={`
                w-7 h-7 rounded-lg flex items-center justify-center p-1.5 border flex-shrink-0
                ${msg.sender === "user" 
                  ? "bg-zinc-100 border-zinc-200 text-zinc-950" 
                  : "bg-space-900 border-space-800 text-zinc-300"
                }
              `}>
                {msg.sender === "user" ? <UserIcon className="w-full h-full" /> : <Bot className="w-full h-full" />}
              </div>
              
              <div className="flex flex-col gap-1">
                {msg.sender === "agent" && (
                  <span className="text-[10px] font-bold text-zinc-500">{msg.agentName}</span>
                )}
                <div className={`
                  px-4 py-2.5 rounded-2xl text-xs leading-relaxed
                  ${msg.sender === "user" 
                    ? "bg-electric-indigo text-white rounded-tr-none shadow-glow-indigo/10" 
                    : "bg-space-900/60 border border-space-850 text-zinc-200 rounded-tl-none"
                  }
                `}>
                  {msg.text}
                </div>
                <span className={`text-[9px] text-zinc-500 font-mono mt-0.5 ${msg.sender === "user" ? "text-right" : ""}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {typing && (
            <div className="flex gap-3 max-w-[80%] animate-pulse">
              <div className="w-7 h-7 rounded-lg bg-space-900 border border-space-800 text-zinc-400 flex items-center justify-center p-1.5">
                <Bot className="w-full h-full" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-zinc-500">{activeAgent.name}</span>
                <div className="bg-space-900/60 border border-space-850 text-zinc-400 px-4 py-2.5 rounded-2xl rounded-tl-none text-xs flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 animate-spin text-cyber-cyan" />
                  Thinking...
                </div>
              </div>
            </div>
          )}
          
          <div ref={scrollRef} />
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={handleSend}
          className="p-4 border-t border-space-800 bg-space-950/40 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Message ${activeAgent.name}...`}
            className="flex-1 px-4 py-2.5 rounded-xl border border-space-800 bg-space-950/60 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 focus:border-electric-indigo/60 text-xs transition-all"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || typing}
            className="p-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
