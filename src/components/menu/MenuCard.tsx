"use client";

import Image from "next/image";
import { useState } from "react";

import type { MenuItem, MenuVariation } from "@/types/content";

type MenuCardProps = {
  item: MenuItem;
  onAdd: (item: MenuItem, variation?: MenuVariation) => void;
};

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  const variations = item.variations || [];
  const hasVariations = variations.length > 0;

  const [selectedVariation, setSelectedVariation] =
    useState<MenuVariation | null>(variations[0] || null);

  const displayedPrice = selectedVariation?.price ?? item.price;

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-brand-surface transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/30">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-bg">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.12),transparent_65%)]">
            <span className="font-display text-6xl text-brand-gold/25">M</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {item.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-brand-gold/30 bg-brand-bg/90 px-3 py-2 text-[8px] font-bold uppercase tracking-[0.2em] text-brand-gold backdrop-blur-md">
            Signature
          </span>
        )}

        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-[2px]">
            <span className="rounded-full border border-white/20 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 font-display text-xl leading-snug text-brand-ivory transition-colors duration-300 group-hover:text-brand-gold sm:text-2xl">
            {item.name}
          </h3>

          <span className="shrink-0 pt-1 text-sm font-semibold text-brand-gold">
            Rs. {displayedPrice.toLocaleString("en-PK")}
          </span>
        </div>

        {item.description && (
          <p className="mt-3 line-clamp-2 min-h-10 text-xs leading-6 text-brand-muted sm:text-sm">
            {item.description}
          </p>
        )}

        {hasVariations && (
          <div className="mt-5">
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-brand-muted">
              Select size / portion
            </p>

            <div className="flex flex-wrap gap-2">
              {variations.map((variation) => {
                const isSelected = selectedVariation?.name === variation.name;

                return (
                  <button
                    key={variation.name}
                    type="button"
                    disabled={!item.available}
                    onClick={() => setSelectedVariation(variation)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      isSelected
                        ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                        : "border-white/10 bg-brand-bg text-brand-muted hover:border-brand-gold/40 hover:text-brand-ivory"
                    } disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    <span className="block text-[10px] font-bold">
                      {variation.name}
                    </span>
                    <span className="mt-1 block text-[10px]">
                      Rs. {variation.price.toLocaleString("en-PK")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <span className="text-[9px] uppercase tracking-[0.15em] text-brand-muted">
            {item.available ? "Available to order" : "Not available"}
          </span>

          <button
            type="button"
            disabled={!item.available || (hasVariations && !selectedVariation)}
            onClick={() => onAdd(item, selectedVariation || undefined)}
            className="rounded-full bg-brand-gold px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-brand-bg transition duration-300 hover:bg-brand-gold-light active:scale-95 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-brand-muted"
          >
            {item.available ? "Add +" : "Unavailable"}
          </button>
        </div>
      </div>
    </article>
  );
}
