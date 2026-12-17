---
name: clash-game
description: Use for Biter Clash match decisions.
---

Focus on rapid expansion of small-biter production to pressure the enemy silo early. Utilize the rush opening for balanced science production, enabling faster upgrades to biters and defensive tech. Continuously prioritize military tech to outpace enemy development, keeping ammo production saturated. Shift supply logistics to science packs mid-game to sustain momentum while utilizing gun turrets for perimeter defense. Adapt lane clustering dynamically based on enemy resistance patterns observed every 60 seconds.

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
    "E",
    "S",
    "W"
  ],
  "guns": 20,
  "ammo": 50,
  "guard": 0,
  "radius": 20,
  "lane": 3,
  "cluster": 12,
  "batch": 5,
  "build": [],
  "reason": "Aggressive early biter swarm with balanced defense supports both offense and sustainability.",
  "drills": 3,
  "alarm": 50,
  "emergency": 40,
  "supply": "science",
  "repair": true
}
```
