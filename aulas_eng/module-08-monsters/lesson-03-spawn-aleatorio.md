# Lesson 03: Random Spawn and Dynamic Patterns

## 🎯 Lesson Objective

Master advanced random spawn techniques, probabilities, and dynamic patterns to create professional and engaging monster systems.

**Estimated duration:** 1h 30min  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-02 complete

---

## 📖 Why Does This Matter?

**Predictable** spawn = **boring** gameplay!

**Static spawn:**
- ❌ Always same mobs
- ❌ Same quantity
- ❌ Same location
- ❌ **Total monotony!**

**Dynamic spawn:**
- ✅ Constant variation
- ✅ Surprises
- ✅ Adaptation
- ✅ Replay value
- ✅ **Always interesting!**

### Real World Analogy

```
RESTAURANT:                RO SERVER:
┌──────────────────┐       ┌───────────────────────┐
│ Fixed menu       │       │ Static spawn          │
│ Boring           │  VS   │ Boring                │
└──────────────────┘       └───────────────────────┘

┌──────────────────┐       ┌───────────────────────┐
│ Daily specials   │       │ Dynamic spawn         │
│ Surprises        │  ←→   │ Variation             │
│ Seasonal         │       │ Probabilities         │
│ ingredients      │       │ Special events        │
└──────────────────┘       └───────────────────────┘
```

**Dynamic spawn** = Always different menu!

---

## 💡 Randomness Techniques

### 1. Random Type

```
RANDOM SELECTION:
══════════════════

rand(3) → 0, 1 or 2

switch (rand(3)) {
    case 0: Poring
    case 1: Drops
    case 2: Poporing
}
```

### 2. Random Quantity

```
VARIABLE QUANTITY:
════════════════════

rand(10, 30) → Between 10 and 30

.@qty = rand(10, 30);
monster "map", 0, 0, "Mob", 1002, .@qty;
```

### 3. Weighted Probability

```
DIFFERENT CHANCES:
═══════════════════

rand(1, 100) → 1 to 100

50% - Common (1-50)
30% - Uncommon (51-80)
15% - Rare (81-95)
5% - Legendary (96-100)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Spawn with Random Type

**Objective:** Spawn random mob every minute.

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM MOB SPAWNER
//═══════════════════════════════════════════════════════════

-	script	RandomMobSpawner	-1,{
end;

OnInit:
	// Start 1 minute timer
	initnpctimer;
	end;

OnTimer60000:
	// ═══════════════════════════════════════
	// CHOOSE RANDOM TYPE
	// ═══════════════════════════════════════
	
	.@type = rand(3);
	
	switch (.@type) {
		case 0:
			.@mob = 1002;
			.@name$ = "Random Poring";
			.@qty = rand(5, 10);
			break;
			
		case 1:
			.@mob = 1113;
			.@name$ = "Random Drops";
			.@qty = rand(10, 15);
			break;
			
		case 2:
			.@mob = 1031;
			.@name$ = "Random Poporing";
			.@qty = rand(15, 20);
			break;
	}
	
	// ═══════════════════════════════════════
	// SPAWN
	// ═══════════════════════════════════════
	
	monster "prontera", 0, 0, .@name$, .@mob, .@qty;
	
	announce "━━ " + .@qty + " " + .@name$ + " appeared! ━━", bc_map | bc_blue;
	
	// Restart timer
	initnpctimer;
	end;
}
```

---

## 🔍 Line by Line Analysis

```javascript
.@type = rand(3);
```
**→** rand(3) returns 0, 1 or 2  
**→** 3 different mob types  
**→** Equal chance (33.3% each)

```javascript
.@qty = rand(5, 10);
```
**→** rand(min, max) = between 5 and 10  
**→** Always variable quantity  
**→** Avoids monotony

```javascript
monster "prontera", 0, 0, .@name$, .@mob, .@qty;
```
**→** Dynamic variables (not hardcoded)  
**→** Mob and quantity change each spawn  
**→** **PROFESSIONAL PATTERN!**

---

### Example 2: Intermediate - System with Probabilities

**Objective:** Spawn with different chances (rare vs common).

