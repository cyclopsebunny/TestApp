# Project To-Do Tracker

A lightweight single-page web application for managing project tasks. Track completion status, time spent, material costs, and task notes all in one place.

## Features

- Create new tasks with a name, cost estimate, and detailed notes.
- Check off tasks as they are completed.
- Built-in timer per task to measure time spent.
- Pause, resume, and reset timers whenever needed.
- Persistent storage using the browser's local storage.

## Getting Started

You can run the tracker directly from the repository without installing any dependencies.

### Option 1: Open the file directly

1. Clone or download this repository.
2. Locate `index.html` in the project directory.
3. Double-click the file (or drag it into your browser window) to open it in any modern browser.

### Option 2: Serve over HTTP (recommended for mobile access)

1. Clone the repository and open a terminal in the project directory.
2. Start a simple web server, for example with Python:

   ```bash
   python3 -m http.server 8000
   ```

3. Navigate to <http://localhost:8000/index.html> in your browser.

This approach makes it easier to test the app from other devices on the same network.

## Usage Tips

- Use the **Start Timer** and **Pause** buttons on each task card to manage time tracking.
- Select the checkbox next to a task name to mark it complete.
- The **Reset Time** button clears the recorded time for a task without removing it.
- Click **Remove** to delete a task entirely.
