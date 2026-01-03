# Lesson 08: Sprites, Location and Orientation

## 🎯 Lesson Objective

Master the Ragnarok Online coordinate system, understand how to position NPCs precisely and choose appropriate sprites for each type of character.

**Estimated duration:** 1h 30min  
**Level:** Beginner  
**Type:** Theoretical/Practical

---

## 📖 Why Does This Matter?

Creating a functional NPC is important, but **where it appears** and **how it looks** makes ALL the difference in player experience!

### Real World Analogy

```
PHYSICAL STORE:            NPC:
├─ Location (X Ave, 123)   ├─ Coordinates (map, X, Y)
├─ Attractive window       ├─ Appropriate sprite
├─ Facing street           ├─ Correct direction
└─ Easy to find            └─ Strategic location
```

A store in the middle of nowhere with an ugly window **doesn't sell**. A poorly positioned NPC with wrong sprite **nobody uses**!

---

## 💡 RO Coordinate System

### How the X,Y System Works

```
   0                    X (Width) →                    375
 0 ┌─────────────────────────────────────────────────────┐
   │                                                     │
   │                    PRONTERA MAP                     │
   │                                                     │
 Y │                                                     │
 ( │                     (150,150)                       │
 H │                         ●                           │
 e │                      [NPC]                          │
 i │                                                     │
 g │                                                     │
 h │                                                     │
 t │                                                     │
 ) │                                                     │
 ↓ │                                                     │
375└─────────────────────────────────────────────────────┘

ORIGIN: Top left corner (0,0)
X increases → to the RIGHT
Y increases ↓ to the BOTTOM
```

**Each map has different size:**

```
COMMON MAPS:
prontera: 0-374 x 0-374 (375×375)
geffen:   0-289 x 0-289 (290×290)
payon:    0-274 x 0-287 (275×288)
morocc:   0-287 x 0-287 (288×288)

If using coordinates outside limits:
→ NPC won't appear
→ Error in console
```

---

## 🗺️ Finding Coordinates

### Method 1: `/where` Command

```
In-game:
1. Open chat (Enter)
2. Type: /where
3. Result: "prontera (150, 180)"
            ├─ Map
            ├─ X
            └─ Y
```

### Method 2: `@go` Command

```
@go 0  → Prontera (150, 180)
@go 1  → Morroc (156, 93)
@go 2  → Geffen (120, 59)
...

Observe map-server console:
[Info]: Player warped to prontera (150,180)
```

### Method 3: `@jump` (GM)

```
@jump 150 180

Teleports to specific coordinates
Useful for testing positions!
```

### Method 4: See Official NPCs

```
Open: npc/pre-re/cities/prontera.txt

Example:
prontera,146,86,6	script	Soldier#prt::PrtSoldier	4_M_JOB_KNIGHT1

See coordinates used
Learn from officials!
```

---

## 🎯 Choosing Strategic Coordinates

### Bad Locations ❌

```
❌ Inside walls
❌ Too far from spawn
❌ Overlapping other NPCs
❌ In PvP areas
❌ In the middle of path (blocks)
❌ Coordinates outside map
```

### Good Locations ✅

```
✅ Near spawn point
✅ Close to other services (Kafra, shop)
✅ Open area (easy to click)
✅ Visible on path
✅ Grouped by function
```

### Practical Examples

**Prontera:**

```javascript
// Center (visible, busy)
prontera,150,180,4

// Near Kafra (services grouped)
prontera,145,165,4

// Castle entrance (iconic location)
prontera,156,245,4

// Fountain area (meeting point)
prontera,145,178,4
```

**Geffen:**

```javascript
// City center (busy)
geffen,120,100,4

// Near Magic Tower
geffen,120,59,4

// Shop area
geffen,123,150,4
```

---

## 🧭 Direction System (0-7)

### The 8 Cardinal Points

```
        NORTH
          ↑
     7    0    1
      ↖   ↑   ↗

  6  ← [NPC] →  2
WEST          EAST

      ↙   ↓   ↘
     5    4    3
          ↓
        SOUTH

NUMBER: DIRECTION
0: North (↑)
1: Northeast (↗)
2: East (→)
3: Southeast (↘)
4: South (↓)       ← MOST USED!
5: Southwest (↙)
6: West (←)
7: Northwest (↖)
```

### Why Does Direction Matter?