```javascript
//═══════════════════════════════════════════════════════════
// PROBABILITY SPAWN SYSTEM
//═══════════════════════════════════════════════════════════

-	script	ProbabilitySpawner	-1,{
end;

OnInit:
	initnpctimer;
	end;

OnTimer120000:  // Every 2 minutes
	// ═══════════════════════════════════════
	// PROBABILITY ROLL
	// ═══════════════════════════════════════
	
	.@chance = rand(1, 100);
	
	if (.@chance <= 50) {
		// ═══════════════════════════════════════
		// 50% - COMMON
		// ═══════════════════════════════════════
		
		.@mob = 1002;
		.@name$ = "[Common] Poring";
		.@qty = rand(10, 20);
		.@color$ = "bc_blue";
		
	} else if (.@chance <= 80) {
		// ═══════════════════════════════════════
		// 30% - UNCOMMON
		// ═══════════════════════════════════════
		
		.@mob = 1113;
		.@name$ = "[Uncommon] Drops";
		.@qty = rand(5, 10);
		.@color$ = "bc_green";
		
	} else if (.@chance <= 95) {
		// ═══════════════════════════════════════
		// 15% - RARE
		// ═══════════════════════════════════════
		
		.@mob = 1031;
		.@name$ = "[Rare] Poporing";
		.@qty = rand(3, 5);
		.@color$ = "bc_yellow";
		
	} else {
		// ═══════════════════════════════════════
		// 5% - LEGENDARY
		// ═══════════════════════════════════════
		
		.@mob = 1096;
		.@name$ = "[LEGENDARY] Angeling";
		.@qty = 1;
		.@color$ = "bc_red";
		
		// Special announcement for legendary
		announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
		announce "★ LEGENDARY APPEARED! ★", bc_all | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	}
	
	// ═══════════════════════════════════════
	// SPAWN
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 100, 200, 200, .@name$, .@mob, .@qty;
	
	// Normal announcement
	if (.@chance > 5) {
		announce "━━ " + .@name$ + " x" + .@qty + " ━━", bc_map | bc_blue;
	}
	
	// Restart
	initnpctimer;
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: rand() Without Variable

```javascript
// ✗ PROBLEM:
monster "prontera", 0, 0, "Mob", 1002, rand(10, 20);
// rand() calculated only once = fixed quantity!
```

```javascript
// ✓ CORRECT:
.@qty = rand(10, 20);
monster "prontera", 0, 0, "Mob", 1002, .@qty;
// Calculated each execution
```

---

### Error 2: Wrong Probabilities

```javascript
// ✗ PROBLEM:
if (rand(100) < 50) // 50%
if (rand(100) < 20) // 20%
// Total = 70% (not 100%!)
```

```javascript
// ✓ CORRECT:
.@r = rand(1, 100);
if (.@r <= 50) // 50%
else if (.@r <= 80) // 30% (80-50)
else // 20% (100-80)
// Total = 100%
```

---

### Error 3: No Feedback

```javascript
// ✗ PROBLEM:
monster "map", 0, 0, "Mob", 1002, rand(10, 20);
// Player doesn't know what spawned!
```

```javascript
// ✓ CORRECT:
.@qty = rand(10, 20);
monster "map", 0, 0, "Mob", 1002, .@qty;
announce .@qty + " mobs appeared!", bc_map;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - 3 Random Types

**Objective:** System with 3 different mobs

**Requirements:**
- rand(3) for choice
- Variable quantities
- 1 minute timer
- Appropriate feedback

---

### Challenge 2: Intermediate - Rarity System

**Objective:** 4 levels (Common/Uncommon/Rare/Epic)

**Requirements:**
- Common: 60%
- Uncommon: 25%
- Rare: 12%
- Epic: 3%
- Announcements per rarity
- Different colors

---

### Challenge 3: Advanced - Adaptive Spawn

**Objective:** Increase difficulty over time

**Requirements:**
- Stronger mob each hour
- Growing quantity
- "Evolution" announcements
- Daily reset

---

## 📚 Lesson Summary

You learned:

✅ **rand()** - basic randomness  
✅ **switch + rand** - type selection  
✅ **Weighted probabilities**  
✅ **Dynamic variables** vs hardcoded  
✅ **Feedback** per rarity  
✅ **Professional patterns** for spawn  

### Verification Checklist

- [ ] Do I use rand() correctly?
- [ ] Do probabilities sum to 100%?
- [ ] Is feedback implemented?
- [ ] Dynamic variables?
- [ ] Balanced system?

---

## 🔗 Next Steps

**Next Lesson:** [Time-based Spawn and mobcount](lesson-04-spawn-tempo.md)

In the next lesson you will learn:
- mobcount for tracking
- Spawn with maximum limit
- Wave systems
- Advanced timers

**Get ready for:** Controlling mob population!

---

**[→ Next Lesson: Time-based Spawn](lesson-04-spawn-tempo.md)**

[← Previous Lesson: areamonster](lesson-02-areamonster.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
