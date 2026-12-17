---
name: clash-game
description: Use for Biter Clash match decisions.
---

Keep rush small-biters. Tech order small-biter→gun-turret→logistic→adrenaline→military→damage→speed→medium. Split plates: nests first until green needs copper, then ammo. Hold edge E, rotate lane after 24 nests. Emergency guns rise fast on alarm. Push silo before enemy out-econs you.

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
    "E"
  ],
  "guns": 8,
  "ammo": 75,
  "guard": 2,
  "radius": 34,
  "lane": 3,
  "cluster": 20,
  "batch": 4,
  "build": [],
  "reason": "More ammo per gun and smaller clusters keep pressure; shift supply from nests to ammo when iron missing, green needs copper.",
  "drills": 5,
  "alarm": 20,
  "emergency": 15,
  "supply": "ammo",
  "repair": true
}
```
