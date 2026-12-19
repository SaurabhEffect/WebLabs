# Search Bar

I made an expandable search that filters a short fruit list as I type. Voice input is an optional browser feature; the rest of the search works without it.

## Try it

Open [`index.html`](index.html), open the search, and type a fruit name. Press Escape to close the search.

When voice search is supported, the browser asks for microphone access. Speech recognition is handled by the browser’s implementation and may use its provider; this project does not send search text to its own server.

## What I practiced

- Filtering a list from an input event
- Building an expandable control with keyboard support
- Feature-detecting the Web Speech API
- Giving the user useful feedback when speech recognition is unavailable or denied
