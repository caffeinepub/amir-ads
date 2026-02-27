import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSubmitBooking } from "../hooks/useQueries";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", phone: "", message: "" };

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const { mutate: submitBooking, isPending } = useSubmitBooking();

  const handleChange = useCallback(
    (field: keyof FormState) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      },
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBooking(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      }
    );
  };

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setForm(initialForm);
      setSubmitted(false);
    }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: "oklch(0.05 0.005 280 / 0.85)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4"
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            style={{ maxWidth: "480px", margin: "0 auto" }}
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background: "oklch(0.13 0.03 285)",
                border: "1px solid oklch(0.28 0.04 280 / 0.6)",
              }}
            >
              {/* Handle bar */}
              <div className="flex justify-center pt-3 pb-1">
                <div
                  className="w-10 h-1 rounded-full"
                  style={{ background: "oklch(0.35 0.03 280)" }}
                />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-2 pb-5" style={{ borderBottom: "1px solid oklch(0.28 0.04 280 / 0.4)" }}>
                <div>
                  <h2
                    className="font-display font-bold text-xl"
                    style={{ color: "oklch(0.97 0.005 260)" }}
                  >
                    Book Free Strategy Call
                  </h2>
                  <p
                    className="text-sm mt-0.5"
                    style={{ color: "oklch(0.55 0.03 260)" }}
                  >
                    We'll reach out within 24 hours
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    background: "oklch(0.20 0.03 280)",
                    color: "oklch(0.65 0.03 260)",
                  }}
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-6">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center text-center py-8 gap-4"
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ background: "oklch(0.70 0.14 155 / 0.15)" }}
                      >
                        <CheckCircle
                          className="w-8 h-8"
                          style={{ color: "oklch(0.70 0.14 155)" }}
                        />
                      </div>
                      <div>
                        <h3
                          className="font-display font-bold text-xl mb-2"
                          style={{ color: "oklch(0.97 0.005 260)" }}
                        >
                          Request Received!
                        </h3>
                        <p
                          className="text-sm"
                          style={{ color: "oklch(0.60 0.03 260)" }}
                        >
                          We'll be in touch within 24 hours.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="mt-4 px-8 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95"
                        style={{
                          background: "oklch(0.65 0.19 230)",
                          color: "oklch(0.98 0 0)",
                        }}
                      >
                        Close
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      noValidate
                    >
                      {/* Name */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-name"
                          className="text-sm font-medium"
                          style={{ color: "oklch(0.75 0.03 260)" }}
                        >
                          Full Name *
                        </Label>
                        <Input
                          id="booking-name"
                          type="text"
                          required
                          placeholder="Ahmad Khan"
                          value={form.name}
                          onChange={handleChange("name")}
                          autoComplete="name"
                          className="h-12 rounded-xl border text-base"
                          style={{
                            background: "oklch(0.18 0.03 280)",
                            borderColor: "oklch(0.30 0.04 280)",
                            color: "oklch(0.92 0.01 260)",
                          }}
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-email"
                          className="text-sm font-medium"
                          style={{ color: "oklch(0.75 0.03 260)" }}
                        >
                          Email *
                        </Label>
                        <Input
                          id="booking-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange("email")}
                          autoComplete="email"
                          className="h-12 rounded-xl border text-base"
                          style={{
                            background: "oklch(0.18 0.03 280)",
                            borderColor: "oklch(0.30 0.04 280)",
                            color: "oklch(0.92 0.01 260)",
                          }}
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-phone"
                          className="text-sm font-medium"
                          style={{ color: "oklch(0.75 0.03 260)" }}
                        >
                          Phone Number *
                        </Label>
                        <Input
                          id="booking-phone"
                          type="tel"
                          required
                          placeholder="+92 300 0000000"
                          value={form.phone}
                          onChange={handleChange("phone")}
                          autoComplete="tel"
                          className="h-12 rounded-xl border text-base"
                          style={{
                            background: "oklch(0.18 0.03 280)",
                            borderColor: "oklch(0.30 0.04 280)",
                            color: "oklch(0.92 0.01 260)",
                          }}
                        />
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="booking-message"
                          className="text-sm font-medium"
                          style={{ color: "oklch(0.75 0.03 260)" }}
                        >
                          Message{" "}
                          <span style={{ color: "oklch(0.45 0.02 260)" }}>
                            (optional)
                          </span>
                        </Label>
                        <Textarea
                          id="booking-message"
                          placeholder="Tell us about your business..."
                          value={form.message}
                          onChange={handleChange("message")}
                          rows={3}
                          className="rounded-xl border text-base resize-none"
                          style={{
                            background: "oklch(0.18 0.03 280)",
                            borderColor: "oklch(0.30 0.04 280)",
                            color: "oklch(0.92 0.01 260)",
                          }}
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={
                          isPending ||
                          !form.name ||
                          !form.email ||
                          !form.phone
                        }
                        className="w-full py-4 rounded-xl font-semibold text-base transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[52px] mt-2 disabled:opacity-60"
                        style={{
                          background: "oklch(0.65 0.19 230)",
                          color: "oklch(0.98 0 0)",
                        }}
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Book My Free Call"
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
