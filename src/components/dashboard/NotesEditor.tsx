"use client";

import { useState, useEffect } from "react";
import type { EarningsCallNotes } from "@/types";

interface NotesEditorProps {
  initialNotes: EarningsCallNotes;
}

const SECTIONS: Array<{ key: keyof EarningsCallNotes; label: string; placeholder: string }> = [
  {
    key: "managementCommentary",
    label: "Management Commentary",
    placeholder: "Key things management said on the call...",
  },
  {
    key: "qaHighlights",
    label: "Q&A Highlights",
    placeholder: "Notable analyst questions and management responses...",
  },
  {
    key: "bullishTakeaways",
    label: "Bullish Takeaways",
    placeholder: "What went well, what exceeded expectations...",
  },
  {
    key: "bearishTakeaways",
    label: "Bearish Takeaways",
    placeholder: "Concerns, misses, guidance cuts, vague answers...",
  },
  {
    key: "keyQuotes",
    label: "Key Quotes",
    placeholder: "Notable verbatim quotes from the call...",
  },
];

const STORAGE_KEY = "tempus-earnings-notes";

export function NotesEditor({ initialNotes }: NotesEditorProps) {
  const [notes, setNotes] = useState<EarningsCallNotes>(() => {
    if (typeof window === "undefined") return initialNotes;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return initialNotes;
  });

  const [saved, setSaved] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      setSaved(true);
      const t = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(t);
    } catch {}
  }, [notes]);

  const handleChange = (key: keyof EarningsCallNotes, value: string) => {
    setNotes((prev) => ({ ...prev, [key]: value, lastUpdated: new Date().toISOString() }));
  };

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title mb-0">Earnings Call Notes</h2>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          {saved && <span className="text-bullish">Saved ✓</span>}
          <span>
            {notes.lastUpdated
              ? `Last saved ${new Date(notes.lastUpdated).toLocaleDateString()}`
              : "Not yet saved"}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {SECTIONS.map(({ key, label, placeholder }) => {
          const isOpen = expandedSection === key;
          const hasContent = notes[key] && notes[key].trim().length > 0;

          return (
            <div
              key={key}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedSection(isOpen ? null : key)}
                className="w-full flex items-center justify-between px-3 py-2 hover:bg-surface-2/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-text-primary">
                    {label}
                  </span>
                  {hasContent && (
                    <span className="w-2 h-2 rounded-full bg-accent" title="Has content" />
                  )}
                </div>
                <span className="text-text-secondary text-xs">
                  {isOpen ? "▲" : "▼"}
                </span>
              </button>

              {isOpen && (
                <div className="px-3 pb-3 pt-1">
                  <textarea
                    value={notes[key] as string}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    rows={4}
                    className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent resize-y leading-relaxed"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Export / Clear */}
      <div className="flex items-center gap-3 mt-4">
        <button
          onClick={() => {
            const json = JSON.stringify(notes, null, 2);
            navigator.clipboard.writeText(json).catch(() => {});
          }}
          className="text-xs text-accent hover:underline"
        >
          Copy notes as JSON
        </button>
        <button
          onClick={() => {
            if (confirm("Clear all notes?")) {
              setNotes({ ...initialNotes, lastUpdated: new Date().toISOString() });
              localStorage.removeItem(STORAGE_KEY);
            }
          }}
          className="text-xs text-bearish hover:underline"
        >
          Clear all notes
        </button>
      </div>
    </div>
  );
}
