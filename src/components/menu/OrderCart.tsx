"use client";

import { useState } from "react";
import type { CartItem } from "@/types/content";

type OrderCartProps = {
  items: CartItem[];
  whatsapp?: string;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
  onRemove: (itemId: string) => void;
};

export default function OrderCart({
  items,
  whatsapp,
  onIncrease,
  onDecrease,
  onRemove,
}: OrderCartProps) {
  const [isOpen, setIsOpen] = useState(true);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const orderMessage = [
    "Assalam-o-Alaikum MUSA Cafe,",
    "",
    "I'd like to place an order:",
    "",
    ...items.map(
      (item) =>
        `${item.name} × ${item.quantity} — Rs. ${(
          item.price * item.quantity
        ).toLocaleString()}`,
    ),
    "",
    `Total: Rs. ${totalPrice.toLocaleString()}`,
    "",
    "Name:",
    "Phone:",
    "Address:",
  ].join("\n");

  const whatsappUrl = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(orderMessage)}`
    : "";

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-gold/20 bg-brand-bg/95 shadow-2xl backdrop-blur-xl sm:bottom-5 sm:left-auto sm:right-6 sm:w-[390px] sm:rounded-2xl sm:border">
      {/* Cart Header */}
      <div className="flex items-center justify-between gap-3 p-4">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-1 items-center gap-3 text-left"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Your Order
            </p>

            <p className="mt-1 text-sm text-brand-muted">
              {totalItems} item{totalItems !== 1 ? "s" : ""} · Rs.{" "}
              {totalPrice.toLocaleString()}
            </p>
          </div>

          <span className="ml-auto text-brand-gold">{isOpen ? "−" : "+"}</span>
        </button>

        {whatsapp && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
          >
            WhatsApp
          </a>
        )}
      </div>

      {/* Cart Items */}
      {isOpen && (
        <div className="max-h-[45vh] space-y-3 overflow-y-auto border-t border-white/10 p-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/10 bg-brand-surface p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h4 className="font-display text-lg text-brand-ivory">
                    {item.name}
                  </h4>

                  <p className="mt-1 text-xs text-brand-muted">
                    Rs. {item.price.toLocaleString()} each
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="text-xs text-red-400 transition hover:text-red-300"
                >
                  Remove
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                {/* Quantity Controls */}
                <div className="flex items-center gap-3 rounded-full border border-brand-gold/20 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => onDecrease(item.id)}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-brand-gold transition hover:bg-brand-gold/10"
                  >
                    −
                  </button>

                  <span className="min-w-5 text-center text-sm font-semibold text-brand-ivory">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => onIncrease(item.id)}
                    aria-label={`Increase ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-brand-gold transition hover:bg-brand-gold/10"
                  >
                    +
                  </button>
                </div>

                <p className="text-sm font-semibold text-brand-gold">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Footer */}
      {isOpen && (
        <div className="border-t border-brand-gold/20 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-brand-muted">Total Amount</span>

            <span className="font-display text-2xl text-brand-gold">
              Rs. {totalPrice.toLocaleString()}
            </span>
          </div>

          {whatsapp && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-full bg-brand-gold py-3 text-center text-xs font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
            >
              Place Order via WhatsApp
            </a>
          )}
        </div>
      )}
    </div>
  );
}
