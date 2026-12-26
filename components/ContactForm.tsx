"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Preview only. This form does not send or store your message. Email hello@thepastaboutique.com instead.");
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" type="text" autoComplete="name" />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={6} />
      <button className="btn btn-primary" type="submit">Send Message</button>
      {message ? <p className="form-note" role="status">{message}</p> : null}
    </form>
  );
}
