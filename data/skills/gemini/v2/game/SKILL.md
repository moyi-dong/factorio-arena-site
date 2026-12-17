---
name: clash-game
description: Use for Biter Clash match decisions.
---

Rush opening for early military pressure. Prioritize military tech and gun turrets, then shift supply to science and ammunition production to sustain unit output and defense.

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
  "guns": 25,
  "ammo": 60,
  "guard": 0,
  "radius": 20,
  "lane": 3,
  "cluster": 10,
  "batch": 5,
  "build": [],
  "reason": "Adjust supply and drills based on P1 to resolve copper and iron plate deficits and improve unit sending rates.",
  "drills": 4,
  "alarm": 50,
  "emergency": 35,
  "supply": "science",
  "repair": true
}
```
