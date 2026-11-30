# Dark Mode Toggle

I built this page to practice theme switching with CSS variables. It starts with the system preference, lets me choose a theme, and saves that choice in local storage.

## Try it

Open [`index.html`](index.html) and use the switch near the top of the page. The control supports keyboard input and reports when the browser blocks saving the preference.

## What I practiced

- Applying themes with CSS custom properties
- Using `prefers-color-scheme` and `matchMedia`
- Keeping a switch’s accessible state in sync with its appearance
- Handling unavailable local storage without breaking the toggle

The page uses a Google Font when online and falls back to system fonts.
