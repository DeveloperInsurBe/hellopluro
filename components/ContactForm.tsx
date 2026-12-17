"use client";

import { useState } from "react";

const TOPICS = ["Blocked account", "Payment through TransferMate", "Health insurance", "Closing my account", "Partnership", "Other"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) {
      setError("Please enter your name, a valid email and your message.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`[${form.topic}] Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:info@insurbe.com?subject=${subject}&body=${body}`;
  }

  const input =
    "h-12 w-full rounded-xl border border-[#e3d6ee] bg-white px-4 text-[15px] text-[#1f1530] outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <form onSubmit={submit} className="mt-6 grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-[#46225d]">
          Name
          <input className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-[#46225d]">
          Email
          <input type="email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-[#46225d]">
        Topic
        <select className={input} value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-[#46225d]">
        Message
        <textarea
          rows={5}
          className={`${input} h-auto py-3`}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="How can we help?"
        />
      </label>
      {error && <p className="text-sm text-[#b42318]">{error}</p>}
      <button type="submit" className="h-12 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-dark">
        Send message
      </button>
      <p className="text-xs text-gray-500">
        This opens your email app with your message to info@insurbe.com. See our{" "}
        <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
