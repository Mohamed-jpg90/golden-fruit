"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = ["Products", "Season"];

const fieldClass =
  "w-full appearance-none rounded-xl border border-white/15 bg-[#202820]/70 px-4 py-3.5 text-sm text-white outline-none transition [&:invalid]:text-white/55 hover:border-white/25 focus:border-[#c9b98e] focus:ring-2 focus:ring-[#c9b98e]/15";

export default function HeroSearch() {
  const [tab, setTab] = useState("Products");

  return (
    <div className="w-full rounded-2xl border border-white/15 bg-[#171d18]/75 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl md:w-[360px]">
      {/* Tabs */}
      <div className="mb-4 grid grid-cols-2 rounded-xl border border-white/10 bg-black/20 p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-lg py-2.5 text-xs font-medium transition",
              tab === t ? "bg-white text-[#263027] shadow-sm" : "text-white/65 hover:text-white"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="space-y-2.5">
        <select className={fieldClass} defaultValue="" required>
          <option value="" disabled className="text-heading">Choose a fruit</option>
          <option className="text-heading">Orange</option>
          <option className="text-heading">Strawberry</option>
        </select>

        <select className={fieldClass} defaultValue="" required>
          <option value="" disabled className="text-heading">Choose a destination</option>
          <option className="text-heading">Europe</option>
          <option className="text-heading">Gulf</option>
        </select>

        <div className="grid grid-cols-[1fr_1.2fr] gap-2">
          <select className={fieldClass} defaultValue="" required>
            <option value="" disabled className="text-heading">Choose month</option>
            <option className="text-heading">January</option>
            <option className="text-heading">February</option>
          </select>
          <button className="rounded-xl bg-[#b7a477] px-4 py-3 text-sm font-semibold text-[#202820] transition hover:bg-[#c6b58c]">
            Search <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
