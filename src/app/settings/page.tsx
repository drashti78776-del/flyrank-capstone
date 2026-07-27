"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  User, 
  Eye, 
  EyeOff, 
  Key, 
  Settings, 
  Bell, 
  Palette, 
  Save, 
  AlertCircle, 
  CheckCircle2,
  ChevronRight
} from "lucide-react";

interface FormState {
  fullName: string;
  username: string;
  bio: string;
  openaiKey: string;
  geminiKey: string;
  theme: string;
  notifications: boolean;
}

interface FormErrors {
  fullName?: string;
  username?: string;
  bio?: string;
}

export default function SettingsPage() {
  // Safe SSR hydration state
  const [mounted, setMounted] = useState(false);
  
  // Form State
  const [form, setForm] = useState<FormState>({
    fullName: "Drashti Patel",
    username: "drashtipatel",
    bio: "Frontend Developer | AI Engineering Intern building modular Next.js applications.",
    openaiKey: "",
    geminiKey: "",
    theme: "dark",
    notifications: true
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showOpenaiKey, setShowOpenaiKey] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "success" | "error">("idle");

  // Element Refs for WAI-ARIA Focus Shifting
  const fullNameRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const bioRef = useRef<HTMLTextAreaElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  // Initialize and load from LocalStorage only on the client
  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("flyagent_settings");
    if (saved) {
      try {
        setForm(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse settings from localStorage", e);
      }
    }
  }, []);

  // Save Settings to LocalStorage
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus("saving");
    
    // Touch all fields to trigger validation
    const allTouched = { fullName: true, username: true, bio: true };
    setTouched(allTouched);

    const validationErrors = validateAll(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSaveStatus("error");
      // Focus the first field with an error
      setTimeout(() => {
        if (validationErrors.fullName && fullNameRef.current) {
          fullNameRef.current.focus();
        } else if (validationErrors.username && usernameRef.current) {
          usernameRef.current.focus();
        } else if (validationErrors.bio && bioRef.current) {
          bioRef.current.focus();
        }
      }, 50);
      return;
    }

    try {
      // Simulate API Save
      await new Promise((resolve) => setTimeout(resolve, 800));
      localStorage.setItem("flyagent_settings", JSON.stringify(form));
      setSaveStatus("success");
      
      // Shift focus to success alert for screen readers
      setTimeout(() => {
        if (alertRef.current) {
          alertRef.current.focus();
        }
      }, 50);
    } catch (err) {
      setSaveStatus("error");
    }
  };

  // Validation routines
  const validateField = (name: string, value: string): string | undefined => {
    if (name === "fullName") {
      if (!value.trim()) return "Full name is required.";
      if (!/^[a-zA-Z\s]+$/.test(value)) return "Full name must contain letters and spaces only.";
    }
    
    if (name === "username") {
      if (!value.trim()) return "Username is required.";
      if (value.length < 3) return "Username must be at least 3 characters.";
      if (!/^[a-zA-Z0-9]+$/.test(value)) return "Username must contain alphanumeric characters only (no spaces).";
    }

    if (name === "bio") {
      if (value.length > 200) return "Bio cannot exceed 200 characters.";
    }
    
    return undefined;
  };

  const validateAll = (state: FormState): FormErrors => {
    const errs: FormErrors = {};
    const nameErr = validateField("fullName", state.fullName);
    const userErr = validateField("username", state.username);
    const bioErr = validateField("bio", state.bio);

    if (nameErr) errs.fullName = nameErr;
    if (userErr) errs.username = userErr;
    if (bioErr) errs.bio = bioErr;

    return errs;
  };

  // Field change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    const newForm = { ...form, [name]: val };
    setForm(newForm);

    // If already touched, validate dynamically on change
    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  // Field blur handler
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // Prevent SSR render issues
  if (!mounted) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent border-electric-indigo animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-3xl mx-auto w-full animate-fade-in-up">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
          <Settings className="w-8 h-8 text-electric-indigo" />
          Workspace Configuration
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Customize your profile, configure LLM provider API credentials, and manage visual preferences.
        </p>
      </div>

      {/* Alert Banner Container */}
      {saveStatus === "success" && (
        <div 
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          aria-live="polite"
          className="glass-panel border-emerald-500/20 bg-emerald-500/5 p-4 rounded-2xl flex items-center gap-3 text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500/35"
        >
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <div className="text-sm">
            <span className="font-semibold text-white">Settings saved successfully!</span> Local storage and UI states have been updated.
          </div>
        </div>
      )}

      {saveStatus === "error" && (
        <div 
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="glass-panel border-error-red/20 bg-error-red/5 p-4 rounded-2xl flex items-center gap-3 text-error-red focus:outline-none focus:ring-1 focus:ring-error-red/35"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <div className="text-sm">
            <span className="font-semibold text-white">Validation failure.</span> Please resolve the highlighted errors below before saving.
          </div>
        </div>
      )}

      <form onSubmit={saveSettings} className="flex flex-col gap-6">
        {/* Section 1: User Profile Settings */}
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-space-850 pb-3">
            <User className="w-4 h-4 text-electric-indigo" />
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">User Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fullName" className="text-xs font-semibold text-zinc-400">
                Full Name <span className="text-error-red">*</span>
              </label>
              <input
                ref={fullNameRef}
                type="text"
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={errors.fullName ? "true" : "false"}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                placeholder="Enter full name"
                className={`
                  w-full px-3 py-2 rounded-xl text-sm font-medium border bg-space-950/60 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 transition-all
                  ${errors.fullName ? "border-error-red/55 focus:border-error-red/60" : "border-space-800 focus:border-electric-indigo/60"}
                `}
              />
              {errors.fullName && (
                <p id="fullName-error" className="text-[11px] text-error-red font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-xs font-semibold text-zinc-400">
                Username <span className="text-error-red">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 text-sm font-mono">@</span>
                <input
                  ref={usernameRef}
                  type="text"
                  id="username"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={errors.username ? "true" : "false"}
                  aria-describedby={errors.username ? "username-error" : undefined}
                  placeholder="username"
                  className={`
                    w-full pl-7 pr-3 py-2 rounded-xl text-sm font-medium border bg-space-950/60 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 transition-all
                    ${errors.username ? "border-error-red/55 focus:border-error-red/60" : "border-space-800 focus:border-electric-indigo/60"}
                  `}
                />
              </div>
              {errors.username && (
                <p id="username-error" className="text-[11px] text-error-red font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.username}
                </p>
              )}
            </div>
          </div>

          {/* Bio Description */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <label htmlFor="bio" className="text-zinc-400">Short Bio</label>
              <span className={`font-mono text-[10px] ${form.bio.length > 200 ? "text-error-red font-bold" : form.bio.length > 180 ? "text-warning-amber" : "text-zinc-500"}`}>
                {form.bio.length} / 200
              </span>
            </div>
            <textarea
              ref={bioRef}
              id="bio"
              name="bio"
              rows={3}
              value={form.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.bio ? "true" : "false"}
              aria-describedby={errors.bio ? "bio-error" : undefined}
              placeholder="Tell us about yourself..."
              className={`
                w-full px-3 py-2 rounded-xl text-sm font-medium border bg-space-950/60 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-electric-indigo/25 transition-all resize-none
                ${errors.bio ? "border-error-red/55 focus:border-error-red/60" : "border-space-800 focus:border-electric-indigo/60"}
              `}
            />
            {errors.bio && (
              <p id="bio-error" className="text-[11px] text-error-red font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.bio}
              </p>
            )}
          </div>
        </section>

        {/* Section 2: LLM API Credentials Manager */}
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-space-850 pb-3">
            <Key className="w-4 h-4 text-cyber-cyan" />
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">AI API Credentials</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* OpenAI API Key */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="openaiKey" className="text-xs font-semibold text-zinc-400">OpenAI API Key</label>
              <div className="relative">
                <input
                  type={showOpenaiKey ? "text" : "password"}
                  id="openaiKey"
                  name="openaiKey"
                  value={form.openaiKey}
                  onChange={handleChange}
                  placeholder="sk-proj-..."
                  className="w-full pl-3 pr-10 py-2 rounded-xl text-sm font-mono border border-space-800 bg-space-950/60 text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyber-cyan/25 focus:border-cyber-cyan/60 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowOpenaiKey(!showOpenaiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  {showOpenaiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Gemini API Key */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="geminiKey" className="text-xs font-semibold text-zinc-400">Gemini API Key</label>
              <div className="relative">
                <input
                  type={showGeminiKey ? "text" : "password"}
                  id="geminiKey"
                  name="geminiKey"
                  value={form.geminiKey}
                  onChange={handleChange}
                  placeholder="AIzaSy..."
                  className="w-full pl-3 pr-10 py-2 rounded-xl text-sm font-mono border border-space-800 bg-space-950/60 text-white placeholder-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyber-cyan/25 focus:border-cyber-cyan/60 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowGeminiKey(!showGeminiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  {showGeminiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
          <span className="text-[10px] text-zinc-500 italic block">
            Keys are cached locally in your browser session storage and never transferred or logged.
          </span>
        </section>

        {/* Section 3: Settings Preferences */}
        <section className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-space-850 pb-3">
            <Palette className="w-4 h-4 text-stellar-purple" />
            <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">Preferences</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Theme Selector */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="theme" className="text-xs font-semibold text-zinc-400">Appearance Theme</label>
              <select
                id="theme"
                name="theme"
                value={form.theme}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-xl text-sm font-semibold border border-space-800 bg-space-950 text-white focus:outline-none focus:ring-2 focus:ring-stellar-purple/25 focus:border-stellar-purple/60 transition-all cursor-pointer"
              >
                <option value="dark">Deep Cosmic (Dark)</option>
                <option value="light">Solar Glow (Light)</option>
                <option value="cyber">Cyberpunk Neon</option>
              </select>
            </div>

            {/* Toggle Notifications */}
            <div className="flex items-center justify-between border border-space-800 bg-space-950/40 p-3 rounded-xl">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-zinc-400" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-200">Terminal Alerts</span>
                  <span className="text-[10px] text-zinc-500">Enable sound alerts on task completion</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setForm(prev => ({ ...prev, notifications: !prev.notifications }))}
                className={`
                  relative inline-flex h-5 w-10 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
                  ${form.notifications ? "bg-electric-indigo" : "bg-space-800"}
                `}
              >
                <span
                  className={`
                    pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
                    ${form.notifications ? "translate-x-5" : "translate-x-0"}
                  `}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Form Submit Footer */}
        <div className="flex justify-end gap-3 border-t border-space-850 pt-5">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-space-800 bg-transparent hover:bg-space-900 text-zinc-300 hover:text-white transition-colors"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={saveStatus === "saving"}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-electric-indigo to-stellar-purple hover:from-indigo-500 hover:to-purple-500 text-white shadow-glow-indigo transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
          >
            {saveStatus === "saving" ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                Saving Configs...
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
