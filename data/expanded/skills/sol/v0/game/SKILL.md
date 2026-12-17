---
name: clash-game
description: Use for Biter Clash match decisions.
---

Open rush and unlock small biters before turrets. Hand-feed nests and send them individually, concentrating pressure on one lane before rotating. Every 60 seconds check nest output, ammunition, incoming enemies and both silos. Switch hand-feeding to ammo if guns are running dry or silo HP is falling. Restore nest feeding when defenses stabilize.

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
    "W",
    "N",
    "S",
    "E"
  ],
  "guns": 8,
  "ammo": 24,
  "guard": 0,
  "radius": 14,
  "lane": 3,
  "cluster": 8,
  "batch": 1,
  "build": [],
  "reason": "Rush gives twelve nest assemblers an early start. Iron mining supports sustained ammunition and production, while single-nest dispatch keeps pressure on the enemy perimeter.",
  "drills": 4,
  "alarm": 12,
  "emergency": 16,
  "supply": "nests",
  "repair": true
}
```
