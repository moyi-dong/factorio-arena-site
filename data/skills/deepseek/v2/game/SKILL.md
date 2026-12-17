---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open with gun-turret then one nest tech, logistic science, and military; mass loaded nests before flushing to a weak edge. Keep guns fed, mine iron so nest and ammo lines stop stalling, hand-feed the red line, and use greens for upgrades. Launch or destroy the silo before the enemy's incoming waves accumulate.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "gun-turret",
    "small-biter",
    "logistic-science-pack",
    "military",
    "physical-projectile-damage-1",
    "adrenaline",
    "weapon-shooting-speed-1",
    "medium-biter",
    "small-spitter",
    "alcohol",
    "medium-spitter"
  ],
  "edges": [
    "E",
    "S"
  ],
  "guns": 30,
  "ammo": 60,
  "guard": 0,
  "radius": 24,
  "lane": 2,
  "cluster": 6,
  "batch": 1,
  "build": [],
  "reason": "Practice showed copper already surplus while nests and ammo stalled on iron-plate. Switching the mine to iron-ore and two drills targets that first bottleneck; keep the proven tech order and batch size to preserve the win.",
  "drills": 2,
  "alarm": 12,
  "emergency": 36,
  "supply": "science",
  "repair": true
}
```
