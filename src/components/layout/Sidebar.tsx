"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Bot, 
  Terminal, 
  Settings, 
  Activity, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck
} from "lucide-react";

interface SidebarProps {
  // Option to add properties if needed
}

export default function Sidebar({}: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "AI Workspace", href: "/chat", icon: MessageSquare },
    { name: "Agent Directory", href: "/agents", icon: Bot },
    { name: "Task Monitor", href: "/tasks", icon: Terminal },
    { name: "Profile Settings", href: "/settings", icon: Settings },
    { name: "System Health", href: "/health", icon: Activity },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-space-950/80 backdrop-blur-md border-b border-space-800 sticky top-0 z-50 w-full">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-electric-indigo to-cyber-cyan flex items-center justify-between p-1.5 shadow-glow-indigo">
            <Bot className="w-full h-full text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            FlyAgent <span className="text-cyber-cyan font-medium text-xs border border-cyber-cyan/30 px-1.5 py-0.5 rounded ml-1">v0.5</span>
          </span>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="p-1.5 rounded-lg border border-space-800 bg-space-900 text-zinc-400 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Navigation Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Navigation Sidebar Panel (Desktop & Mobile Drawer) */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 h-full w-[260px] z-40
          glass-panel border-r border-space-800 flex flex-col justify-between py-6 px-4
          transition-transform duration-300 ease-in-out md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:h-screen md:top-0
        `}
      >
        <div className="flex flex-col gap-8">
          {/* Logo Brand Panel (Only desktop needs it as header has it on mobile) */}
          <div className="hidden md:flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-electric-indigo to-stellar-purple flex items-center justify-center p-2 shadow-glow-indigo animate-float">
              <Bot className="w-full h-full text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                FlyAgent Space
              </span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">
                AI Internship FE-05
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            <span className="px-2 text-[10px] font-semibold text-zinc-500 tracking-wider uppercase mb-2">
              Navigation
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                    ${isActive 
                      ? "bg-electric-indigo/10 border border-electric-indigo/35 text-white shadow-glow-indigo" 
                      : "border border-transparent text-zinc-400 hover:text-white hover:bg-white/5 hover:translate-x-1"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-electric-indigo" : "text-zinc-500 group-hover:text-zinc-300"}`} />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-electric-indigo animate-pulse" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Workspace Info Footer */}
        <div className="border-t border-space-800/80 pt-4 flex flex-col gap-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center font-bold text-xs text-white">
              DP
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-semibold text-zinc-200 truncate">Drashti Patel</span>
              <span className="text-[10px] text-zinc-500 truncate">drashti78776@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 font-mono text-[9px] w-fit">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SECURED SKELETON</span>
          </div>
        </div>
      </aside>
    </>
  );
}
