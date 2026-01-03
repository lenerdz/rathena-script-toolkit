# Lesson 02: areamonster - Spawn in Rectangular Area

## 🎯 Lesson Objective

Master the `areamonster` command to spawn monsters in specific areas, creating controlled difficulty zones and balanced distribution.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lesson 01 (basic monster) complete

---

## 📖 Why Does This Matter?

Control of **where** monsters appear = control of player experience!

**Spawn without area control:**
- ❌ Mobs in wrong places
- ❌ Safe areas invaded
- ❌ Unbalanced density
- ❌ Frustrating gameplay

**Spawn with controlled area:**
- ✅ Defined difficulty zones
- ✅ Safe areas respected
- ✅ Balanced density
- ✅ Professional gameplay
- ✅ Total control!

### Real World Analogy

```
ZOO:                       RO SERVER:
┌──────────────────┐       ┌───────────────────────┐
│ Defined           │       │ Spawn areas           │
│ enclosures       │  ←→   │ defined               │
│                  │       │                       │
│ • Lions → Savanna│       │ • Boss → Arena        │
│ • Penguins → Ice │       │ • Porings → Plains    │
│ • Snakes → Reptile│      │ • MVPs → Dungeon      │
└──────────────────┘       └───────────────────────┘
```

**areamonster** = Virtual enclosures to organize monsters!

---

## 💡 How Does It Work?

### Difference: monster vs areamonster

```
MONSTER (point):           AREAMONSTER (area):
┌──────────────────┐       ┌───────────────────────┐
│      150,150     │       │  (x1,y1)    (x2,y1)   │
│         •        │  VS   │     ┌─────────┐       │
│    1 point       │       │     │ SPAWN   │       │
│                  │       │     │ AREA    │       │
│                  │       │     └─────────┘       │
└──────────────────┘       │  (x1,y2)    (x2,y2)   │
                           └───────────────────────┘
```

### Area Visualization

```
DEFINING RECTANGULAR AREA:
══════════════════════════

    X: 100              X: 200
       ↓                   ↓
Y:100  •───────────────────•  (x1,y1)     (x2,y1)
       │                   │
       │   SPAWN ZONE      │
       │                   │
       │  Mobs appear      │
       │  randomly         │
       │  within this      │
       │  area             │
       │                   │
Y:200  •───────────────────•  (x1,y2)     (x2,y2)
```

---

## 📝 Complete Syntax

### Basic Format

```javascript
areamonster "map", x1, y1, x2, y2, "name", mob_id, quantity;
```

### Format with Event

```javascript
areamonster "map", x1, y1, x2, y2, "name", mob_id, quantity, "NPC::Label";
```

### Parameters Explained

```javascript
areamonster "prontera", 100, 100, 200, 200, "Zone Mob", 1002, 50, "System::OnDead";
             │          │    │    │    │    │           │     │   │
             │          │    │    │    │    │           │     │   └─ 8. Event (opt)
             │          │    │    │    │    │           │     └─ 7. Quantity
             │          │    │    │    │    │           └─ 6. Monster ID
             │          │    │    │    │    └─ 5. Displayed name
             │          │    │    │    └─ 4. Y2 (bottom right corner)
             │          │    │    └─ 3. X2 (bottom right corner)
             │          │    └─ 2. Y1 (top left corner)
             │          └─ 1. X1 (top left corner)
             └─ 0. Map name
```

**IMPORTANT:** 
- x1 < x2 and y1 < y2
- Area must be valid on map
- Larger area = more dispersed spawn

---

## 🎓 Progressive Examples

### Example 1: Basic - Training Area

**Objective:** Create safe training zone.

```javascript
//═══════════════════════════════════════════════════════════
// TRAINING ZONE - CONTROLLED AREA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Training Zone	4_M_BARBER	{
	mes "[Training Master]";
	mes "Activate training zone?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	// ═══════════════════════════════════════
	// SPAWN IN SMALL AREA (20x20)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 140, 140, 160, 160, "Training Poring", 1002, 10;
	
	mes "^00FF00Training zone activated!^000000";
	mes " ";
	mes "Area: 20x20";
	mes "Location: North of fountain";
	mes "Monsters: 10 Porings";
	mes " ";
	mes "^808080Safe area for beginners^000000";
	
	announce "━━ Training Zone activated! ━━", bc_map | bc_blue;
	
	close;
}
```

---

## 🔍 Line by Line Analysis

```javascript
areamonster "prontera", 140, 140, 160, 160, "Training Poring", 1002, 10;
```
**→** **SMALL AREA:** 20x20 pixels (160-140 = 20)  
**→** Corners: (140,140) → (160,160)  
**→** 10 mobs distributed randomly within  
**→** Ideal for training/test zones

