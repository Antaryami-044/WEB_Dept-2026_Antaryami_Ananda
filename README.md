# Campus Hub — Vibe Coding Submission

A responsive and accessible single-page application designed to browse and filter campus events. This project was built for the Vibe Coding by Unstop final evaluation round.

## ✨ Features

-   **Fully Responsive:** Modern, mobile-first design that adapts seamlessly from 300px mobile devices to large desktop screens.
-   **Dark/Light Mode:** A theme toggle that respects user's system preference on first load and persists their choice in local storage.
-   **Live Search/Filter:** Instantly filter events by title or club name with a dynamic search bar.
-   **Interactive UI:**
    -   Clean, card-based layout for events.
    -   Expandable event cards (only one card can be expanded at a time).
    -   Smooth CSS transitions for a polished user experience.
-   **High Accessibility:**
    -   "Skip to main content" link for keyboard navigators.
    -   Proper use of ARIA attributes (`aria-expanded`, `aria-controls`, `aria-pressed`, `role="status"`) for screen reader compatibility.
    -   Visible focus indicators for all interactive elements.

## 📁 Project Files

-   `index.html` — The main HTML structure of the application.
-   `style.css` — Contains all styles, including responsiveness, theming, and animations.
-   `script.js` — Handles all interactivity, data fetching, filtering, and theme management.
-   `events.json` — Sample data source for the campus events.
-   `README.md` — This project guide.
-   `NOTES.txt` — A disclosure of AI assistance used during development.

## 🚀 How to Run

No special setup is required. Simply follow these steps:

1.  Ensure all project files are in the same folder.
2.  Open the `index.html` file in any modern web browser (like Chrome, Firefox, or Edge).

The application will load the event data from `events.json` and be fully interactive.

## 🛠️ Built With

-   **HTML5**
-   **CSS3** (Custom Properties, Flexbox, Grid)
-   **Vanilla JavaScript** (ES6+, Fetch API, Local Storage)