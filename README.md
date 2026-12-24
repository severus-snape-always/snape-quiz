# Always — A Severus Snape Trivia Quiz

A small fan-made trivia quiz about Professor Severus Snape. Ten original questions, shuffled every round, with instant feedback and a final verdict.

## Play

Open `index.html` in any browser. No build step, no dependencies, no tracking.

Or serve it locally:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How it works

- `index.html` — page structure
- `style.css` — dark emerald classroom theme, responsive
- `quiz.js` — questions, shuffling, scoring, verdicts, copy-result button

Questions are stored as plain data at the top of `quiz.js`, so adding your own is easy: copy an entry, change the text, keep four options and the index of the correct one.

## Test

```sh
node test.js
```

Checks that every question has four unique options, a valid answer index, and an explanation.

## Disclaimer

Unofficial fan project. Not affiliated with or endorsed by J.K. Rowling, Warner Bros., or the Wizarding World. All questions are original; no book or film text or images are used.

## Licence

MIT — see [LICENSE](LICENSE).