```javascript
announce "━━ Training Zone activated! ━━", bc_map | bc_blue;
```
**→** **BEST PRACTICE:** Notify players about new area  
**→** bc_blue = informative (not urgent)  

---

### Example 2: Intermediate - Multiple Difficulty Zones

**Objective:** Create easy, medium, and hard zones.

```javascript
//═══════════════════════════════════════════════════════════
// DIFFICULTY ZONE SYSTEM
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Zone Manager	4_F_SISTER	{
	mes "[Zone Manager]";
	mes "Activate zone system?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Activating 3 zones...";
	close2;
	
	// ═══════════════════════════════════════
	// ZONE 1: EASY (Northwest)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 50, 50, 100, 100, "Zone 1: Poring", 1002, 15;
	
	// ═══════════════════════════════════════
	// ZONE 2: MEDIUM (Northeast)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 200, 50, 250, 100, "Zone 2: Drops", 1113, 20;
	
	// ═══════════════════════════════════════
	// ZONE 3: HARD (South)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 250, 200, 300, "Zone 3: Poporing", 1031, 25;
	
	// ═══════════════════════════════════════
	// ANNOUNCEMENTS PER ZONE
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_map | bc_blue;
	announce "Zone System Active!", bc_map | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_map | bc_blue;
	sleep 1000;
	announce "Zone 1 (Northwest): Easy", bc_map | bc_green;
	sleep 1000;
	announce "Zone 2 (Northeast): Medium", bc_map | bc_yellow;
	sleep 1000;
	announce "Zone 3 (South): Hard", bc_map | bc_red;
	
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Inverted Coordinates

```javascript
// ✗ PROBLEM:
areamonster "prontera", 200, 200, 100, 100, "Bug", 1002, 10;
// x1 > x2 and y1 > y2 = invalid area!
```

```javascript
// ✓ CORRECT:
areamonster "prontera", 100, 100, 200, 200, "OK", 1002, 10;
// x1 < x2 and y1 < y2
```

---

### Error 2: Area Too Small

```javascript
// ✗ PROBLEM:
areamonster "prontera", 100, 100, 101, 101, "Tiny", 1002, 50;
// Area 1x1 with 50 mobs = all in same place!
```

```javascript
// ✓ CORRECT:
// Rule: at least 5x5 per mob for good distribution
areamonster "prontera", 100, 100, 150, 150, "OK", 1002, 50;
// Area 50x50 = good distribution
```

---

### Error 3: Overlapping Areas

```javascript
// ✗ PROBLEM:
areamonster "prontera", 100, 100, 200, 200, "A", 1002, 20;
areamonster "prontera", 150, 150, 250, 250, "B", 1113, 20;
// Areas overlap = difficulty conflict!
```

```javascript
// ✓ CORRECT:
// Separate and well-defined areas
areamonster "prontera", 100, 100, 190, 190, "A", 1002, 20;
areamonster "prontera", 210, 210, 300, 300, "B", 1113, 20;
// 20px gap between areas
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Small Zone

**Objective:** Create 30x30 area with 15 mobs

**Requirements:**
- Clearly defined area
- Visual feedback
- Appropriate announce

---

### Challenge 2: Intermediate - 3 Zones

**Objective:** System with 3 difficulties

**Requirements:**
- Easy: 20x20, 10 Porings
- Medium: 40x40, 20 Drops
- Hard: 60x60, 30 Poporings
- Areas don't overlap
- Announcements per zone

---

### Challenge 3: Advanced - Circular Arena

**Objective:** Simulate circular area with multiple areamonster

**Requirements:**
- Use 4+ small areas
- Approximate circular shape
- Different mobs per "ring"
- Wave system

---

## 📚 Lesson Summary

You learned:

✅ **areamonster** - spawn in rectangular area  
✅ **x1,y1 → x2,y2** - define area corners  
✅ **Distribution** - random mobs within  
✅ **Difficulty zones** - separate areas  
✅ **Density** - area size vs quantity  
✅ **Common errors** (coordinates, overlap)  

### Verification Checklist

- [ ] Can I define rectangular area?
- [ ] Do I understand x1,y1 and x2,y2?
- [ ] Can I create multiple zones?
- [ ] Do I avoid overlap?
- [ ] Balanced density?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced Random Spawn](lesson-03-spawn-aleatorio.md)

In the next lesson you will learn:
- Random spawn patterns
- Custom probabilities
- Spawn with timers
- Dynamic variation

**Get ready for:** Creating dynamic systems!

---

**[→ Next Lesson: Random Spawn](lesson-03-spawn-aleatorio.md)**

[← Previous Lesson: monster](lesson-01-monster.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
