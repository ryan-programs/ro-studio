"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { submitInquiry } from "@/app/contact/actions";
import { bookableOptions } from "@/content/services";
import { budgetOptions, todayInLA, type InquiryField, type InquiryState } from "@/lib/inquiry";

const initialState: InquiryState = { status: "idle" };
const groups = [...new Set(bookableOptions.map((o) => o.group))];

const inputClass =
  "mt-2 block w-full border-0 border-b border-umber/50 bg-transparent px-0 py-3 text-body text-charcoal " +
  "placeholder:text-umber/70 transition-colors focus:border-charcoal focus:ring-0 focus-visible:outline-none " +
  "aria-[invalid=true]:border-[#9b2c1f]";

type FieldProps = {
  name: InquiryField;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
};

function Field({ name, label, hint, optional, error, children }: FieldProps) {
  const id = `inquiry-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-small">
        <span className="font-medium">{label}</span>
        {optional ? <span className="text-umber">Optional</span> : null}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-caption text-umber">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-small text-[#9b2c1f]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Reads ?package= from the address so "Book a session" buttons preselect their package. */
export function ContactFormWithPackage() {
  const pkg = useSearchParams().get("package") ?? "";
  const known = bookableOptions.some((o) => o.id === pkg);
  return <ContactForm initialService={known ? pkg : ""} />;
}

export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const startedRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const started = useRef(0);

  // Browser-only values: today's date, and when the visitor first opened the form
  // (spam timing). React resets hidden fields after each attempt, so the original
  // start time is written back after every state change.
  useEffect(() => {
    dateRef.current?.setAttribute("min", todayInLA());
  }, []);
  useEffect(() => {
    if (!started.current) started.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(started.current);
  }, [state]);

  // After a failed submission, move focus to the first problem so it is announced.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      (first ?? summaryRef.current)?.focus();
    } else if (state.status === "error") {
      summaryRef.current?.focus();
    }
  }, [state]);

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-9">
      {state.status !== "idle" && state.message ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="border-l-2 border-[#9b2c1f] bg-sandstone/40 px-5 py-4 text-small text-charcoal focus:outline-none"
        >
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
        <Field name="name" label="Name" error={e.name}>
          {(a) => (
            <input {...a} name="name" type="text" autoComplete="name" required defaultValue={v.name} className={inputClass} />
          )}
        </Field>
        <Field name="email" label="Email" error={e.email}>
          {(a) => (
            <input
              {...a}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              defaultValue={v.email}
              className={inputClass}
            />
          )}
        </Field>
      </div>

      <Field name="service" label="Photography service" error={e.service}>
        {(a) => (
          <select
            {...a}
            key={v.service ?? initialService}
            name="service"
            required
            defaultValue={v.service ?? initialService}
            className={`${inputClass} appearance-none bg-[length:12px] bg-[right_2px_center] bg-no-repeat pr-8`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23202020' stroke-width='1.2'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {bookableOptions
                  .filter((o) => o.group === g)
                  .map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value="other">Something else</option>
          </select>
        )}
      </Field>

      <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
        <Field name="date" label="Preferred date" optional error={e.date}>
          {(a) => <input {...a} ref={dateRef} name="date" type="date" defaultValue={v.date} className={inputClass} />}
        </Field>
        <Field name="location" label="Location" optional hint="A city, park or address is fine." error={e.location}>
          {(a) => (
            <input
              {...a}
              name="location"
              type="text"
              autoComplete="address-level2"
              defaultValue={v.location}
              className={inputClass}
            />
          )}
        </Field>
      </div>

      <Field
        name="message"
        label="Project description"
        hint="What are the photos for, who or what is in them, and anything else Ryan should know."
        error={e.message}
      >
        {(a) => <textarea {...a} name="message" rows={6} required defaultValue={v.message} className={`${inputClass} resize-y`} />}
      </Field>

      <Field name="budget" label="Budget" optional error={e.budget}>
        {(a) => (
          <select
            {...a}
            key={v.budget ?? ""}
            name="budget"
            defaultValue={v.budget ?? ""}
            className={`${inputClass} appearance-none bg-[length:12px] bg-[right_2px_center] bg-no-repeat pr-8`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23202020' stroke-width='1.2'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Prefer not to say</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        )}
      </Field>

      {/* Spam protection: hidden from people, often filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="inquiry-company">Company</label>
        <input id="inquiry-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="0" />

      <div className="flex flex-col gap-4 border-t border-sandstone pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption text-umber">Your details are only used to reply to your inquiry.</p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center border border-charcoal bg-charcoal px-8 py-4 text-small font-medium tracking-[0.02em] text-ivory transition-colors duration-300 hover:bg-transparent hover:text-charcoal disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Sending inquiry…" : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}
