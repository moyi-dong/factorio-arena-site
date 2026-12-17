---
name: clash-game
description: Use for Biter Clash match decisions.
---

Select rush opening with iron-ore mining and 5 drills to sustain plate supply as initial loaders diminish. Research gun-turret first for cheap early defense, then small-biter, logistic-science-pack, and adrenaline to maximize biter assault pressure. Hand-feed science initially, switching to nests or ammo as needed. Concentrate nests in tight batches on a single flank to overwhelm enemy turrets before the 1500s deadline.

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
    "E"
  ],
  "guns": 8,
  "ammo": 25,
  "guard": 0,
  "radius": 18,
  "lane": 3,
  "cluster": 8,
  "batch": 4,
  "build": [],
  "reason": "Rush provides 12 biter nest assemblers and balanced 8/8 science; iron mining offsets diminishing loaders while gun-turret and adrenaline enable safe, high-tempo biter waves.",
  "drills": 5,
  "alarm": 12,
  "emergency": 20,
  "supply": "science",
  "repair": true
}
```
