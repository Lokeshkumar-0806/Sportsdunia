# Sport Leaderboard

A lightweight Expo/React Native app that showcases a cricket-themed MVP leaderboard. Player scores are calculated from event data (wickets, run milestones, boundaries) loaded from local JSON files, then rendered in a polished, mobile-friendly UI with a quick toggle for highlighting top performers.

## Features
- Renders a ranked MVP leaderboard using local JSON datasets (`data/players.json`, `data/events.json`).
- Applies a simple scoring algorithm for wickets, boundaries, and batting milestones.
- Toggle between the full list and top performers (players with scores ≥ 20).
- Uses Expo for fast development and device/emulator previews.

## Project Structure
```
SportLeaderboard/
├── App.js                 # Launches the leaderboard screen
├── screens/LeaderboardScreen.js
├── data/events.json       # Match events that drive scoring
├── data/players.json      # Player roster metadata
└── package.json           # Expo scripts and dependencies
```

## Scoring Rules
| Action               | Points |
|----------------------|--------|
| `TAKE_WICKET`        | 20     |
| `50_RUNS_MILESTONE`  | 15     |
| `HIT_SIX`            | 2      |
| `HIT_FOUR`           | 1      |

## Getting Started
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Start the Expo development server:
   ```powershell
   npm start
   ```
3. Launch on your preferred platform:
   - `npm run android`
   - `npm run ios`
   - `npm run web`

> **Tip:** Install the Expo Go app on your device to scan the QR code printed in the terminal for quick previews.

## Customizing the Leaderboard
- Update `data/players.json` to add or rename players (ensure each has a unique `id`).
- Append new match events in `data/events.json` to adjust scores. Each event references `playerId` and an `action` listed in the scoring rules.
- Extend `getPoints` in `screens/LeaderboardScreen.js` if you introduce new action types.

