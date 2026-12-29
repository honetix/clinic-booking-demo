# Toranj Clinic — Clinic Booking Demo

A bilingual (Persian/English) online appointment booking demo for **Toranj Clinic**, a fictional clinic. Patients pick a service and practitioner, see free time slots on a Solar Hijri (Persian) calendar, book, and can reschedule or cancel with a tracking code. A reception admin panel manages the daily schedule, working hours, holidays and booking statuses.

**Live demo:** https://booking-demo.moeid.net

![Toranj Clinic booking homepage](docs/screenshot.webp)

## Features

- Service and practitioner selection across skin, dental, physiotherapy and nutrition
- Availability computed from working hours, breaks, holidays and existing bookings
- Solar Hijri calendar with Persian digits, plus Gregorian dates in English
- Booking confirmation code, lookup, reschedule and cancellation
- Simulated SMS-style reminders (no real messages are sent)
- Admin panel: day schedule, status changes (completed, no-show, cancelled), hours and holidays
- Automatic reset with fresh fictional sample data

## Stack

- Node.js (built-in `http` and `node:sqlite`, no npm dependencies)
- Vanilla JavaScript, HTML and CSS

## Run locally

Requires Node.js 22.13 or newer.

```bash
node server.js
# open http://localhost:5720
```

Optional environment variables: `PORT` (default `5720`) and `DATA_DIR` (default `./data`).

The demo admin login is `reception` / `toranj-demo`. It only protects fictional demo data.

## License

© Honetix Studio. All rights reserved. Published for portfolio viewing.
