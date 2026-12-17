---
name: clash-game
description: Use for Biter Clash match decisions.
---

Take gun-turret first, then one nest tech, logistic science, and military; mass loaded nests before flushing to a weak edge. Keep guns fed, mine iron for plates, and hand-feed the red line. Use greens only for upgrades. Launch before the enemy silo falls.

```json
{
  "opening": "rush",
  "mine": "copper-ore",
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
  "reason": "Copper mine and science hand-feed fix the copper_science bottleneck; one-nest batches flush nests earlier, with more ammo to sustain the attack.",
  "drills": 2,
  "alarm": 12,
  "emergency": 36,
  "supply": "science",
  "repair": true
}
```
