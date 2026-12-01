# Luxe Studio Booking

Online booking for Luxe Studio, a hair salon in Miami. Customers pick a service, a day and a time slot, and get a booking summary with the total price.

## Run it

Open `index.html` in a browser. No install needed.

## Tests

```bash
npm test
```

Uses Node's built-in test runner (Node 18+).

## Project layout

- `index.html`, `styles.css`: the booking page
- `src/services.js`: services, prices and durations
- `src/booking.js`: time slots, totals and discounts
- `src/app.js`: connects the page to the booking logic
- `tests/`: unit tests
- `SPEC.md`: what we are building next
