import { useState } from "react";
import { Link } from "react-router-dom";
import { config } from "../lib/config";
import { supabase } from "../lib/supabase";
import { bookingConfirmation } from "../bookingResponse";
import "./Assessment.css";

function isWeekendDateTimeLocal(value) {
  if (!value || !value.includes("T")) return false;
  const [datePart] = value.split("T");
  const [y, mo, d] = datePart.split("-").map(Number);
  if (!y || !mo || !d) return false;
  const day = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
  return day === 0 || day === 6;
}

function easterSundayUtc(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function formatYmdUtc(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addUtcDays(baseDate, days) {
  const date = new Date(baseDate.getTime());
  date.setUTCDate(date.getUTCDate() + days);
  return date;
}

function belgianHolidaySet(year) {
  const easter = easterSundayUtc(year);
  return new Set([
    `${year}-01-01`,
    `${year}-05-01`,
    `${year}-07-21`,
    `${year}-08-15`,
    `${year}-11-01`,
    `${year}-11-11`,
    `${year}-12-25`,
    formatYmdUtc(addUtcDays(easter, 1)),
    formatYmdUtc(addUtcDays(easter, 39)),
    formatYmdUtc(addUtcDays(easter, 50)),
  ]);
}

function isBelgianHolidayDate(datePart) {
  if (!datePart) return false;
  const [y] = datePart.split("-").map(Number);
  if (!y) return false;
  return belgianHolidaySet(y).has(datePart);
}

function isWithinBookingHours(value) {
  if (!value || !value.includes("T")) return false;
  const [, timePart] = value.split("T");
  const [h = "", m = ""] = timePart.split(":");
  const hour = Number(h);
  const minute = Number(m);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
  if (hour < 9) return false;
  if (hour > 17) return false;
  if (hour === 17 && minute > 0) return false;
  return true;
}

function getBookingDateTimeError(value) {
  if (!value || !value.includes("T")) return "";
  const [datePart] = value.split("T");
  if (isWeekendDateTimeLocal(value)) {
    return "Weekend bookings are not available. Please choose Monday to Friday.";
  }
  if (isBelgianHolidayDate(datePart)) {
    return "Bookings are not available on public holidays.";
  }
  if (!isWithinBookingHours(value)) {
    return "Bookings are available only between 09:00 and 17:00.";
  }
  return "";
}

export default function Assessment() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDateTime, setPreferredDateTime] = useState("");
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !preferredDateTime.trim()) {
      setSubmitError("Please fill in your name, email, and preferred date/time.");
      return;
    }

    const bookingDateError = getBookingDateTimeError(preferredDateTime);
    if (bookingDateError) {
      setSubmitError(bookingDateError);
      return;
    }

    setSubmitError("");
    setSubmitting(true);

    try {
      if (!supabase) {
        throw new Error("Supabase is not configured.");
      }

      const { data, error } = await supabase.functions.invoke(config.supabase.bookingFunctionName, {
        body: {
          fullName,
          email,
          company: "",
          service: "assessment",
          message,
          preferredDateTime,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels",
        },
      });

      setConfirmation(bookingConfirmation(data, error));
      setFullName("");
      setEmail("");
      setPreferredDateTime("");
      setMessage("");
    } catch (err) {
      console.error("Booking submission failed", err);
      setSubmitError("We could not confirm your request. Please contact info@guecyber.com instead; your request may already have been received.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="assessment-page">
      <section className="assessment-hero">
        <div className="assessment-grid"></div>
        <div className="assessment-glow"></div>
        <div className="assessment-wrap">
          <div className="assessment-copy">
            <p className="assessment-label">// Book Your Assessment</p>
            <h1>Free Introductory Security Assessment</h1>
            <p className="assessment-subtitle">
              Start with a short, practical review of your current setup. This is designed to surface obvious gaps,
              clarify priorities, and identify whether you need support with IT operations, software delivery, or
              security fundamentals.
            </p>
            <div className="assessment-note">
              We will confirm your preferred slot by email and send a calendar invite.
            </div>
            <div className="assessment-details">
              <div className="assessment-detail-card">
                <strong>Best for</strong>
                <span>SMEs, founders, and teams who need a clearer technical or security starting point.</span>
              </div>
              <div className="assessment-detail-card">
                <strong>What we cover</strong>
                <span>Current pain points, obvious risks, tooling gaps, and the next most useful actions.</span>
              </div>
              <div className="assessment-detail-card">
                <strong>After the call</strong>
                <span>You leave with a simpler view of priorities and whether a follow-up engagement makes sense.</span>
              </div>
            </div>
          </div>

          <div className="assessment-card">
            <div className="assessment-card-head">
              <h2>Request your slot</h2>
              <p>Tell us when you would like to speak and include any context that will help us prepare.</p>
            </div>
            {!confirmation ? (
              <form onSubmit={handleSubmit} className="assessment-form">
                <label htmlFor="assessment-name">Full Name</label>
                <input
                  id="assessment-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />

                <label htmlFor="assessment-email">Email</label>
                <input
                  id="assessment-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label htmlFor="assessment-datetime">Preferred Date and Time</label>
                <input
                  id="assessment-datetime"
                  type="datetime-local"
                  value={preferredDateTime}
                  onChange={(e) => {
                    const value = e.target.value;
                    setPreferredDateTime(value);
                    setSubmitError(getBookingDateTimeError(value));
                  }}
                  required
                />

                <label htmlFor="assessment-message">What would you like help with?</label>
                <textarea
                  id="assessment-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />

                <p>Read our <Link to="/privacy">Privacy Policy</Link> for information about how we handle your request.</p>

                {submitError ? <p className="assessment-error" role="alert">{submitError}</p> : null}

                <button type="submit" className="assessment-submit" disabled={submitting}>
                  {submitting ? "Submitting..." : "Request Assessment"}
                </button>
              </form>
            ) : (
              <div className="assessment-success" role="status">
                <h2>Request Received</h2>
                <p>{confirmation}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
