# Digital Clock

A digital clock that shows the current time and date and updates automatically every second. Pick a time zone and switch between 12-hour and 24-hour display.

## Features

- Live time, updated every second
- Full date display (weekday, month, day, year)
- 12-hour / 24-hour toggle
- Time zone selector (India, Singapore, Dubai, Tokyo, London, Paris, New York, Los Angeles, Sydney, UTC, or your local zone)
- Remembers your choices with Local Storage
- Responsive layout with a glowing neon style

## Tech stack

HTML5, CSS3, vanilla JavaScript (uses the built-in `Intl.DateTimeFormat`; no libraries).

## How to run

Open `index.html` in any modern browser, or serve the folder locally:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Live demo

https://YOUR-USERNAME.github.io/digital-clock/

## Project structure

```
digital-clock/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## License

MIT. See [LICENSE](LICENSE).
