---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush, unlock turrets first, and hand-feed science to bring small-biter research forward. Dispatch each nest as it finishes and concentrate the first eight on one lane. Every 60 seconds check research progress, ingredient shortages, loaded guns and silo HP. Once small-biter research finishes, switch feeding to nests if their assemblers are short of iron plates.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "gun-turret",
    "small-biter",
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
  "reason": "Science feeding targets the early research delay. Turrets unlock first so the factory can build coverage before contact. The higher gun targets and earlier alarm address the late silo collapse despite ample ammo production.",
  "drills": 4,
  "alarm": 8,
  "emergency": 24,
  "supply": "science",
  "repair": true
}
```
