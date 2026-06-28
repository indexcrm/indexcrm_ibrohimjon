"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="flex items-center rounded-xl border border-white/10 overflow-hidden" style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(139,92,246,0.2)" }}>
      {/* Light button */}
      <button
        id="theme-light-btn"
        type="button"
        onClick={() => isDark && toggleTheme()}
        aria-label="Yorug' rejim"
        aria-pressed={!isDark}
        className={`
          inline-flex h-8 items-center gap-1.5 px-3 text-xs font-bold transition-all duration-300
          ${!isDark
            ? "bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-[0_0_10px_rgba(251,191,36,0.4)]"
            : "bg-transparent text-slate-500 hover:text-amber-300 hover:bg-white/5"
          }
        `}
      >
        <Sun aria-hidden="true" className="h-3.5 w-3.5" />
        Kun
      </button>

      {/* Divider */}
      <div className="w-px h-5" style={{ background: isDark ? "rgba(255,255,255,0.08)" : "rgba(139,92,246,0.15)" }} />

      {/* Night button */}
      <button
        id="theme-night-btn"
        type="button"
        onClick={() => !isDark && toggleTheme()}
        aria-label="Qorong'u rejim"
        aria-pressed={isDark}
        className={`
          inline-flex h-8 items-center gap-1.5 px-3 text-xs font-bold transition-all duration-300
          ${isDark
            ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_10px_rgba(139,92,246,0.4)]"
            : "bg-transparent text-slate-400 hover:text-purple-400 hover:bg-indigo-50/60"
          }
        `}
      >
        <Moon aria-hidden="true" className="h-3.5 w-3.5" />
        Tun
      </button>
    </div>
  );
}
