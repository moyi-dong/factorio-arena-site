---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush and hand-feed science until small-biter research finishes. Unlock turrets second and dispatch nests as soon as they finish, keeping the first eight on one lane. At each review, check loaded guns and incoming units. After the unlock, switch feeding to nests when iron plates are available and check whether smelting is keeping up with demand.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "small-biter",
    "gun-turret",
    "logistic-science-pack",
    "adrenaline",
    "military",
    "physical-projectile-damage-1",
    "weapon-shooting-speed-1",
    "medium-biter"
  ],
  "edges": [
    "W",
    "N",
    "S",
    "E"
  ],
  "guns": 12,
  "ammo": 24,
  "guard": 0,
  "radius": 14,
  "lane": 3,
  "cluster": 8,
  "batch": 1,
  "build": [],
  "reason": "Research completion was the first observed gate. Moving small-biter ahead of turrets gives nests a head start, while the same gun targets preserve the defense settings that held full silo HP in practice.",
  "drills": 4,
  "alarm": 8,
  "emergency": 24,
  "supply": "science",
  "repair": true
}
```
