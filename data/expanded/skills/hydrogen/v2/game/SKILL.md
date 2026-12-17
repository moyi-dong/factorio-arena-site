---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush for 12 biter-nest assemblers and 8 red/8 green science. Mine iron-ore with 5 drills and hand-feed nests to sustain wave production. Research gun-turret, small-biter, logistic-science-pack, adrenaline, military, and bullet upgrades. Maintain 10 guard turrets with 25 ammo, scaling to 22 on alarm at 12 enemies. Batch 3 nests per wave across all edges.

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
    "weapon-shooting-speed-1"
  ],
  "edges": [
    "N",
    "E",
    "S",
    "W"
  ],
  "guns": 10,
  "ammo": 25,
  "guard": 0,
  "radius": 16,
  "lane": 3,
  "cluster": 6,
  "batch": 3,
  "build": [],
  "reason": "Keep winning rush setup with 5 iron drills, nest supply, and 10/22 turrets while addressing the nests/iron-plate bottleneck.",
  "drills": 5,
  "alarm": 12,
  "emergency": 22,
  "supply": "nests",
  "repair": true
}
```
