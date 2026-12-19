"use client";
import { useSearchParams } from "next/navigation";
import { useState, useRef } from "react";
import { offers } from "@/lib/site";
import { ThemedSelect } from "../components/form-controls";
export default function Form() {
  const slug = useSearchParams().get("service");
  const [service, setService] = useState(slug || ""),
    [pending, setPending] = useState(false),
    [status, setStatus] = useState(""),
    [receipt, setReceipt] = useState("");
  const last = useRef({ data: "", id: "" }),
    busy = useRef(false);
  if (receipt)
    return (
      <div
        role="status"
        className="receipt"
        tabIndex={-1}
        ref={(node) => {
          node?.focus();
        }}
      >
        <h3>Enquiry received</h3>
        <p>
          Keep this reference for your enquiry. Theo still needs to confirm the
          tour.
        </p>
        <p>{receipt}</p>
      </div>
    );
  return (
    <form
      key={slug}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy.current) return;
        const fields = Object.fromEntries(new FormData(e.currentTarget)),
          data = JSON.stringify(fields);
        if (!service)
          return setStatus("Please choose a tour before sending your enquiry.");
        if (String(fields.message).trim().length < 5)
          return setStatus(
            "Please enter at least five characters in your message.",
          );
        busy.current = true;
        setPending(true);
        setStatus("Sending…");
        try {
          if (last.current.data !== data)
            last.current = { data, id: crypto.randomUUID() };
          const id = last.current.id;
          const response = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, id }),
            signal: AbortSignal.timeout(10000),
          });
          if (response.status === 400)
            return setStatus(
              "Check your email and enter at least five characters.",
            );
          if (response.status === 429)
            return setStatus(
              "Too many attempts. Please wait a minute and retry.",
            );
          if (!response.ok || (await response.json()).id !== id) throw Error();
          setReceipt(id);
        } catch {
          setStatus(
            "Delivery unconfirmed. Retry with the same details to avoid a duplicate.",
          );
        } finally {
          busy.current = false;
          setPending(false);
        }
      }}
    >
      <fieldset disabled={pending}>
        <ThemedSelect
          label="Tour"
          name="service"
          placeholder="Choose a tour"
          disabled={pending}
          value={service}
          onChange={setService}
          options={offers.map(({ slug: s, title: t }) => ({
            value: s,
            label: t + (s === "tea-and-countryside-tour" ? " (sample)" : ""),
          }))}
        />
        <label>
          Your email
          <input
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            name="email"
            maxLength={254}
          />
        </label>
        <label>
          Your message
          <textarea
            required
            name="message"
            placeholder="Dates, group size, places you’d like to visit…"
            minLength={5}
            maxLength={2000}
            rows={4}
          />
        </label>
        <p className="fine">
          Your enquiry is saved so Theo can respond. Availability and pricing
          are confirmed separately. <a href="#privacy">Privacy details</a>
        </p>
        <button className="btn primary" type="submit" aria-busy={pending}>
          {pending ? "Sending…" : "Send enquiry →"}
        </button>
      </fieldset>
      <div className="feedback" role="status">
        {status}
      </div>
    </form>
  );
}
