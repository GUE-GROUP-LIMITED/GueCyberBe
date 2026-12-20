import test from "node:test";
import assert from "node:assert/strict";
import { bookingConfirmation } from "./bookingResponse.js";

test("confirms successful delivery and describes partial outcomes", () => {
  assert.match(bookingConfirmation({ ok: true, mailSent: true, persisted: true }), /received/);
  assert.match(bookingConfirmation({ ok: true, mailSent: false, persisted: true }), /saved.*notification/);
  assert.match(bookingConfirmation({ ok: true, mailSent: true, persisted: false }), /sent by email/);
});

test("does not claim success without a confirmed delivery channel", () => {
  for (const response of [null, { ok: true, mailSent: false }, { ok: false, mailSent: false, persisted: false }]) {
    assert.throws(() => bookingConfirmation(response), /could not confirm/);
  }
});

test("does not claim success when the request fails", () => {
  assert.throws(() => bookingConfirmation({ ok: true, mailSent: true }, new Error("network")), /could not confirm/);
});
