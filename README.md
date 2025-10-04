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

**Important:** Due to browser security policies (CORS), this project cannot be run by opening the `index.html` file directly from your file manager. It **must be served by a local web server** for the event data to load correctly.

Here are two easy ways to do this:

### Option 1: Using VS Code & Live Server (Recommended)

1.  Make sure you have the [**Live Server**](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension installed in VS Code.
2.  In the VS Code file explorer, right-click on `index.html`.
3.  Select **"Open with Live Server"**. This will automatically open the project correctly in your browser.

### Option 2: Using Python

If you have Python installed, you can use its built-in web server.

1.  Open your terminal or command prompt and navigate to the project folder.
2.  Run this command: `python -m http.server`
3.  Open your web browser and go to the address `http://localhost:8000`.

## 🛠️ Built With

-   **HTML5**
-   **CSS3** (Custom Properties, Flexbox, Grid)
-   **Vanilla JavaScript** (ES6+, Fetch API, Local Storage)