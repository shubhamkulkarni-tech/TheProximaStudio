
"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MoveUpRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"
).replace(/\/+$/, "");

const services = [
  "Brand & Identity",
  "UI / UX Design",
  "Website Development",
  "Web Application",
  "Creative Direction",
  "Other",
];

const budgets = [
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
  "Not decided yet",
];

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#171B24] px-4 py-3.5 text-sm text-[#F3F0E8] outline-none transition-all placeholder:text-white/30 hover:border-white/20 focus:border-[#3157E8] focus:ring-2 focus:ring-[#3157E8]/15";

const labelClass =
  "mb-2.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55";

interface ContactResponse {
  success: boolean;
  message?: string;
}

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [selectedBudget, setSelectedBudget] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      budget: String(formData.get("budget") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
    };

    setSubmitting(true);
    setSubmitted(false);
    setIsError(false);
    setStatusMessage("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      console.info("Contact form submission started.");

      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const result = (await response.json()) as ContactResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your inquiry.");
      }

      setSubmitted(true);
      setStatusMessage(
        "Thank you! Your inquiry has been sent successfully. We'll be in touch soon."
      );

      form.reset();
      setSelectedBudget("");

      console.info("Contact form submitted successfully.");
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setIsError(true);

      if (error instanceof Error && error.name === "AbortError") {
        setStatusMessage("The request timed out. Please try again later.");
      } else if (error instanceof TypeError) {
        setStatusMessage(
          "Unable to connect to our server. Please check your connection and try again."
        );
      } else {
        setStatusMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again later."
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#171B24] px-6 py-24 text-[#F3F0E8] sm:px-10 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#3157E8]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1250px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-3"
        >
          <span className="h-px w-9 bg-[#F07845]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
            04 / Start a conversation
          </span>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col lg:sticky lg:top-24"
          >
            <h2 className="text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.08em]">
              Let's make
              <br />
              something
              <br />
              <span className="font-normal italic text-[#C0B89A]">
                meaningful.
              </span>
            </h2>

            <p className="mt-8 max-w-[370px] text-sm leading-7 text-white/50">
              Have an idea worth exploring? Tell us about your vision, and
              let's turn that first thought into something extraordinary.
            </p>

            <div className="mt-14 space-y-7 border-t border-white/15 pt-8">
              <div>
                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Write to us
                </p>

                <a
                  href="mailto:hello@theproximastudio.com"
                  className="group inline-flex items-center gap-3 text-sm transition-colors hover:text-[#C0B89A]"
                >
                  <Mail size={17} strokeWidth={1.5} />
                  hello@theproximastudio.com
                  <MoveUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>

              <div>
                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Find us
                </p>

                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={17} strokeWidth={1.5} />
                  Pune, India
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <span className="h-2 w-2 rounded-full bg-[#6FCF97]" />
                <span className="text-[10px] uppercase tracking-[0.15em] text-white/45">
                  Open for select projects
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="rounded-2xl border border-white/10 bg-[#202631] p-6 shadow-2xl shadow-black/10 sm:p-9 lg:p-10"
          >
            <div className="mb-9 flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C0B89A]">
                  Project inquiry
                </p>

                <h3 className="mt-3 text-2xl font-medium tracking-[-0.05em] sm:text-3xl">
                  Tell us what you're thinking.
                </h3>

                <p className="mt-2 text-xs text-white/40">
                  Fill in the details below to get started.
                </p>
              </div>

              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#C0B89A] sm:flex">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* HONEYPOT FIELD - KEEP EMPTY */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="contact-website">
                  Leave this field empty
                </label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full name <span className="text-[#F07845]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email address <span className="text-[#F07845]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className={labelClass}>
                  Company / Brand
                </label>

                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  maxLength={150}
                  autoComplete="organization"
                  placeholder="Your company or brand name"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="contact-service" className={labelClass}>
                  What can we help you with?{" "}
                  <span className="text-[#F07845]">*</span>
                </label>

                <select
                  id="contact-service"
                  name="service"
                  required
                  defaultValue=""
                  className={`${fieldClass} cursor-pointer`}
                >
                  <option value="" disabled className="bg-[#202631]">
                    Choose a service
                  </option>

                  {services.map((service) => (
                    <option
                      key={service}
                      value={service}
                      className="bg-[#202631]"
                    >
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Estimated project budget
                </label>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {budgets.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      aria-pressed={selectedBudget === budget}
                      className={`rounded-lg border px-3 py-3 text-[10px] transition-all duration-200 ${
                        selectedBudget === budget
                          ? "border-[#3157E8] bg-[#3157E8]/15 text-white"
                          : "border-white/10 bg-[#171B24] text-white/50 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>

                <input
                  type="hidden"
                  name="budget"
                  value={selectedBudget}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Tell us about your project{" "}
                  <span className="text-[#F07845]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  placeholder="Share your idea, goals, timeline or anything we should know..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-6 ${
                    isError
                      ? "border-red-400/20 bg-red-400/5 text-red-300"
                      : "border-[#6FCF97]/20 bg-[#6FCF97]/5 text-[#6FCF97]"
                  }`}
                >
                  {isError ? (
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  )}

                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="border-t border-white/10 pt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-between rounded-full bg-[#3157E8] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#F3F0E8] hover:text-[#171B24] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? "Sending inquiry..."
                      : submitted
                        ? "Send another inquiry"
                        : "Send project inquiry"}
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-[#171B24]/10">
                    {submitting ? (
                      <LoaderCircle size={17} className="animate-spin" />
                    ) : (
                      <ArrowUpRight size={17} />
                    )}
                  </span>
                </button>

                <p className="mt-4 text-center text-[9px] leading-5 text-white/30">
                  Your project details will be used to respond to your inquiry.
                </p>
              </div>
            </form>
          </motion.div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
            Good things begin with a conversation.
          </p>

          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C0B89A]">
            The Proxima Studio
          </span>
        </div>
      </div>
    </section>
  );
}
