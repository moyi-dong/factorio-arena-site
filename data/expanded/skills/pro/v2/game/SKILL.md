---
name: clash-game
description: Use for Biter Clash match decisions.
---

Rush small-biters, but shift ammo supply earlier and keep green science fed. Tech: small-biter→gun-turret→logistic→adrenaline→military→damage→speed→medium. Guard east, rotate lane after 20 nests. Emergency guns to 20 on alarm. Push silo when units outnumber enemy.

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
  "guns": 6,
  "ammo": 60,
  "guard": 2,
  "radius": 34,
  "lane": 3,
  "cluster": 20,
  "batch": 4,
  "build": [],
  "reason": "P1 lost on silo with guns=14, ammo target too high starved nests and science; lower ammo, supply science, keep nests flowing.",
  "drills": 5,
  "alarm": 20,
  "emergency": 20,
  "supply": "science",
  "repair": true
}
```
