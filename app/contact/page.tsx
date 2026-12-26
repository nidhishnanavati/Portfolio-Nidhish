"use client";

import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });

    const data = await res.json();
    setStatus(data.reply || data.error);
    if (res.ok) form.reset();
  }

  return (
    <section className="max-w-md space-y-6">
      <h1 className="text-3xl font-bold">Contact Me</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="name" placeholder="Your Name" required className="border p-2.5 rounded-lg" />
        <input name="email" type="email" placeholder="Your Email" required className="border p-2.5 rounded-lg" />
        <textarea name="message" placeholder="Your Message" rows={4} required className="border p-2.5 rounded-lg" />
        <button type="submit" className="bg-black text-white py-2.5 rounded-lg font-medium">
          Send Message
        </button>
      </form>
      {status && <p className="text-sm text-gray-700">{status}</p>}
    </section>
  );
}