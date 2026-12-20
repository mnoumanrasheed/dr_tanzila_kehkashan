"use client";

import { useEffect, useState, type FormEvent } from "react";
import { links, site } from "@/data/profile";
import { topics } from "./topics";

const linkedin = links.find((l) => l.short === "LinkedIn")!.url;

/**
 * No server is needed. With site.showEmail on, the message opens in the visitor's mail app.
 * Until the address is approved for publishing, the message is copied and LinkedIn opens.
 */
export function ContactForm() {
  const [topic, setTopic] = useState(topics[0].label);
  const [status, setStatus] = useState("");

  // a topic chosen on the home page arrives in the address: /contact?topic=mentoring
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("topic");
    const chosen = topics.find((t) => t.id === id);
    if (chosen) setTopic(chosen.label);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    if (site.showEmail) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app is opening with a draft. Send it there to complete your message.");
      return;
    }
    const tab = window.open(linkedin, "_blank", "noopener,noreferrer");
    try {
      await navigator.clipboard.writeText(`${topic}\n\n${body}`);
      setStatus(tab
        ? "Message copied. LinkedIn opened; paste and send it there. Nothing was submitted by this form."
        : "Message copied. Open LinkedIn from the link above, then paste and send it there. Nothing was submitted by this form.");
    } catch {
      setStatus(tab
        ? "LinkedIn opened, but copying failed. Copy your message from this form, then paste and send it there. Nothing was submitted."
        : "Copying failed and LinkedIn could not open. Copy your message from this form and use the LinkedIn link above. Nothing was submitted.");
    }
    tab?.focus();
  };

  return (
    <form className="form" onSubmit={submit}>
      <fieldset>
        <legend>What is it about?</legend>
        {topics.map(({ id, label }) => (
          <label key={id}>
            <input type="radio" name="topic" checked={topic === label} onChange={() => setTopic(label)} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className="form__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Your email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={4} required />
      </label>
      <button className="btn btn--dark" type="submit">
        {site.showEmail ? "Send message" : "Copy and open LinkedIn"}
      </button>
      <p className="note" role="status">{status}</p>
    </form>
  );
}
