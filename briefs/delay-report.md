# Brief · Report a delay

Who: a gate agent at YVR.
Goal: report a delay in under a minute, so the duty manager sees it on the dashboard.

Screens
1. Pick the flight (today's departures).
2. Reason and new departure time.
3. Review, then submit.
4. Done. The duty manager's dashboard shows it under Needs attention.

Edge cases
- No reason chosen.
- A new time after the airport's night curfew (no departures after 23:30, prototype rule).
- Passengers with tight connections on the delayed flight.

Prototype only: mock data in one file, no back end.
