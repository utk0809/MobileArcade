<p align="center">
  <h1>MobileArcade</h1>
</p>

### Play now at [mobilearcade.com](https://mobilarcade.com/)

mobilearcade is a lobby service and launcher for mobile web party games.

# MobileArcade

## 📱🎮 For Developers

### Add Your Game to MobileArcade:

1. Make sure your game supports mobile controls and does not require login or registration.
2. Add an API to your game that creates a new room/lobby when called.
3. Copy `config/games/_template.ts` and fill it out for your game.
4. That's pretty much it. Submit a PR! If you'd like more detail, keep reading.

### What is MobileArcade?

MobileArcade makes it easy for players to discover and jump into your multiplayer games using their phones as controllers. Players can seamlessly switch between different games without manually entering codes or opening multiple websites. 
All game pages are loaded in an `iframe`, meaning your game's cookies, local storage, analytics, and advertising continue working independently.

MobileArcade aims to bring people together for casual and party play, with a focus on quick setup and frictionless phone-based controls. The MobileArcade name reflects the platform's emphasis on mobile-friendly multiplayer experiences.

Games are added to MobileArcade via config files located . By looking at the config files of other games, you can see how they are integrated with MobileArcade.

### Ensuring Compatibility

For your game to work with MobileArcade, there must be:

- A way for MobileArcade to generate a new party, either:
    - An API endpoint that MobileArcade can call (e.g.  returning a game code like `abcd`)
    - Generating a random ID that your game accepts as a valid room code.
- A way to construct a link to join a game using that game code (e.g.opens the same lobby for all players).

### Creating a Config File

The most important function is `connectToGame`, which should:
- Be async and allow you to fetch codes, URLs, etc.
- Return URLs to open your game for both host and players.
- Optionally accept additional query parameters (see template for details).

### Automatic Query Parameters

MobileArcade automatically adds query parameters to your game's URL (e.g. `?mobilearcade=true&name=Mary&ishost=true`). Use these to:
- Detect when your game is run from MobileArcade
- Hide your own room code UI or "Play on MobileArcade" buttons if `mobilearcade=true`
- Get the player name from `name`
- Optionally distinguish host from other players with `ishost`

---

## 📱 Multiplayer By Phone

**MobileArcade games are designed for true multiplayer, with players joining and controlling all games directly from their phones.**  
No PC is needed for each player—host a game on a central device and everyone connects and plays using their own phone!

---

## About

This project is developed by Utkarsha Thakur, bringing easy mobile controls and quick multiplayer game setup to everyone.

---

## 🛠️ Technology Stack

This is a [Next.js](https://nextjs.org/) project . Includes:

- Typescript
- ESLint & Prettier
- Husky commit hooks
- Jest & react-testing-library

### Getting Started

1. Run the development server:
    ```
    npm run dev
    ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser to access MobileArcade.

You can edit the page by modifying `pages/index.js`. The page auto-updates as you save.

### Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

---

### Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

### Learn More

To learn more about Next.js, take a look at the following resources:

-   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
-   [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
