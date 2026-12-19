"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "dbh_progress_v1";

function readState() {
  if (typeof window === "undefined") return { watched: [], last: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { watched: [], last: null };
    const parsed = JSON.parse(raw);
    return {
      watched: Array.isArray(parsed.watched) ? parsed.watched : [],
      last: parsed.last || null,
    };
  } catch {
    return { watched: [], last: null };
  }
}

function writeState(next) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function MarkWatchedButton({ slug, titulo, categoria, url }) {
  const [watched, setWatched] = useState(false);

  useEffect(() => {
    const st = readState();
    setWatched(st.watched.includes(slug));
    writeState({
      watched: st.watched,
      last: { slug, titulo, categoria, url, updatedAt: Date.now() },
    });
  }, [slug, titulo, categoria, url]);

  const toggle = () => {
    const st = readState();
    const exists = st.watched.includes(slug);
    const nextWatched = exists
      ? st.watched.filter((item) => item !== slug)
      : [...st.watched, slug].slice(-600);
    writeState({
      watched: nextWatched,
      last: { slug, titulo, categoria, url, updatedAt: Date.now() },
    });
    setWatched(!exists);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={watched}
      className={`focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition ${
        watched
          ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
          : "border-white/15 bg-white/[0.04] text-zinc-200 hover:border-db-orange"
      }`}
    >
      <span aria-hidden="true">{watched ? "✓" : "○"}</span>
      {watched ? "Marcado como visto" : "Marcar como visto"}
    </button>
  );
}

export function ContinueWatchingBanner() {
  const [last, setLast] = useState(null);

  useEffect(() => {
    const st = readState();
    if (st.last?.url && st.last?.titulo) {
      setLast(st.last);
    }
  }, []);

  if (!last) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-db-orange/35 bg-db-orange/10 px-4 py-3 text-left">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-db-orange">Continuar viendo</p>
        <p className="truncate text-sm font-bold text-white">{last.titulo}</p>
      </div>
      <a href={last.url} className="primary-button shrink-0 text-xs">
        Abrir capítulo
      </a>
    </div>
  );
}
