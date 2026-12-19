"use client";

import { useState } from "react";

export default function ArcFilterBar({ totalCount, targetId }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    const root = document.getElementById(targetId);
    if (!root) return;
    const term = val
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

    const cards = root.querySelectorAll("[data-ep-search]");
    for (const card of cards) {
      const hay = card.getAttribute("data-ep-search") || "";
      card.style.display = !term || hay.includes(term) ? "" : "none";
    }
    const sections = root.querySelectorAll("section[data-arc-section]");
    for (const sec of sections) {
      const visible = sec.querySelectorAll('[data-ep-search]:not([style*="display: none"])').length;
      sec.style.display = !term || visible > 0 ? "" : "none";
    }
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <label htmlFor="saga-filter" className="sr-only">
        Filtrar capítulos en esta saga
      </label>
      <input
        id="saga-filter"
        type="search"
        value={query}
        onChange={handleChange}
        placeholder={`Filtrar entre ${totalCount} capítulos (ej: Freezer, 105)`}
        className="focus-ring h-11 w-full rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm text-white placeholder:text-zinc-400 sm:w-80"
      />
      {query && (
        <button
          type="button"
          onClick={() => handleChange({ target: { value: "" } })}
          className="secondary-button h-11 px-4 text-xs"
        >
          Limpiar
        </button>
      )}
    </div>
  );
}
