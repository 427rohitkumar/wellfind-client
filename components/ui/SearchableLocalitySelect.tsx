"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";

interface SearchableLocalitySelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  otherOptionLabel?: string;
  hasError?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function SearchableLocalitySelect({
  id,
  value,
  onChange,
  options,
  placeholder = "-- Choose Your Patna Area --",
  otherOptionLabel = "Patna (Other Locality)",
  hasError = false,
  className = "",
  ariaLabel = "Select locality in Patna",
}: SearchableLocalitySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => searchInputRef.current?.focus(), 10);
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = value && !options.includes(value) && value !== otherOptionLabel
      ? [value, ...options]
      : options;
    if (!q) return base;
    return base.filter((item) => item.toLowerCase().includes(q));
  }, [options, query, value, otherOptionLabel]);

  const handleSelect = (selected: string) => {
    onChange(selected);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left text-sm transition-all focus:outline-none ${
          hasError
            ? "border-red-500 ring-2 ring-red-500/20"
            : open
              ? "border-[#35D0BA] ring-2 ring-[#35D0BA]/20"
              : "border-[#E2ECF7] hover:border-[#35D0BA]/70"
        } ${value ? "font-medium text-[#101D36]" : "text-[#53647D]/80"}`}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          <MapPin className="h-4 w-4 shrink-0 text-[#0F6F63]" />
          <span className="truncate">{value || placeholder}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#53647D] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 z-50 mt-1.5 overflow-hidden rounded-xl border border-[#E2ECF7] bg-white shadow-xl"
        >
          <div className="border-b border-[#E2ECF7] bg-[#F4F8FC] p-2">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#53647D]" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Patna area (e.g. Boring Road, Kankarbagh)…"
                className="w-full rounded-lg border border-[#E2ECF7] bg-white py-2 pl-9 pr-8 text-sm text-[#101D36] placeholder-[#53647D]/60 focus:border-[#35D0BA] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear area search"
                  className="absolute right-2 rounded p-0.5 text-[#53647D] hover:text-[#101D36]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-4 py-3 text-xs text-[#53647D]">
                No matching Patna area found. Select &ldquo;{otherOptionLabel}&rdquo; below.
              </div>
            ) : (
              filtered.map((loc) => {
                const selected = value === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelect(loc)}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? "bg-[#D7F6F1]/60 font-semibold text-[#0F6F63]"
                        : "text-[#101D36] hover:bg-[#F4F8FC]"
                    }`}
                  >
                    <span className="truncate">{loc}</span>
                    {selected && <Check className="h-4 w-4 shrink-0 text-[#0F6F63]" />}
                  </button>
                );
              })
            )}

            {otherOptionLabel && (
              <button
                type="button"
                role="option"
                aria-selected={value === otherOptionLabel}
                onClick={() => handleSelect(otherOptionLabel)}
                className={`flex w-full items-center justify-between border-t border-[#E2ECF7] px-4 py-2.5 text-left text-sm transition-colors ${
                  value === otherOptionLabel
                    ? "bg-[#D7F6F1]/60 font-semibold text-[#0F6F63]"
                    : "font-medium text-[#0F6F63] hover:bg-[#F4F8FC]"
                }`}
              >
                <span>{otherOptionLabel}</span>
                {value === otherOptionLabel && <Check className="h-4 w-4 shrink-0 text-[#0F6F63]" />}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
