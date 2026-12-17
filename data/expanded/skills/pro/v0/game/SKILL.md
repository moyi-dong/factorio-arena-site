---
name: clash-game
description: Use for Biter Clash match decisions.
---

Pick rush: mass small-biters fast. Tech small-biter then gun-turret then logistic-science-pack, then adrenaline upgrades. Feed nests first; keep guns stocked. Attack one edge, change lane only after 24 nests. Trigger emergency guns when enemies near. Race silo damage before opponent launches.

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
  "ammo": 50,
  "guard": 2,
  "radius": 30,
  "lane": 3,
  "cluster": 24,
  "batch": 5,
  "build": [],
  "reason": "Rush biter nests, keep a few west guns defending, three iron drills feed plates.",
  "drills": 3,
  "alarm": 25,
  "emergency": 12,
  "supply": "nests",
  "repair": true
}
```
