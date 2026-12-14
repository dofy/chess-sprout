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

## How the mate exercises work

The 20 exercises include 18 diagrams from [Lichess Practice](https://lichess.org/practice), plus the finishes of [Morphy’s Opera Game](https://chesstrapguide.com/learn/opera-game-morphy-1858/) and [Anderssen’s Evergreen Game](https://arcadematechess.com/videos/anderssen-vs-dufresne-1852-evergreen-game/). Start with [Arabian mate](https://chess.yahaha.net/#lesson/mate1-arabian), then try [the Evergreen finish](https://chess.yahaha.net/#lesson/mate2-evergreen) against both defenses.

Each lesson links to its source. Open **View original position** on a simplified exercise to see which pieces were omitted. The remaining pieces stay on their original squares. The first hint explains a tactical idea and the second shows a move. After solving a puzzle with several defenses, choose a different reply to practice it directly.

The tests enumerate legal first moves, replies and mating finishes, compare the winning line with the source and check each non-king piece by removing it in turn. New diagrams have separate progress records. Old numbered links still open the corresponding slot.

## Find your next move

- **Learn at your own pace.** Pick any lesson on the course map, search the list or follow a chapter in order. You can skip a lesson and come back later.
- **Practice on the board.** Select a piece, then a legal destination. Ask for a second hint to see the exact move. Shuffle drills or revisit past mistakes.
- **Read the hints.** A gold rim marks the piece to move. Green corners frame the destination, with a gold diamond on an empty square. After you select a piece, green dots show other legal moves and red rings show captures.
- **Study a game.** Step through a game or let it play automatically. Pause at a turning point and try to predict the next move. Compare your choice with the recorded move, then play on.

<details>
<summary>See an interactive lesson in dark mode</summary>

![A completed exercise with its explanation](docs/images/lesson.png)

</details>

The interface, lessons and commentary are available in English and Simplified Chinese. The site follows your browser language and system theme on your first visit. Use the palette button to change either. Each browser remembers your language, theme, sound and board orientation for this site. Your player profile keeps your choice of five board styles and three piece sets.

## Opening decisions and endgame challenges

[Opening decisions](https://chess.yahaha.net/#train/openings) has eight positions to play from both sides. Try [the Blackburne Shilling trap](https://chess.yahaha.net/#train/co-shilling) or defend the Two Knights as Black. Lines draw on Chess Trap Guide’s [Italian Game](https://chesstrapguide.com/learn/openings/italian-game/) and [Fried Liver Attack](https://chesstrapguide.com/trap/fried-liver-attack/). Look at the last moves, play a reply and step through the consequences. Request a clue, then a destination if you need it. A legal choice outside the examples stays ungraded. Try it against a friend or the computer.

[Endgame challenges](https://chess.yahaha.net/#train/endgames) includes seven starting diagrams. The positions come from [Lichess Practice](https://lichess.org/practice). Play the ladder, queen and rook mates, key squares, opposition, Lucena and Philidor. Try [holding the opposition](https://chess.yahaha.net/#train/ce-opposition) to see how stalemate can save a draw. Step through a demonstration, or pick a difficulty and start from the diagram. Demonstrations may stop at a key position. Computer replies can vary.

The result counts when you play a computer game from the exact starting position as the specified side. A separate continuation from the same position and side also counts. A completed example, a friend room or a replay alone earns no credit. Open the exercise again to resume the latest unfinished attempt. Earlier successes remain visible. No database migration is needed.

[Progress](https://chess.yahaha.net/#stats) shows six recent items per page, including these exercises. Search by title or chapter, or filter by completion. Each item appears once with its most recent activity time.

## Game library

The annotated games include [Morphy’s Opera Game](https://chesstrapguide.com/learn/opera-game-morphy-1858/) and [Anderssen’s Evergreen Game](https://arcadematechess.com/videos/anderssen-vs-dufresne-1852-evergreen-game/). Sprout explains the key moves in each game.

### Try the Italian Game

[Play the guided opening](https://chess.yahaha.net/#lesson/italian) or paste the moves below into [Study](https://chess.yahaha.net/#book) using **Import game or position**. Select **Add to my library** to replay the line.

```pgn
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. O-O d6
```

Pause after `3...Bc5`. Which pawns do the bishops attack? White’s bishop points at f7 and Black’s at f2. Each pawn has just one defender, its king. Now follow White’s next two moves to see how White supports e4 and brings the king to safety.

### Import a game or endgame

Open [Study](https://chess.yahaha.net/#book) → **Import game or position**. Paste text or choose a file, then select **Add to my library**. Try this rook ending with Black to move on move 17.

```text
7k/8/8/8/8/8/4K3/6R1 b - - 0 17
```

Play **17... Kh7 18. Kf3** and choose **Save line**. The starting diagram remains in your library alongside the new line. To branch from a recorded game, pause at a position and choose **Explore here**. You can play both colors, undo moves, reset or return to the original game.

| Format | What it contains |
| --- | --- |
| PGN | The main line in [standard algebraic notation](https://chess.yahaha.net/#lesson/notation), including SetUp and FEN headers for nonstandard starts. |
| FEN | The displayed position, side to move, castling and en passant rights, and move counters. For a board diagram alone choose the side to move. Missing rights default to none. |
| TXT | Numbered SAN moves with a FEN header for custom positions. |
| UCI | Coordinate moves such as `e2e4 e7e5`. Export uses `position startpos moves ...` or `position fen ... moves ...`. |

**Export game** in Study, computer games and friend games lets you preview, copy or download each format. FEN exports just the position currently on the board. The other formats export the full main line. Import takes one game, up to 500 individual moves, 32,000 text characters and 1 MiB per file. It saves the starting position, main line and supplied result. Annotations, alternative lines and player tags are omitted. Invalid imports leave existing records intact. Files stay on the device. Saved games and positions sync after sign-in.

## Play and save

**Sound.** Selection, moves, captures, checks, hints, undo and results have different sounds. Friend games play the result for your seat, including resignation. Use the speaker button to mute or the palette button to adjust the volume. Each browser remembers its setting. Sounds are synthesized on the device and work offline after the first interaction.

**Play from here.** In the game library, import a position or pause any replay at the move you want. You can also try a few moves on the board first. Choose **Play from here**, pick White or Black and a difficulty, then select **Start game**. The position determines who moves next. The computer plays first if you take the opposite side. The new game appears in **Play → My games** and keeps the position and move counters. Undo stops at your first turn. Repetition counting starts over. Your original record and study progress stay intact. For a finished position, step back to a playable move.

**Computer.** Choose a side and one of five levels. Starter occasionally plays a random move. Each game saves separately and supports hints, undo, replay and resignation. [chess.js](https://github.com/jhlywa/chess.js) checks moves, including castling, en passant and all four promotions. The computer loads the unmodified single-threaded [Stockfish 19 Lite WASM](https://github.com/nmrugg/stockfish.js/tree/v19.0.2) on demand. The app automatically draws on threefold repetition or the fifty-move rule. Choose PGN, TXT or UCI to export a game, or FEN to save the current position.

**Invite a friend from a position.** Open an imported endgame or pause any game in the library. You can try a variation first. Select **Invite a friend**, choose your side and select **Create room**. Select **Copy invite** and send the link privately to the other player. The side to move comes from the board, so either player may move first. The separate room starts with the selected position and its counters. Earlier moves, annotations and later answers stay private. Repetition counting starts over. You can also create a new invitation while replaying a game. Each player can reopen the saved game in **My games** or export its new line. The original stays unchanged.

**Play a friend.** Start a game in Play. Choose **Copy invite** and send the link privately to your opponent. For a standard game created in Play, the host moves first. The first other player to open the invitation takes the second seat. Games are untimed, without takebacks.

- **Watch.** Use **Copy viewer link** to invite spectators for live viewing and replay, even before the second player arrives. Extra visitors to a full room also watch. Viewers cannot play, resign or claim a seat. Watching adds nothing to My games. Everyone in the room can see both players’ names, avatars, sign-in badges and connection status.
- **Resume.** An offline player keeps their seat. Use **Copy resume link** to send them a link back to the game. They can also return from **My games**. Guests need the original browser and its site data. Sign in there and finish syncing before changing devices. Signing in from the room returns you to the same game. On another device, use the same Yahaha account.
- **Switch devices.** A second tab or device opens in read-only mode while the other is active. Confirm **Take control here** to move control to this device. The previous device can keep watching and replaying.

A Cloudflare Durable Object stores the game, player profiles and room-specific seat proofs. WebSockets reconnect automatically. The room expires 30 days after the last new seat, move or resignation. Watching and reconnecting do not reset that timer. Saved moves remain available in Study.

### One player, automatic sync

New guests get a random avatar, background and matching nickname. Tap your avatar and choose **Edit profile**. Changing the avatar updates the name, for example from **Clever Fox** to **Clever Penguin**. Type your own name to keep it across avatar changes. The dice beside the name choose a new adjective and reconnect the name to your avatar. Background colors are independent. Select **Save** to keep your choices on this device.

After sign-in, choose **Edit profile** to change your name and avatar. Save your changes in [Yahaha Accounts](https://auth.yahaha.net/) and return to either chess tab. The display name and avatar refresh without another sign-in. Your sign-in username stays separate.

| When | What happens |
| --- | --- |
| Before sign-in | Each site keeps one guest profile in this browser. Lessons and games stay on this device. |
| First sign-in | The current guest profile becomes your account save. If you already have a save, the site merges your progress and games automatically. |
| Another device or the other chess site | Sign in with the same Yahaha account to resume. Both sites share one profile, while each displays its own course and game history. |
| Sign-out | The site finishes uploading pending changes and opens a fresh guest profile. On a shared device, also sign out of the other chess site and Yahaha Accounts. |

Only a guest profile you explicitly saved can replace untouched registration defaults on the first chess sign-in. An untouched guest keeps the account's generated profile. Later sign-ins always use the account's name and avatar while guest progress and games still merge.

### What follows you

| Data | Where it lives |
| --- | --- |
| Lessons, training results, study positions and games | One encrypted browser cache per site. Sign in to merge with your shared D1 player. |
| Board colors and piece styles | Local for guests. Shared across both chess sites and devices after sign-in. |
| Language and light or dark appearance | Per site in this browser, read before first paint from localStorage. |
| Sound, mute and orientation | Per site in the encrypted browser snapshot. |

**Automatic merge.** Each device contributes its guest activity at sign-in. An untouched device keeps your cloud settings. A changed record uploads after 650 ms of inactivity. The app checks for changes when opened, refocused or reconnected. If a sync fails, open **My profile** and select **Retry**. Completed lessons survive concurrent edits. Error counts keep the larger value. Different continuations of one game are saved separately.

**Local privacy.** IndexedDB holds an AES-256-GCM snapshot and a non-extractable Web Crypto key scoped to this browser and origin. Each write uses a new random IV. The snapshot includes queued changes. Expired sessions park those changes for the same account only. A storage failure shows a warning without falling back to plaintext. Encryption cannot protect against scripts already running on this origin or a person using an unlocked browser.

Sign in and check that sync finished before clearing site data. Clearing storage removes unsynced guest activity and its local key. Player backup files are no longer supported. Game notation import and export remain available for study.

### Incremental sync

The two Workers share one D1 database. The session determines the owner from the issuer and subject. The account service supplies the current name and portrait over a private binding.

| Table | Contents |
| --- | --- |
| `player_profiles` | One player ID and revision counter per owner |
| `player_settings` | Board and piece styles |
| `lesson_progress` | Position and time per lesson |
| `training_stats` | Error count and completion time per lesson |
| `book_progress` | Reading position and completion per score |
| `games` | One row per game with moves, variant, seat, result and optional starting FEN for either variant |

`GET /api/account` checks the current revision. A first sign-in initializes the player via `POST /api/save`. `GET /api/save?since=42` returns up to 20 records newer than revision 42, ordered by revision. Each page advances the cursor. A move uploads just the changed game, including its move list. `PATCH /api/save` carries up to 20 changed records and 128 KiB per batch. A guarded D1 batch commits all changes and advances the cursor. On a stale revision the app pulls changes, merges and retries. The former 256 KiB whole-save limit is gone.

## Install the app

Open the site online and choose **Install app** when available, or use your browser’s install menu. On iPhone and iPad, choose **Share → Add to Home Screen**.

Once the first download finishes, lessons, puzzles and games against the local Stockfish engine work offline. Sign-in, cloud sync and friend matches require a connection.

The production build caches only the public app files. Account responses, room data and sign-in redirects stay out of the service worker cache. Close all open app windows and tabs to activate a waiting update. The footer displays the release version from `package.json` alongside the Seven copyright and [Yahaha](https://yahaha.net/) credit.

## Run locally

Use Node.js 24.22+ or 26 and npm. This repository and [its companion](https://github.com/dofy/xiangqi-sprout) build independently. Each carries both rule sets and course sources for shared data validation. `src/variant.ts` selects the site. Test protocol changes in both repositories.

```sh
npm ci
npm test
npm run build
npm run dev
```

Vite serves the UI. To include cloud saves and friend rooms, copy `wrangler.example.json` to `wrangler.json`, supply your own D1 binding, point the private `PROFILES` service binding to the `ChessProfiles` entrypoint of [Yahaha Accounts](https://github.com/dofy/yahaha-accounts) and adjust the Worker name, domains, issuer and callback for your installation.

The Worker also checks each signed-in request through that binding. A Yahaha account ban or password reset revokes existing sessions and pauses cloud sync until the account can sign in again. Guest play and locally saved progress remain available. Deploy the updated Yahaha Accounts Worker before deploying this Worker.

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

For installations already on migration `0006`, apply `0007_record_fen.sql` **once** to the shared database. It adds a nullable `games.start_fen` column. Existing games keep their standard starting positions. Deploy Chess Sprout 0.4.1 or later first, followed by Xiangqi Sprout 0.5.0 or later. Both sites validate the entire shared change feed. Reopen older browser tabs and installed apps to load the new validators. For Chess FEN support, deploy Xiangqi Sprout 0.5.1 or later before Chess Sprout 0.5.0 or later. Both reuse the same column. Computer games from custom positions require version 0.6.0 or later on both sites, with no additional migration. Friend games from custom positions require both sites at 0.7.0 or later and reuse the same field. Refresh older tabs or installed apps before joining a position-based room.

For an existing pre-release installation, apply `0005_incremental_sync.sql` once on the shared database before deploying either new Worker. Deploy both Workers, then apply `0006_retire_snapshots.sql` once. This is a deliberate reset of old test saves. Sessions, OIDC transactions and the separate account service remain intact. The current client removes pre-release plaintext caches on launch. For a fresh database, apply all migrations in order.

Each site sets its own seven-day Secure, HttpOnly, SameSite=Lax host cookie. The session table holds digests and no upstream tokens. Tests use temporary P-256 keys, in-memory SQLite and a mock issuer to exercise cancellation, expiry, replay, identity mismatch, concurrent first sign-ins, profile isolation and logout. Use a dedicated test account for live checks across sites and browsers.

</details>

## Credits

[GPL-3.0](LICENSE) · React · Lucide · Original SVG artwork · jose · [chess.js](https://github.com/jhlywa/chess.js) · [elephantops](https://github.com/lucaferranti/elephantops) · [Stockfish.js 19.0.2 source and build scripts](https://github.com/nmrugg/stockfish.js/tree/v19.0.2). Dependencies retain their own licenses.
