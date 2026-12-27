# PineHR — Design tokens

Editorial ops direction: pine sidebar, warm-neutral content, one lime
accent, Fraunces for display/numbers, Instrument Sans for body.

| Token | Light | Dark | Use |
|---|---|---|---|
| --bg | #F4F4F1 | #101613 | page |
| --surface | #FFFFFF | #171E1A | cards, topbar |
| --ink | #17211C | #EEF3EE | primary text |
| --muted | #55645A | #A7B5AB | secondary text |
| --line | #E3E4DC | #27312B | hairlines |
| --pine | #0E3B2E | #0B2A20 | sidebar, primary CTA |
| --lime | #BFE36B | #BFE36B | single accent |

Radius scale: cards 12, controls 8, badges 6. No decorative gradients
or glass. Status is always text + color, never color alone. Motion is
150–200ms ease-out and respects prefers-reduced-motion.

Re-theme everything from `assets/css/tokens.css`.
