---
name: clash-game
description: Use for Biter Clash match decisions.
---

Play rush with iron-ore and 5 drills. Research small-biter BEFORE gun-turret so nest production starts ~30s earlier, then logistic-science-pack, adrenaline, military, physical-projectile-damage-1, weapon-shooting-speed-1, and medium-biter (which requires military first). Supply nests from stock. Keep ammo per gun low (10) to avoid hoarding 1500+ rounds of iron while nests starve, and scale turrets up to 16 baseline / 28 emergency on the enemy-facing edge.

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
    "S"
  ],
  "guns": 16,
  "ammo": 10,
  "guard": 1,
  "radius": 16,
  "lane": 3,
  "cluster": 6,
  "batch": 3,
  "build": [],
  "reason": "In P1, small-biter finished late because gun-turret went first (only 4 sent at 600s vs enemy 7), tech stalled at '-' after adrenaline because medium-biter requires military first, and 1536 ammo accumulated while nests lacked iron. Putting s",
  "drills": 5,
  "alarm": 8,
  "emergency": 28,
  "supply": "nests",
  "repair": true
}
```
