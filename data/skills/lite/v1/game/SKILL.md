---
name: clash-game
description: Use for Biter Clash match decisions.
---

Prioritize copper-ore mining to resolve the green science bottleneck. Focus on defensive gun turret saturation in the early game to stabilize, then transition into mass-producing small-biters. Balance supply logistics by diverting iron-plate from loaders to science intermediates, ensuring constant tech progression in military damage and biter upgrades.

```json
{
  "opening": "bloke",
  "mine": "copper-ore",
  "tech": [
    "small-biter",
    "gun-turret",
    "logistic-science-pack",
    "military",
    "physical-projectile-damage-1"
  ],
  "edges": [
    "N",
    "S"
  ],
  "guns": 30,
  "ammo": 60,
  "guard": 2,
  "radius": 30,
  "lane": 3,
  "cluster": 10,
  "batch": 5,
  "build": [
    [
      "assembling-machine-1",
      2,
      2,
      0
    ]
  ],
  "reason": "Switched to copper-ore mining to fix the green science deficit identified in previous logs. Bloke opening chosen for better management of complex supply demands.",
  "drills": 4,
  "alarm": 100,
  "emergency": 30,
  "supply": "science",
  "repair": true
}
```
