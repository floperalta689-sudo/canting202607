"use client";

import { useState } from "react";

const fields = [
  ["name", "Name", "text"],
  ["phone", "Phone", "tel"],
  ["email", "Email", "email"],
  ["date", "Date", "date"],
  ["time", "Time", "time"],
  ["guests", "Guests", "number"]
];

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="grid gap-5 border border-[#cbbca6] bg-[#f8f1e6] p-6 shadow-[0_24px_80px_rgba(43,31,20,0.12)] sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map(([name, label, type]) => (
          <label key={name} className="grid gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#9c642e]">
            {label}
            <input
              required
              name={name}
              type={type}
              min={name === "guests" ? 1 : undefined}
              className="min-h-12 border border-[#cbbca6] bg-[#efe7d8] px-4 text-base normal-case tracking-normal text-[#17120d] outline-none transition focus:border-[#9c642e] focus:bg-[#fff7ea]"
            />
          </label>
        ))}
      </div>
      <label className="grid gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#9c642e]">
        Notes
        <textarea
          name="notes"
          rows={5}
          className="border border-[#cbbca6] bg-[#efe7d8] px-4 py-3 text-base normal-case tracking-normal text-[#17120d] outline-none transition focus:border-[#9c642e] focus:bg-[#fff7ea]"
        />
      </label>
      <button className="rounded-full bg-[#d6a66a] px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-[#17120d] transition hover:bg-[#17120d] hover:text-[#f8efe1]">
        Request Reservation
      </button>
      {submitted ? (
        <p className="border border-[#9c642e]/30 bg-[#efe7d8] p-4 text-[#4c4033]">
          Thank you. Your reservation request has been received. Our team will confirm by phone or email.
        </p>
      ) : null}
    </form>
  );
}
