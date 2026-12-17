---
name: clash-game
description: Use for Biter Clash match decisions.
---

Prioritize science and gun-turret, mass 1-turret nest packs, then flush nests to the weak enemy edge while guns hold. Escalate red/green with military and bullet upgrades, use greens for biter or spitter upgrades, and never interrupt priority tech. Win by launching before the enemy silo falls; heal economy via mining and hand-feed lanes.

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
  "guns": 18,
  "ammo": 40,
  "guard": 0,
  "radius": 24,
  "lane": 2,
  "cluster": 8,
  "batch": 4,
  "build": [],
  "reason": "Cheap 12-nest rush with red/green science and iron plates; turrets and ammo defend early nest deployment, then biter upgrades and bullets overwhelm east/south.",
  "drills": 3,
  "alarm": 12,
  "emergency": 32,
  "supply": "science",
  "repair": true
}
```
