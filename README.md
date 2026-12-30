# Smart Counter

A clean, modular Vanilla JavaScript streak counter with `localStorage` persistence, defensive input clamping, milestone progress tracking, and event delegation.

## Features

- **Increment, Decrement & Reset:** Single `.btn-card` event listener routes actions using `data-action` attributes (`increment`, `decrement`, `reset`).
- **Floor Limit Guard:** Prevents the count from dropping below `0` (`floorLimit`).
- **Milestone Tracking:** Tracks progress toward a target of `10` (`targetLimit`), updates the progress bar width (capped at `100%`), and switches encouragement/unlock messages.
- **Persistent State:** Automatically loads and saves sanitized integer values to `localStorage` under the `"Counter"` key.
- **Responsive UI:** Centered card layout with Poppins typography and a mobile stack breakpoint at `500px`.

## Project Structure

```text
.
├── index.html
├── style.css
├── script.js
└── UI-DESIGN.png