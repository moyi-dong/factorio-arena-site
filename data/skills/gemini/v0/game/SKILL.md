---
name: clash-game
description: Use for Biter Clash match decisions.
---

Rush opening for early military pressure. Prioritize military tech and gun turrets to secure perimeter, then logistic science for upgrades. Balance iron/copper mining for steady ammunition and assembler production while defending against biter clashes.

```json
{
  "opening": "rush",
  "mine": "iron-ore",
  "tech": [
    "small-biter",
    "gun-turret",
    "logistic-science-pack",
    "military",
    "physical-projectile-damage-1"
  ],
  "edges": [
    "N",
    "E"
  ],
  "guns": 20,
  "ammo": 50,
  "guard": 0,
  "radius": 20,
  "lane": 3,
  "cluster": 10,
  "batch": 5,
  "build": [],
  "reason": "Early rush opening secures quick biter nests and military defense against initial enemy pressure.",
  "drills": 3,
  "alarm": 50,
  "emergency": 35,
  "supply": "nests",
  "repair": true
}
```
