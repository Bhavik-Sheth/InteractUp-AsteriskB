"use client";

import { useState, type FormEvent, type RefObject } from "react";
import { IMMERSION } from "@/lib/content";
import styles from "./Immersion.module.css";

type Props = { ref: RefObject<HTMLDialogElement | null>; students: number; days: number };

export default function ProposalDialog({ ref, students, days }: Props) {
  const [waUrl, setWaUrl] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const cohort = Number(get("cohort")) || students;
    const msg = [
      "New InteractUp Immersion Inquiry",
      `Institution: ${get("univ")}`,
      `Coordinator: ${get("coord")} (${get("phone")}, ${get("email")})`,
      `Cohort: ${cohort} students | Duration: ${days} days`,
      `Preferred Month: ${get("month") || "Upcoming Term"}`,
      `Starting Estimate: ₹${(cohort * days * IMMERSION.ratePerDay).toLocaleString("en-IN")}`,
    ].join("\n");
    const url = `https://api.whatsapp.com/send?phone=${IMMERSION.whatsapp}&text=${encodeURIComponent(msg)}`;
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="proposal-title" onClose={() => setWaUrl("")}>
      <button type="button" className={styles.close} aria-label="Close" onClick={() => ref.current?.close()}>×</button>
      {waUrl ? (
        <div className={styles.form}>
          <h3 id="proposal-title" className="title uppercase">Opening WhatsApp...</h3>
          <p className="body-sm">If WhatsApp did not open automatically, use the button below to send your details directly.</p>
          <a className="btn" href={waUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp now</a>
          <button type="button" className="btn btn--paper" onClick={() => ref.current?.close()}>Back to page</button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={submit}>
          <div className="eyebrow">FOR INSTITUTIONS</div>
          <h3 id="proposal-title" className="title uppercase">Request University Proposal</h3>
          <p className="body-sm">Share your cohort details to receive a customized itinerary and institutional quote.</p>
          <label>University / College Name<input name="univ" required placeholder="e.g. School of Management / Engineering" /></label>
          <div className={styles.formRow}>
            <label>Faculty / Coordinator<input name="coord" required placeholder="Your name" /></label>
            <label>Official Email<input name="email" type="email" required placeholder="faculty@university.edu" /></label>
          </div>
          <label>Phone / WhatsApp Number<input name="phone" type="tel" required placeholder="+91 98XXXXXXXX" /></label>
          <div className={styles.formRow}>
            <label>Cohort Size<input key={students} name="cohort" type="number" min={15} max={200} defaultValue={students} /></label>
            <label>Preferred Month<input name="month" placeholder="e.g. November / January" /></label>
          </div>
          <button type="submit" className="btn">Continue to WhatsApp</button>
        </form>
      )}
    </dialog>
  );
}
