import { test } from "node:test";
import assert from "node:assert/strict";
import { getAvailableSlots, calculateTotal, toTime } from "../src/booking.js";

test("formats minutes as HH:MM", () => {
  assert.equal(toTime(9 * 60), "09:00");
  assert.equal(toTime(13 * 60 + 30), "13:30");
});

test("a 45-minute cut has slots from opening until it fits before closing", () => {
  const slots = getAvailableSlots("cut");
  assert.equal(slots[0], "09:00");
  assert.equal(slots.at(-1), "18:00");
});

test("skips slots that overlap an existing booking", () => {
  const booked = [{ start: 10 * 60, end: 11 * 60 }];
  const slots = getAvailableSlots("blowout", booked);
  assert.ok(!slots.includes("10:00"));
  assert.ok(!slots.includes("10:30"));
  assert.ok(slots.includes("11:00"));
});

test("no discount at or under $100", () => {
  const { subtotal, discount, total } = calculateTotal(["cut"]);
  assert.equal(subtotal, 65);
  assert.equal(discount, 0);
  assert.equal(total, 65);
});

test("10% off orders over $100", () => {
  const { subtotal, discount, total } = calculateTotal(["color", "blowout"]);
  assert.equal(subtotal, 165);
  assert.equal(discount, 16.5);
  assert.equal(total, 148.5);
});
