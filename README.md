<p align="center"><img src="public/sprout.svg" width="72" alt=""></p>
<h1 align="center">Chess Sprout</h1>
<p align="center">Learn chess from the first move. Practice openings, solve mate puzzles and play Stockfish or a friend.</p>
<p align="center">
  <a href="https://chess.yahaha.net/"><strong>chess.yahaha.net</strong></a> ·
  English &amp; Simplified Chinese · No account required
</p>
<p align="center">
  <a href="https://chess.yahaha.net/#lesson/board">First lesson</a> ·
  <a href="https://chess.yahaha.net/#train">Practice</a> ·
  <a href="https://chess.yahaha.net/#book">Study games</a> ·
  <a href="https://chess.yahaha.net/#play">Play</a> ·
  <a href="https://xiangqi.yahaha.net/">Xiangqi Sprout</a>
</p>

[![English course map in light mode](docs/images/home.png)](https://chess.yahaha.net/)

| Chapters | Lessons | Openings | Mate in one | Mate in two |
| :---: | :---: | :---: | :---: | :---: |
| 9 | 72 | 12 | 12 | 8 |

## Find your next move

- **Learn at your own pace.** Pick any lesson on the course map, search the list or follow a chapter in order. You can skip a lesson and come back later.
- **Practice on the board.** Select a piece, then a legal destination. Ask for a second hint to see the exact move. Shuffle drills or revisit past mistakes.
- **Study a game.** Step through a game or let it play automatically. Pause at a turning point and try to predict the next move. Compare your choice with the recorded move, then play on.

<details>
<summary>See an interactive lesson in dark mode</summary>

![A completed exercise with its explanation](docs/images/lesson.png)

</details>

The interface, lessons and commentary are available in English and Simplified Chinese. The site follows your browser language and system theme on your first visit. Use the palette button to change either. Each browser remembers your language, theme, sound and board orientation for this site. Your player profile keeps your choice of five board styles and three piece sets.

## Game library

The annotated games include [Morphy’s Opera Game](https://chesstrapguide.com/learn/opera-game-morphy-1858/) and [Anderssen’s Evergreen Game](https://arcadematechess.com/videos/anderssen-vs-dufresne-1852-evergreen-game/). Sprout explains the key moves in each game.

### Try the Italian Game

[Play the guided opening](https://chess.yahaha.net/#lesson/italian) or paste the moves below into [Study](https://chess.yahaha.net/#book) using **Import PGN**. Select **Add to my library** to replay the line.

```pgn
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. O-O d6
```

Pause after `3...Bc5`. Which pawns do the bishops attack? White’s bishop points at f7 and Black’s at f2. Each pawn has just one defender, its king. Now follow White’s next two moves to see how White supports e4 and brings the king to safety.

The importer accepts PGN or [standard algebraic notation](https://chess.yahaha.net/#lesson/notation) from the initial position. It saves the main line only, up to 500 individual moves.

## Play and save

**Computer.** Choose a side and one of five levels. Starter occasionally plays a random move. Each game saves separately and supports hints, undo, replay and resignation. [chess.js](https://github.com/jhlywa/chess.js) checks moves, including castling, en passant and all four promotions. The computer loads the unmodified single-threaded [Stockfish 19 Lite WASM](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) on demand. The app automatically draws on threefold repetition or the fifty-move rule. Export games as PGN.

**Friend.** The host moves first. Share the private invitation with one opponent. The first other player to open it takes the second seat. A WebSocket connects both players to a Cloudflare Durable Object. Games are untimed, with no takebacks. Active rooms reconnect automatically. The server clears rooms after 30 days without updates. Saved moves remain available in Study.

### One device, many players

Open the avatar menu to create, rename or switch players. Each player has a separate history.

| Option | How it works |
| --- | --- |
| Guest | Play locally without signing in. Clearing site data removes local progress. Export JSON before switching devices. Import creates a new profile. Keep backups private because they contain games and room identities, even though session cookies and sync codes are excluded. |
| Cloud sync | Enable a D1 save and store the sync code privately. Anyone with the code can access the profile. The server stores a digest and the code stays out of URLs. Restore the same profile on either chess site. A lost code with no copies or linked account cannot be recovered. |
| [Yahaha Accounts](https://auth.yahaha.net/) | Sign in, choose a player, enable cloud sync if needed, then re-enter that player’s code to confirm linking. Signing in alone links nothing. One account supports 50 profiles. A profile belongs to at most one account. Unlinking keeps the cloud save. |

Both sites share the nickname, avatar, skins, progress, replay positions and games. Each shows its own game history. Changes upload after a short delay and retry when the tab regains focus or connectivity returns. Manual sync is also available. Version checks prevent stale overwrites. The client merges progress and keeps divergent games. At the 256 KiB request limit, export a backup and start a new profile.

On shared devices, sign out of this site and the account center. Signing out here removes copies opened through the account. Remove profiles restored independently with a sync code separately.

## Run locally

Use Node.js 24.22+ or 26 and npm. This repository and [its companion](https://github.com/dofy/xiangqi-sprout) build independently. Each carries both rule sets and course sources for shared data validation. `src/variant.ts` selects the site. Test protocol changes in both repositories.

```sh
npm ci
npm test
npm run build
npm run dev
```

Vite serves the UI. To include cloud saves and friend rooms, copy `wrangler.example.json` to `wrangler.json`, supply your own D1 binding and adjust the Worker name, domains, issuer and callback for your installation.

```sh
npx wrangler d1 migrations apply DB --local
npm run check:worker
npm run local
```

<details>
<summary>Cloudflare deployment and sign-in configuration</summary>

Check the target account, routes and shared D1 database. Run `npx wrangler deploy --dry-run`. A maintainer applies outstanding migrations once per shared database with `npx wrangler d1 migrations apply DB --remote`, then runs `npm run deploy` for each site. Keep credentials, local configuration, user data and logs out of Git.

| OpenID Connect | Value |
| --- | --- |
| Issuer | `https://auth.yahaha.net/api/auth` |
| Public client | `chess-sprout` |
| Callback | `https://chess.yahaha.net/auth/callback` |
| Authorization | Code + PKCE S256, scopes `openid profile`, no client secret |

The Worker reads authorization, token, JWKS and UserInfo endpoints from the issuer’s `/.well-known/openid-configuration`. Only the configured production HTTPS host accepts sign-in. Migration `0003_oidc_transactions.sql` stores single-use requests for ten minutes, scoped to browser, client and state. The callback checks the issuer and validates the ID token’s ES256 signature, issuer, audience, timestamps, nonce and applicable authorized party. Accounts use `(iss, sub)`. UserInfo must return the same subject.

Each site sets its own seven-day Secure, HttpOnly, SameSite=Lax host cookie. The session table holds digests and no upstream tokens. Tests use temporary P-256 keys, in-memory SQLite and a mock issuer to exercise cancellation, expiry, replay, identity mismatch, duplicate linking, unlinking and logout. Use a dedicated test account for live checks across sites and browsers.

</details>

## Credits

[GPL-3.0](LICENSE) · React · Lucide · Original SVG artwork · jose · [chess.js](https://github.com/jhlywa/chess.js) · [elephantops](https://github.com/lucaferranti/elephantops) · [Stockfish.js 19.0.2 source and build scripts](https://github.com/nmrugg/stockfish.js/tree/v19.0.2). Dependencies retain their own licenses.
