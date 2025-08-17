# User Countdown Timer

A simple, interactive countdown timer app built with HTML, CSS, and JavaScript.  
Perfect for learning core frontend concepts: DOM manipulation, event handling, timers, and user validation.

---

##  Overview

This is a lightweight web application that lets users input a number of seconds (e.g., 3) and start a real-time countdown. The timer displays the remaining time with an animated pulse effect, logs each second decrement in a scrollable output panel, and shows error messages if invalid input is provided.

Once the countdown reaches zero, it marks completion with a "Countdown Finished!" message.

---

##  Features

- **Real-time countdown display**  
  - Animated `pulse` effect on the remaining time (`<span id="countdown">`)
  - Smooth visual feedback using CSS animations

- **Interactive form input**  
  - Input field for delay (seconds) with validation
  - `min=1`, `step=1`, required, and placeholder guidance

- **Error handling & user feedback**  
  - Shows error message if input is invalid (`NaN` or ≤0)
  - Uses `error-msg` element with fade-in animation

- **Output logging**  
  - Scrollable log panel (`#output`) that shows each second decrement
  - Each log entry slides in with animation for visual flow

- **Responsive design**  
  - Works well on mobile devices (500px breakpoint)
  - Clean, modern UI using `Inter` font and subtle shadows

---

## Tech Stack

- **HTML5**: Structure & semantics
- **CSS3**: Styling with animations (`@keyframes`, transitions)
- **JavaScript** (vanilla): DOM manipulation, event listeners, timers (`setInterval`)
- **No frameworks or libraries** – pure JS for learning fundamentals

---
