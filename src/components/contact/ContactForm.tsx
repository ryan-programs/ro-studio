"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitInquiry } from "@/app/contact/actions";
import { bookableOptions } from "@/content/services";
import { budgetOptions, isAutomotive, plateOptions, todayInLA, type InquiryField, type InquiryState } from "@/lib/inquiry";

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
  const control = children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy });
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-small">
        <span className="font-medium">{label}</span>
        {optional ? <span className="text-umber">Optional</span> : null}
      </label>
      {control}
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
  const dateRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const started = useRef(0);
  // Which service is chosen, so the automotive-only question can appear.
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState("");

  // Browser-only values: today's date, and when the visitor opened the form.
  useEffect(() => {
    dateRef.current?.setAttribute("min", todayInLA());
    started.current = Date.now();
  }, []);

  // Submitting by hand (rather than <form action>) keeps React from resetting
  // the fields after each attempt, so nothing the visitor entered is lost.
  // The start time is attached here for the spam check.
  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const formData = new FormData(ev.currentTarget);
    formData.set("startedAt", String(started.current));
    startTransition(() => formAction(formData));
  };

  // After a failed submission, move focus to the first problem so it is announced.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid=true]");
      (first ?? summaryRef.current)?.focus();
    } else if (state.status === "error") {
      summaryRef.current?.focus();
    }
  }, [state]);

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-9">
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
            name="service"
            required
            value={service}
            onChange={(ev) => setService(ev.target.value)}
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

      {isAutomotive(service) ? (
        <fieldset
          aria-describedby={e.plate ? "inquiry-plate-error" : "inquiry-plate-hint"}
          className="border-l border-sandstone pl-5"
        >
          <legend className="text-small font-medium">Would you like your license plate removed from the photos?</legend>
          <p id="inquiry-plate-hint" className="mt-2 text-caption text-umber">
            Plates can be edited out of your images for privacy.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-8">
            {plateOptions.map((o) => (
              <label key={o.value} className="flex cursor-pointer items-center gap-3 text-body">
                <input
                  type="radio"
                  name="plate"
                  value={o.value}
                  defaultChecked={v.plate === o.value}
                  data-invalid={Boolean(e.plate)}
                  className="h-4 w-4 accent-charcoal"
                />
                {o.label}
              </label>
            ))}
          </div>
          {e.plate ? (
            <p id="inquiry-plate-error" className="mt-3 text-small text-[#9b2c1f]">
              {e.plate}
            </p>
          ) : null}
        </fieldset>
      ) : null}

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
            name="budget"
            value={budget}
            onChange={(ev) => setBudget(ev.target.value)}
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
