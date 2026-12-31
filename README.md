# Top Flight Daily

An unofficial Premier League open-answer quiz. Every UTC day, everyone gets the same seven questions. There are 112 prompts in the pool, arranged as a shared 16-day rotation. Questions cover clubs, well-known players, managers, stadiums, league history and basic football facts. The bank avoids questions about individual match results.

A correct answer scores 1×, 2× or 3× according to its curated popularity tier. Each day also has a shared eight-ground route; the player marker advances along it in proportion to the score earned. Wrong guesses cost nothing. Players have 25 seconds per question by default, can ask for a hint, pass, or switch the timer off immediately in Settings.

## Privacy and data

The quiz is a static site with no account or backend. Progress, settings and journal history stay in the browser’s local storage. Answers are checked in the browser and are not sent to a server. Common surnames are accepted for player and manager answers where they identify a listed answer. The answer tiers are editorial estimates, not live crowd percentages. A future crowd-based rarity mode would need a backend that stores anonymized answer counts.

## Local use

Open `index.html` in a browser or serve this directory with a static web server. The app also registers a small service worker so it can reopen offline after its first load.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root on pushes to `main` and on manual runs. Pages needs to be enabled for this repository and set to use GitHub Actions.

The project is a fan-made quiz and is not affiliated with the Premier League or its clubs.
