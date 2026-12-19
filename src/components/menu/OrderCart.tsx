"use client";

import { useState } from "react";

import type { CartItem } from "@/types/content";

import { useLocalStorageState } from "@/hooks/useLocalStorageState";

type OrderCartProps = {
  items: CartItem[];
  whatsapp?: string;
  onIncrease: (cartKey: string) => void;
  onDecrease: (cartKey: string) => void;
  onRemove: (cartKey: string) => void;
  onClear: () => void;
};

type CheckoutDetails = {
  name: string;
  phone: string;
  address: string;
  notes: string;
};

const STORAGE_KEY = "musa-order-details-v1";

const emptyDetails: CheckoutDetails = {
  name: "",
  phone: "",
  address: "",
  notes: "",
};

function getItemKey(item: CartItem) {
  return item.cartKey || item.id;
}

export default function OrderCart({
  items,
  whatsapp,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}: OrderCartProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "details" | "review">("cart");

  const [details, setDetails] = useLocalStorageState<CheckoutDetails>(
    STORAGE_KEY,
    emptyDetails,
  );

  const [error, setError] = useState("");

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const updateDetails = (field: keyof CheckoutDetails, value: string) => {
    setDetails((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const goToCheckout = () => {
    setError("");

    if (!details.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    const phoneDigits = details.phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }

    setStep("review");
  };

  // Build WhatsApp order message with selected variation and price.
  const orderMessage = [
    "Assalam-o-Alaikum MUSA Cafe & Restaurant!",
    "",
    "I would like to place the following order:",
    "",
    ...items.map((item, index) => {
      const variationName = item.selectedVariation?.name;

      return [
        `${index + 1}. ${item.name}`,
        variationName ? `   Size / Portion: ${variationName}` : "",
        `   Quantity: ${item.quantity}`,
        `   Unit Price: Rs. ${item.price.toLocaleString()}`,
        `   Subtotal: Rs. ${(item.price * item.quantity).toLocaleString()}`,
      ]
        .filter(Boolean)
        .join("\n");
    }),
    "",
    "--------------------------",
    `Total Items: ${totalItems}`,
    `Total Amount: Rs. ${totalPrice.toLocaleString()}`,
    "--------------------------",
    "",
    "CUSTOMER DETAILS",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Address: ${details.address.trim() || "Not provided"}`,
    "",
    "SPECIAL INSTRUCTIONS",
    details.notes.trim() || "None",
    "",
    "Please confirm my order. Thank you!",
  ].join("\n");

  const whatsappNumber = whatsapp?.replace(/\D/g, "");

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`
    : "";

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 sm:bottom-5 sm:left-auto sm:right-6 sm:w-[420px]">
      <div className="pointer-events-auto overflow-hidden rounded-t-2xl border border-brand-gold/20 bg-brand-bg/95 shadow-2xl backdrop-blur-xl sm:rounded-2xl">
        {/* Compact Cart Header */}
        <div className="flex items-center justify-between gap-3 p-4">
          <button
            type="button"
            onClick={() => {
              setIsOpen((current) => !current);
              setStep("cart");
              setError("");
            }}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
            aria-expanded={isOpen}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
              <span className="text-lg">🛒</span>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                Your Order
              </p>

              <p className="mt-1 text-sm text-brand-muted">
                {totalItems} items · Rs. {totalPrice.toLocaleString()}
              </p>
            </div>

            <span className="ml-auto shrink-0 text-xl text-brand-gold">
              {isOpen ? "⌄" : "⌃"}
            </span>
          </button>

          {!isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="shrink-0 rounded-full bg-brand-gold px-4 py-3 text-xs font-bold uppercase tracking-wider text-brand-bg"
            >
              View Order
            </button>
          )}
        </div>

        {/* Expanded Cart */}
        {isOpen && (
          <div className="flex max-h-[68dvh] flex-col border-t border-white/10">
            {/* Step Navigation */}
            <div className="flex shrink-0 items-center gap-2 border-b border-white/10 px-4 py-3">
              {(["cart", "details", "review"] as const).map(
                (currentStep, index) => (
                  <div
                    key={currentStep}
                    className={`flex-1 rounded-full py-2 text-center text-[9px] font-bold uppercase tracking-wider ${
                      step === currentStep
                        ? "bg-brand-gold text-brand-bg"
                        : "bg-white/5 text-brand-muted"
                    }`}
                  >
                    {index + 1}. {currentStep}
                  </div>
                ),
              )}
            </div>

            {/* Scrollable Content */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
              {/* STEP 1: CART */}
              {step === "cart" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl text-brand-ivory">
                      Your Items
                    </h3>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Clear your entire cart?")) {
                          onClear();
                          setStep("cart");
                          setIsOpen(false);
                        }
                      }}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Clear All
                    </button>
                  </div>

                  {items.map((item) => {
                    const itemKey = getItemKey(item);

                    return (
                      <div
                        key={itemKey}
                        className="rounded-xl border border-white/10 bg-brand-surface p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-display text-lg text-brand-ivory">
                              {item.name}
                            </h4>

                            {item.selectedVariation && (
                              <p className="mt-1 text-xs font-semibold text-brand-gold">
                                {item.selectedVariation.name}
                              </p>
                            )}

                            <p className="mt-1 text-xs text-brand-muted">
                              Rs. {item.price.toLocaleString()} each
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(itemKey)}
                            className="text-xs text-red-400 hover:text-red-300"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-3 rounded-full border border-brand-gold/20 px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onDecrease(itemKey)}
                              aria-label={`Decrease ${item.name}`}
                              className="h-8 w-8 text-lg text-brand-gold"
                            >
                              −
                            </button>

                            <span className="min-w-5 text-center text-sm text-brand-ivory">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => onIncrease(itemKey)}
                              aria-label={`Increase ${item.name}`}
                              className="h-8 w-8 text-lg text-brand-gold"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-brand-gold">
                            Rs. {(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* STEP 2: CUSTOMER DETAILS */}
              {step === "details" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl text-brand-ivory">
                      Customer Details
                    </h3>

                    <p className="mt-1 text-xs text-brand-muted">
                      Please provide your information.
                    </p>
                  </div>

                  {[
                    {
                      label: "Full Name",
                      field: "name" as const,
                      placeholder: "Enter your name",
                      required: true,
                    },
                    {
                      label: "Phone Number",
                      field: "phone" as const,
                      placeholder: "03XXXXXXXXX",
                      required: true,
                    },
                    {
                      label: "Delivery Address",
                      field: "address" as const,
                      placeholder: "Enter delivery address (if needed)",
                      required: false,
                    },
                  ].map((input) => (
                    <div key={input.field}>
                      <label
                        htmlFor={input.field}
                        className="text-xs font-bold uppercase tracking-wider text-brand-muted"
                      >
                        {input.label}
                        {input.required ? " *" : ""}
                      </label>

                      <input
                        id={input.field}
                        type="text"
                        required={input.required}
                        value={details[input.field]}
                        onChange={(event) =>
                          updateDetails(input.field, event.target.value)
                        }
                        placeholder={input.placeholder}
                        className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-brand-surface px-4 text-sm text-brand-ivory outline-none placeholder:text-brand-muted focus:border-brand-gold/50"
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="notes"
                      className="text-xs font-bold uppercase tracking-wider text-brand-muted"
                    >
                      Special Instructions
                    </label>

                    <textarea
                      id="notes"
                      rows={3}
                      value={details.notes}
                      onChange={(event) =>
                        updateDetails("notes", event.target.value)
                      }
                      placeholder="Less spicy, extra sauce, no onions..."
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-brand-surface px-4 py-3 text-sm text-brand-ivory outline-none placeholder:text-brand-muted focus:border-brand-gold/50"
                    />
                  </div>

                  <p className="text-[11px] leading-5 text-brand-muted">
                    Your information is saved in this browser to make checkout
                    easier next time.
                  </p>
                </div>
              )}

              {/* STEP 3: ORDER REVIEW */}
              {step === "review" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl text-brand-ivory">
                      Confirm Your Order
                    </h3>

                    <p className="mt-1 text-xs text-brand-muted">
                      Please check everything before opening WhatsApp.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-brand-surface p-4">
                    {items.map((item) => (
                      <div
                        key={getItemKey(item)}
                        className="flex justify-between gap-3 border-b border-white/5 py-2 last:border-0"
                      >
                        <div>
                          <p className="text-sm text-brand-ivory">
                            {item.name}
                          </p>

                          {item.selectedVariation && (
                            <p className="text-xs text-brand-gold">
                              {item.selectedVariation.name}
                            </p>
                          )}

                          <p className="text-xs text-brand-muted">
                            × {item.quantity}
                          </p>
                        </div>

                        <p className="text-sm text-brand-gold">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}

                    <div className="mt-3 flex justify-between border-t border-brand-gold/20 pt-3">
                      <span className="text-sm text-brand-muted">
                        Total Amount
                      </span>

                      <span className="font-display text-xl text-brand-gold">
                        Rs. {totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-brand-surface p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                      Customer Information
                    </h4>

                    <p className="mt-3 text-sm text-brand-ivory">
                      {details.name}
                    </p>

                    <p className="mt-1 text-sm text-brand-muted">
                      {details.phone}
                    </p>

                    {details.address && (
                      <p className="mt-1 text-sm text-brand-muted">
                        {details.address}
                      </p>
                    )}

                    <div className="mt-3 border-t border-white/10 pt-3">
                      <p className="text-xs text-brand-gold">
                        Special Instructions
                      </p>

                      <p className="mt-1 text-sm text-brand-muted">
                        {details.notes || "None"}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-5 text-brand-muted">
                    The order will be sent to MUSA Cafe through WhatsApp. The
                    restaurant must confirm your order.
                  </p>
                </div>
              )}

              {error && (
                <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-300">
                  {error}
                </p>
              )}
            </div>

            {/* Fixed Footer */}
            <div className="shrink-0 border-t border-brand-gold/20 bg-brand-bg p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-brand-muted">
                  {totalItems} items · Total
                </span>

                <span className="font-display text-xl text-brand-gold">
                  Rs. {totalPrice.toLocaleString()}
                </span>
              </div>

              {step === "cart" && (
                <button
                  type="button"
                  onClick={() => {
                    setStep("details");
                    setError("");
                  }}
                  className="w-full rounded-full bg-brand-gold py-3 text-xs font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
                >
                  Continue to Checkout
                </button>
              )}

              {step === "details" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("cart");
                      setError("");
                    }}
                    className="flex-1 rounded-full border border-white/10 py-3 text-xs text-brand-muted"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={goToCheckout}
                    className="flex-1 rounded-full bg-brand-gold py-3 text-xs font-bold uppercase tracking-wider text-brand-bg"
                  >
                    Review Order
                  </button>
                </div>
              )}

              {step === "review" && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("details");
                      setError("");
                    }}
                    className="w-full rounded-full border border-white/10 py-2 text-xs text-brand-muted"
                  >
                    Back to Details
                  </button>

                  {whatsappNumber ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-full bg-brand-gold py-3 text-center text-xs font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
                    >
                      Confirm & Send via WhatsApp
                    </a>
                  ) : (
                    <p className="text-center text-xs text-red-300">
                      Restaurant WhatsApp number is not configured.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
