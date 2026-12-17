---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush for 12 biter-nest assemblers and 8 red/8 green science. Mine iron-ore with 5 drills to match enemy plate output for nests, ammo, and turrets. Research gun-turret first, then small-biter, logistic-science-pack, adrenaline, military, and bullet upgrades. Maintain 10 guard turrets with 25 ammo, scaling to 22 on alarm. Batch 3 nests per wave across all edges.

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
  "reason": "Maximize iron drills to 5 and raise base/emergency turrets to 10/22 to fix the iron and defense bottlenecks.",
  "drills": 5,
  "alarm": 12,
  "emergency": 22,
  "supply": "nests",
  "repair": true
}
```
