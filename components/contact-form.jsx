"use client";

import { useState } from "react";

export default function ContactForm({ email, linkedIn }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function prepareMessage(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const subject = data.get("subject").trim();
    const message = data.get("message").trim();
    if (!name || !subject || !message) {
      setDraft("");
      setStatus("Enter your name, a subject, and a message.");
      return;
    }
    const body = `${message}\n\n${name}\n${data.get("email").trim()}`;
    setDraft(`Subject: ${subject}\n\n${body}`);
    setStatus("Draft ready.");
    if (email) window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Draft copied. Paste it into a LinkedIn message.");
    } catch {
      setStatus("Select and copy the text in the draft box.");
    }
  }

  return (
    <form className="panel contact-form" onSubmit={prepareMessage}>
      <h2>Write a message</h2>
      <p>{email ? "Prepare a draft to send from your email app." : "Prepare a draft you can copy and send on LinkedIn."}</p>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" required maxLength={150} /></label>
      <label>Message<textarea name="message" rows={5} required maxLength={2000} /></label>
      <button className="button" type="submit">Prepare draft</button>
      {draft && <div className="draft">
        <label>Message draft<textarea value={draft} readOnly rows={5} /></label>
        <div className="actions"><button className="button secondary" type="button" onClick={copyDraft}>Copy draft</button><a className="button secondary" href={linkedIn}>Open LinkedIn profile</a></div>
      </div>}
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