**Direction 4 (South) - Most Common:**

```
┌─────────┐
│  NPC    │ ← Sprite from back
│   ↓     │
│  O O    │ ← Players see the FACE
│ [Players]
└─────────┘

ADVANTAGE:
- Players see NPC face
- More friendly visual
- Official RO standard
```

**Direction 0 (North) - Less Used:**

```
┌─────────┐
│ [Players]│
│  O O    │ ← Players
│   ↑     │
│  NPC    │ ← Sprite from front (back to player)
└─────────┘

DISADVANTAGE:
- Players see NPC back
- Less inviting
```

### When to Use Each Direction?

**Direction 4 (South) - 90% of cases:**
```javascript
prontera,150,150,4	script	Vendor	4_M_BARBER
                  ↑
              Looking down
```

**Direction 2/6 (East/West) - NPCs in line:**
```javascript
prontera,140,150,2	script	NPC1	1_M_01  // →
prontera,145,150,2	script	NPC2	1_M_01  // →
prontera,150,150,2	script	NPC3	1_M_01  // →

RESULT:
← Player   → NPC1  → NPC2  → NPC3
```

**Direction 0/4 (North/South) - NPCs face-to-face:**
```javascript
prontera,150,150,4	script	Guard1	4_M_JOB_KNIGHT1  // ↓
prontera,150,155,0	script	Guard2	4_M_JOB_KNIGHT1  // ↑

RESULT:
  Guard1 ↓
     ↕ (looking at each other)
  Guard2 ↑
```

---

## 🎭 Sprites: NPC Appearance

### What Are Sprites?

**Sprite** = 3D/2D model that visually represents the NPC.

```
CODE:                     VISUALIZATION:
script	Healer	1_F_PRIEST    →    [👩‍⚕️ Nun]
script	Vendor	4_M_BARBER     →    [💈 Barber]
script	Guard	4_M_JOB_KNIGHT1 →    [⚔️ Knight]
```

### Sprite Categories

#### 1. Kafras (Assistants)

```javascript
4_F_KAFRA1  // Standard Kafra (purple)
4_F_KAFRA2  // Green Kafra
4_F_KAFRA3  // Blue Kafra
4_F_KAFRA4  // Red Kafra
4_F_KAFRA5  // Orange Kafra
4_F_KAFRA6  // Pink Kafra
4_F_KAFRA7  // Brown Kafra
4_F_KAFRA8  // Black Kafra

USE: Service NPCs, assistants
```

#### 2. Merchants/Vendors

```javascript
4_M_BARBER      // Barber
4_M_MANAGER     // Manager
4_M_ORIENT01    // Oriental male
4_F_ORIENT01    // Oriental female
4_M_SITDOWN     // Sitting
4_M_INDE        // Indian

USE: Shops, vendors
```

#### 3. Religious/Healers

```javascript
1_F_PRIEST      // Female priest
1_M_PASTOR      // Male priest
4_F_SISTER      // Nun
1_M_PASTOR      // Pastor
4_F_MONK        // Female monk
1_M_MONK        // Male monk

USE: Healers, quest NPCs
```

#### 4. Warriors/Guards

```javascript
4_M_JOB_KNIGHT1  // Knight 1
4_M_JOB_KNIGHT2  // Knight 2
4_M_SWORDMAN     // Swordman
4_M_ROGUE        // Rogue
4_F_VALKYRIE     // Valkyrie

USE: Guards, combat NPCs
```

#### 5. Mages/Sages

```javascript
4_M_SAGE_C       // Sage
4_M_WIZARD       // Male wizard
4_F_WIZARD       // Female wizard
4_M_ALCHE_A      // Alchemist
4_F_GENETIC      // Geneticist

USE: Magic NPCs, teachers
```

#### 6. Player Classes

```javascript
// 1st Jobs
4_M_THIEF01      // Thief
4_F_ARCHER       // Archer
4_M_ACOLYTE      // Acolyte

// 2nd Jobs
4_M_ASSASSIN     // Assassin
4_M_HUNTER       // Hunter
4_F_PRIEST       // Priest

USE: NPCs representing classes
```

#### 7. Special NPCs

```javascript
4_M_SANTA        // Santa Claus
4_F_MASK1        // Masked
4_M_KHMAN        // Korean
4_M_YOYOROGUE    // Yoyo Rogue
4_M_YOUNGKNIGHT  // Young Knight

USE: Events, themed NPCs
```

