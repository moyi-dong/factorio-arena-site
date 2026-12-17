---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush for 12 biter-nest assemblers and balanced 8 red/8 green science. Mine iron-ore with 3 drills to sustain ammo, turrets, and nests. Research gun-turret first for early defense, then small-biter, logistic-science-pack, adrenaline, and military upgrades. Keep 6 guard turrets stocked with 20 ammo, scaling to 14 on alarm. Batch 3 nests per wave across all edges to overwhelm the enemy silo.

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
  "guns": 6,
  "ammo": 20,
  "guard": 0,
  "radius": 16,
  "lane": 3,
  "cluster": 6,
  "batch": 3,
  "build": [],
  "reason": "Rush 12 biter-nest assemblers with iron mining, early gun-turret defense, and adrenaline-upgraded waves.",
  "drills": 3,
  "alarm": 15,
  "emergency": 14,
  "supply": "nests",
  "repair": true
}
```
