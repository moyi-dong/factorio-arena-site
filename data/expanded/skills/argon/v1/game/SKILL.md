---
name: clash-game
description: Use for Biter Clash match decisions.
---

Select rush opening with iron-ore mining and 5 drills. Research gun-turret, small-biter, logistic-science-pack, and adrenaline first, then medium-biter before bullet upgrades. Hand-feed nests directly via supply so all 12 biter-nest assemblers receive iron plates without belt starvation. Deploy tight batches on one edge to overwhelm defenses early while maintaining baseline turrets and emergency scaling.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "gun-turret",
    "small-biter",
    "logistic-science-pack",
    "adrenaline",
    "medium-biter",
    "military",
    "physical-projectile-damage-1",
    "weapon-shooting-speed-1"
  ],
  "edges": [
    "E"
  ],
  "guns": 10,
  "ammo": 20,
  "guard": 0,
  "radius": 18,
  "lane": 3,
  "cluster": 8,
  "batch": 4,
  "build": [],
  "reason": "At 600s-1200s, 10-12 nest assemblers were starved of iron-plate while science overproduced (863 red, 566 green); switching supply to nests and prioritizing medium-biter ahead of military maximizes biter output.",
  "drills": 5,
  "alarm": 10,
  "emergency": 22,
  "supply": "nests",
  "repair": true
}
```