#### 8. Monsters as NPCs

```javascript
PORING           // Poring
DROPS            // Drops
POPORING         // Poporing
LUNATIC          // Lunatic
BAPHOMET         // Baphomet (boss)

USE: Comic NPCs, events
```

#### 9. Invisible NPCs

```javascript
HIDDEN_NPC       // Completely invisible
FAKE_NPC         // Ghost NPC
CLEAR_NPC        // Clear

USE: Background scripts, events
```

---

## 🎨 Choosing the Right Sprite

### By NPC Function

```
FUNCTION        RECOMMENDED SPRITE
═══════════════ ══════════════════
Healer          1_F_PRIEST, 4_F_SISTER
Warper          4_M_SAGE_C, 4_F_TELEPORTER
Vendor          4_M_BARBER, 4_M_MANAGER
Guard           4_M_JOB_KNIGHT1
Quest Giver     4_F_KAFRA1, 4_M_ORIENT01
Event NPC       4_M_SANTA (seasonal)
Background      HIDDEN_NPC
Buffer          1_M_PASTOR, 4_F_SISTER
Info/Guide      4_F_KAFRA1, 4_M_SAGE_C
```

### Selection Tips

```
✓ GOOD:
- Sprite matches function
- Healer → Priest/Sister
- Warper → Sage/Mage
- Vendor → Merchant

✗ BAD:
- Healer → 4_M_BARBER (?)
- Warper → PORING (confusing)
- Vendor → 4_M_JOB_KNIGHT1 (?)
```

---

## 🧪 Practical Exercise: Position NPCs

### Challenge 1: Healer in 5 Cities

Create a healer in 5 main cities:

```javascript
// Prontera - Center
prontera,150,185,4	script	Healer#prt	4_F_SISTER	{
	mes "Free healing!";
	percentheal 100,100;
	close;
}

// Geffen - Near tower
geffen,120,59,4	duplicate(Healer#prt)	Healer#gef	4_F_SISTER

// Payon - Center
payon,152,75,4	duplicate(Healer#prt)	Healer#pay	4_F_SISTER

// Morroc - Oasis
morocc,156,93,4	duplicate(Healer#prt)	Healer#moc	4_F_SISTER

// Alberta - Port
alberta,28,234,4	duplicate(Healer#prt)	Healer#alb	4_F_SISTER
```

### Challenge 2: Guards at Entrance

Create guards looking at each other:

```javascript
// Left guard (looking →)
prontera,140,200,2	script	Guard#1	4_M_JOB_KNIGHT1	{
	mes "Halt!";
	close;
}

// Right guard (looking ←)
prontera,145,200,6	script	Guard#2	4_M_JOB_KNIGHT1	{
	mes "Identification!";
	close;
}

VISUALIZATION:
  Guard#1 → ← Guard#2
```

### Challenge 3: Vendor Line

```javascript
prontera,130,150,4	script	Vendor1	4_M_BARBER	{
	mes "Selling weapons!";
	close;
}

prontera,135,150,4	script	Vendor2	4_M_MANAGER	{
	mes "Selling armors!";
	close;
}

prontera,140,150,4	script	Vendor3	4_M_ORIENT01	{
	mes "Selling accessories!";
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **Coordinate system** - X,Y, origin and limits  
✅ **How to find coordinates** - /where, @jump, files  
✅ **Strategic locations** - Where to position NPCs  
✅ **Direction system** - 0-7, when to use each  
✅ **Sprites by category** - 100+ options  
✅ **Choose right sprite** - Function → Appearance  
✅ **Duplicate** - Reuse NPCs in multiple locations  

### Comprehension Checklist

- [ ] Do I understand the X,Y coordinate system?
- [ ] Do I know how to use /where to find position?
- [ ] Do I know the most used direction (4)?
- [ ] Can I choose appropriate sprite by function?
- [ ] Can I position NPCs strategically?

If YES to all → **Next lesson!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** Variables - Types and Scopes

You'll learn:
- All 6 variable types in detail
- When to use each scope
- Persistence vs temporariness
- Arrays and strings
- Best practices with variables

**Prepare for:** Mastering data management!

---

**[→ Next Lesson: Variables](lesson-09-variables.md)**

[← Previous Lesson](lesson-07-syntax-runtime.md) | [Back to Module](README.md)

