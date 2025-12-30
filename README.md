🧱 Token Stack Protocol

Token Stack Protocol is a scroll-controlled stacking game built for the Scrolly Hackathon.
Players secure a decentralized protocol by stacking liquidity blocks with precision — one scroll at a time.

Scrolling is the primary gameplay mechanic, turning vertical motion into strategic timing.

🎮 Gameplay

A moving block slides horizontally across the screen

Scroll to drop the block onto the stack

Perfect alignment preserves full liquidity

Poor alignment causes liquidation

Stack higher to increase score and difficulty

One mistake can collapse the protocol

🌀 Controls (IMPORTANT)
Primary Control

Scroll (mouse wheel / trackpad) → Drop the current block

Secondary (Fallback)

Mouse click / touch tap (for accessibility)

Scrolling is the core and intended input method, satisfying Scrolly Hackathon requirements.

🔗 Scrolly SDK Integration

This game integrates the Scrolly SDK via a script tag and tracks gameplay events:

game_start — when a new game begins

score_update — whenever the score increases

game_end — when the player wins or loses

The SDK is initialized globally and events are triggered at key gameplay moments.

🛠 Tech Stack

React + TypeScript

Vite

HTML Canvas

Tailwind CSS

Scrolly SDK
