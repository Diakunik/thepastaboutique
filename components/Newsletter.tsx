"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function Newsletter() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    if (!email.includes("@")) {
      setMessage("Enter a valid email address to preview the note.");
      return;
    }
    setMessage("Preview only. This form does not collect or send your email.");
    event.currentTarget.reset();
  }

  return (
    <section className="newsletter-section" aria-labelledby="news-title">
      <div className="wrap">
        <aside className="newsletter">
          <img
            className="sketch-tile news-sketch"
            src="/sketches/02-fresh-tagliatelle.webp"
            alt="Ink sketch of a nest of fresh tagliatelle and a fork"
            width={400}
            height={400}
            loading="lazy"
          />
          <div>
            <span className="eyebrow">The Pasta Boutique Letter</span>
            <h2 id="news-title">Notes on Pasta, Tools and the Italian Kitchen</h2>
            <p>New buying guides, comparisons and care notes, sent occasionally. No clutter.</p>
          </div>
          <form onSubmit={onSubmit}>
            <label className="news-label" htmlFor="news-email">Email Address</label>
            <div className="news-fields">
              <input id="news-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" />
              <button type="submit">Subscribe</button>
            </div>
            <p className="news-privacy">
              We use your email only to send the newsletter. See our <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
            {message ? <p className="news-preview" role="status">{message}</p> : null}
          </form>
        </aside>
      </div>
    </section>
  );
}
