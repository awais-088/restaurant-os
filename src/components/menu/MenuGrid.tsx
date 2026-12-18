"use client";

import { useMemo, useState } from "react";

import MenuCard from "./MenuCard";

import type { MenuCategory, MenuItem } from "@/types/content";

type MenuGridProps = {
  categories: MenuCategory[];
  items: MenuItem[];
  onAdd: (item: MenuItem) => void;
};

export default function MenuGrid({ categories, items, onAdd }: MenuGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryId === activeCategory;

      const matchesSearch =
        !searchValue ||
        item.name.toLowerCase().includes(searchValue) ||
        item.description?.toLowerCase().includes(searchValue);

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, search]);

  return (
    <div>
      {/* MENU TOOLBAR */}

      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
            Explore Our Selection
          </p>

          <h2 className="mt-2 font-display text-3xl text-brand-ivory">
            Our Menu
          </h2>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>

          <input
            type="search"
            aria-label="Search menu items"
            placeholder="Find your favourite dish..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-12 w-full rounded-full border border-white/10 bg-brand-surface pl-11 pr-5 text-sm text-brand-ivory outline-none transition focus:border-brand-gold/50 placeholder:text-brand-muted"
          />
        </div>
      </div>

      {/* CATEGORY NAVIGATION */}

      <div className="border-y border-white/10 py-5">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={`shrink-0 rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition duration-300 ${
              activeCategory === "all"
                ? "bg-brand-gold text-brand-bg"
                : "border border-white/10 text-brand-muted hover:border-brand-gold/40 hover:text-brand-ivory"
            }`}
          >
            All Dishes
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`shrink-0 rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] transition duration-300 ${
                activeCategory === category.id
                  ? "bg-brand-gold text-brand-bg"
                  : "border border-white/10 text-brand-muted hover:border-brand-gold/40 hover:text-brand-ivory"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* RESULTS INFORMATION */}

      <div className="mb-7 mt-9 flex items-center justify-between gap-4">
        <p className="text-xs text-brand-muted">
          Showing{" "}
          <span className="font-semibold text-brand-ivory">
            {filteredItems.length}
          </span>{" "}
          {filteredItems.length === 1 ? "dish" : "dishes"}
        </p>

        {(search || activeCategory !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("all");
            }}
            className="text-[10px] font-semibold uppercase tracking-wider text-brand-gold transition hover:text-brand-gold-light"
          >
            Clear Filters ×
          </button>
        )}
      </div>

      {/* MENU GRID */}

      {filteredItems.length > 0 ? (
        <div className="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <div className="border-y border-white/10 py-20 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-brand-gold/20 text-brand-gold">
            <span className="text-2xl">⌕</span>
          </div>

          <h3 className="mt-6 font-display text-3xl text-brand-ivory">
            No dishes found.
          </h3>

          <p className="mt-3 text-sm text-brand-muted">
            Try a different search or choose another category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("all");
            }}
            className="mt-7 rounded-full bg-brand-gold px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
          >
            View All Dishes
          </button>
        </div>
      )}
    </div>
  );
}
