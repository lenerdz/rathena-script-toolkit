# Lesson 12: addmonsterdrop - Custom Drops

## 🎯 Lesson Objective

Master `addmonsterdrop` and `delmonsterdrop` to create dynamic loot tables, special events, and balanced economy.

**Estimated duration:** 1h 30min  
**Level:** Advanced  
**Prerequisite:** Lessons 01-11 completed

---

## 📖 Why Does This Matter?

**Drop control** = **Economy** and **Events**!

**Fixed drops only (mob_db):**
- ❌ No special events
- ❌ No drop boost
- ❌ No variation
- ❌ **Monotony!**

**Dynamic drops:**
- ✅ Drop boost events
- ✅ Seasonal drops
- ✅ Balanced economy
- ✅ **Constant variety!**

### Real-World Analogy

```
FIXED STORE:               PROMOTIONS:
┌──────────────────┐       ┌───────────────────────┐
│ Fixed prices     │       │ Black Friday          │
│ Fixed products   │  VS   │ Seasonal events       │
│ Monotony         │       │ Flash sales           │
│                  │       │ → DYNAMIC!            │
└──────────────────┘       └───────────────────────┘
```

**addmonsterdrop** = Dynamic promotions on server!

---

## 💡 Drop Management Commands

### Syntax

```javascript
// ADD DROP
addmonsterdrop <mob_id>, <item_id>, <chance>;

// REMOVE DROP
delmonsterdrop <mob_id>, <item_id>;
```

### Parameters

```
mob_id:    Monster ID (1002 = Poring)
item_id:   Item ID (512 = Apple)
chance:    Drop rate (1-10000)

RATE:
10000 = 100%
5000  = 50%
1000  = 10%
100   = 1%
10    = 0.1%
1     = 0.01%
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Drop Boost Event

**Objective:** 2x drop rate for 1 hour.

```javascript
//═══════════════════════════════════════════════════════════
// DROP BOOST EVENT
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Drop Event	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Restricted access!";
		close;
	}
	
	mes "[Drop Boost Event]";
	mes "Start 2x drop event?";
	mes " ";
	mes "Duration: 1 hour";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Starting event...";
	close2;
	
	donpcevent "DropBoostEvent::OnStart";
	end;
}

// ═══════════════════════════════════════════════════════════
// DROP BOOST SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	DropBoostEvent	-1,{
end;

OnStart:
	// ═══════════════════════════════════════
	// ADD EXTRA DROPS
	// ═══════════════════════════════════════
	
	// Poring: +Apple (50% extra)
	addmonsterdrop 1002, 512, 5000;
	
	// Drops: +Jellopy (50% extra)
	addmonsterdrop 1113, 909, 5000;
	
	// Poporing: +Sticky Mucus (30% extra)
	addmonsterdrop 1031, 938, 3000;
	
	// ═══════════════════════════════════════
	// ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎁 DROP BOOST EVENT!          ║", bc_all | bc_yellow;
	announce "║  Duration: 1 hour              ║", bc_all | bc_yellow;
	announce "║  Rate: 2x                      ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[DROP EVENT] Started";
	
	// ═══════════════════════════════════════
	// 1 HOUR TIMER
	// ═══════════════════════════════════════
	
	sleep 3600000;  // 1 hour
	
	// ═══════════════════════════════════════
	// REMOVE EXTRA DROPS
	// ═══════════════════════════════════════
	
	delmonsterdrop 1002, 512;
	delmonsterdrop 1113, 909;
	delmonsterdrop 1031, 938;
	
	// ═══════════════════════════════════════
	// END ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "━━ Drop Boost Event ENDED! ━━", bc_all | bc_blue;
	
	debugmes "[DROP EVENT] Ended";
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis

```javascript
addmonsterdrop 1002, 512, 5000;
```
**→** Mob ID: 1002 (Poring)  
**→** Item ID: 512 (Apple)  
**→** Chance: 5000 = 50%  
**→** **ADDS TO** existing drop table

```javascript
delmonsterdrop 1002, 512;
```
**→** Removes the added drop  
**→** **IMPORTANT:** Only drops added by script  
**→** Drops from mob_db.yml remain

```javascript
sleep 3600000;  // 1 hour
```
**→** Event lasts 1 hour  
**→** Then removes automatically  
**→** **PATTERN:** Always clean up after!

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Removing Drops

```javascript
// ✗ PROBLEM:
addmonsterdrop 1002, 512, 5000;
// Never removes = permanent!
```

```javascript
// ✓ CORRECT:
addmonsterdrop 1002, 512, 5000;
sleep 3600000;
delmonsterdrop 1002, 512;  // Clean up!
```

---

### Error 2: Wrong Rate

```javascript
// ✗ PROBLEM:
addmonsterdrop 1002, 512, 50;
// 50 = 0.5%, not 50%!
```

```javascript
// ✓ CORRECT:
addmonsterdrop 1002, 512, 5000;  // 50%
// Rate in base 10000
```

---

### Error 3: Invalid Item ID

```javascript
// ✗ PROBLEM:
addmonsterdrop 1002, 99999, 5000;
// Item doesn't exist = error!
```

```javascript
// ✓ CORRECT:
// Check item_db.yml first
addmonsterdrop 1002, 512, 5000;  // Apple exists
```

---

## 🎮 Practical Exercises

### Challenge 1: 1 Hour Event

**Objective:** Simple drop boost

**Requirements:**
- 3 different mobs
- 2x drop rate
- Auto-remove after 1h

---

### Challenge 2: Seasonal Drop

**Objective:** Special drops by season

**Requirements:**
- Christmas: Christmas items
- Halloween: Pumpkins
- Summer: Ice creams
- Automatic rotation

---

### Challenge 3: Progressive Drop Event

**Objective:** Drops increase with time

**Requirements:**
- Hour 1: 1.5x
- Hour 2: 2x
- Hour 3: 3x
- Announce per phase

---

## 📚 Lesson Summary

You learned:

✅ **addmonsterdrop** - add drops  
✅ **delmonsterdrop** - remove drops  
✅ **Drop rate** (base 10000)  
✅ **Temporary events**  
✅ **Drop cleanup**  
✅ **Drop boost** events  

### Verification Checklist

- [ ] Can add drops?
- [ ] Understand rate (10000)?
- [ ] Always remove after?
- [ ] Temporary events working?

---

## 🔗 Next Steps

**Next Lesson:** [delmonsterdrop and Drop Tables](lesson-13-delmonsterdrop.md)

In the next lesson you'll learn:
- Managing drop tables
- Cleaning multiple drops
- Drop rotation systems

**Get ready for:** Managing loot tables!

---

**[→ Next Lesson: delmonsterdrop](lesson-13-delmonsterdrop.md)**

[← Previous Lesson: Boss Ranking](lesson-11-boss-ranking.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
