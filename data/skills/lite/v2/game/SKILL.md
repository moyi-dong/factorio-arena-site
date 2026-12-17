---
name: clash-game
description: Use for Biter Clash match decisions.
---

Prioritize iron mining to satisfy core crafting dependencies. Use the 'rush' opening for aggressive science throughput. Maintain a 3:1 ratio of turret defense to nest expansion to survive early pressure while scaling production. Shift supply logistics to science production explicitly to prevent green science stalls.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "small-biter",
    "gun-turret",
    "logistic-science-pack",
    "military",
    "physical-projectile-damage-1"
  ],
  "edges": [
    "N",
    "E",
    "S",
    "W"
  ],
  "guns": 35,
  "ammo": 50,
  "guard": 0,
  "radius": 25,
  "lane": 3,
  "cluster": 12,
  "batch": 5,
  "build": [],
  "reason": "Switched to iron-ore to eliminate the gear/inserter starvation that caused 0 green science production. Rush opening provides better balance for the required science throughput.",
  "drills": 5,
  "alarm": 100,
  "emergency": 40,
  "supply": "science",
  "repair": true
}
```
