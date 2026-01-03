# Lesson 13: delmonsterdrop - Drop Table Management

## 🎯 Lesson Objective

Master `delmonsterdrop` to manage dynamic drop tables, clean up events, and create loot rotation systems.

**Estimated duration:** 1h 30min  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lesson 12 (addmonsterdrop) completed

---

## 📖 Why Does This Matter?

**Drop cleanup** = **Total control** of economy!

**Without management:**
- ❌ Unwanted permanent drops
- ❌ Events never end
- ❌ Broken economy
- ❌ **Out of control!**

**With management:**
- ✅ Temporary events
- ✅ Balanced economy
- ✅ Drop rotation
- ✅ **Professional control!**

### Real-World Analogy

```
WITHOUT CLEANUP:           WITH CLEANUP:
┌──────────────────┐       ┌───────────────────────┐
│ BLACK FRIDAY     │       │ 50% OFF Promotion     │
│ promotion never  │  VS   │ Valid until Sunday    │
│ ends             │       │ → Monday: normal      │
│ Always low       │       │    prices             │
│ prices = loss    │       │ → SUSTAINABLE!        │
└──────────────────┘       └───────────────────────┘
```

**delmonsterdrop** = End promotions at the right time!

---

## 💡 delmonsterdrop Command

### Syntax

```javascript
// REMOVE SPECIFIC DROP
delmonsterdrop <mob_id>, <item_id>;
```

### Parameters

```javascript
delmonsterdrop 1002, 512;
               │     │
               │     └─ 2. Item ID to remove
               └─ 1. Mob ID
```

**IMPORTANT:**
- Removes **only** drops added by `addmonsterdrop`
- Does **NOT** remove drops from `mob_db.yml`
- Must be called for each item individually

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Temporary Event

**Objective:** 2-hour drop boost with automatic cleanup.

```javascript
//═══════════════════════════════════════════════════════════
// TEMPORARY DROP EVENT - 2 HOURS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Drop Event Manager	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Restricted access!";
		close;
	}
	
	mes "[Drop Event Manager]";
	mes "Start 2-hour event?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Starting event...";
	close2;
	
	donpcevent "DropEventSystem::OnStart2Hours";
	end;
}

// ═══════════════════════════════════════════════════════════
// DROP EVENT SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	DropEventSystem	-1,{
end;

OnStart2Hours:
	// ═══════════════════════════════════════
	// CHECK IF ALREADY ACTIVE
	// ═══════════════════════════════════════
	
	if (.event_active) {
		announce "━━ Event already active! ━━", bc_all | bc_red;
		end;
	}
	
	.event_active = 1;
	
	// ═══════════════════════════════════════
	// ADD EXTRA DROPS
	// ═══════════════════════════════════════
	
	addmonsterdrop 1002, 512, 5000;   // Poring → Apple 50%
	addmonsterdrop 1002, 513, 3000;   // Poring → Banana 30%
	
	addmonsterdrop 1113, 909, 5000;   // Drops → Jellopy 50%
	addmonsterdrop 1113, 512, 2000;   // Drops → Apple 20%
	
	addmonsterdrop 1031, 938, 4000;   // Poporing → Sticky Mucus 40%
	
	// ═══════════════════════════════════════
	// START ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎁 DROP BOOST EVENT!          ║", bc_all | bc_yellow;
	announce "║  Duration: 2 HOURS             ║", bc_all | bc_yellow;
	announce "║  Boost: 2x - 3x                ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[DROP EVENT] Started at " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	
	// ═══════════════════════════════════════
	// PERIODIC WARNINGS
	// ═══════════════════════════════════════
	
	sleep 3600000;  // 1 hour
	announce "━━ Drop Event: 1 hour remaining! ━━", bc_all | bc_yellow;
	
	sleep 1800000;  // 30 min
	announce "━━ Drop Event: 30 minutes remaining! ━━", bc_all | bc_yellow;
	
	sleep 1500000;  // 25 min
	announce "━━ Drop Event: 5 MINUTES REMAINING! ━━", bc_all | bc_red;
	
	sleep 240000;  // 4 min
	announce "━━ Drop Event: 1 MINUTE! ━━", bc_all | bc_red;
	
	sleep 60000;  // 1 min
	
	// ═══════════════════════════════════════
	// REMOVE ALL DROPS
	// ═══════════════════════════════════════
	
	delmonsterdrop 1002, 512;
	delmonsterdrop 1002, 513;
	delmonsterdrop 1113, 909;
	delmonsterdrop 1113, 512;
	delmonsterdrop 1031, 938;
	
	.event_active = 0;
	
	// ═══════════════════════════════════════
	// END ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  Drop Event ENDED!             ║", bc_all | bc_blue;
	announce "║  Thank you for participating!  ║", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	debugmes "[DROP EVENT] Ended at " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis

```javascript
if (.event_active) {
	announce "━━ Event already active! ━━", bc_all | bc_red;
	end;
}
```
**→** **BEST PRACTICE:** Prevent multiple simultaneous events  
**→** `.event_active` flag controls state  
**→** Avoids conflicts and duplication

```javascript
delmonsterdrop 1002, 512;
delmonsterdrop 1002, 513;
```
**→** **PATTERN:** Clean up ALL added drops  
**→** One command per item  
**→** Order doesn't matter

```javascript
sleep 3600000;  // 1 hour
announce "━━ Drop Event: 1 hour remaining! ━━";
```
**→** **UX:** Periodic warnings keep players engaged  
**→** Creates sense of urgency  
**→** Increases participation

---

### Example 2: Advanced - Weekly Drop Rotation

**Objective:** System that rotates different drops each day of the week.

```javascript
//═══════════════════════════════════════════════════════════
// WEEKLY DROP ROTATION SYSTEM
//═══════════════════════════════════════════════════════════

-	script	WeeklyDropRotation	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// START ROTATION
	// ═══════════════════════════════════════
	
	.current_day = -1;
	
	donpcevent "WeeklyDropRotation::OnCheckDay";
	
	// Timer every hour to check day change
	initnpctimer;
	end;

OnTimer3600000:  // Every 1 hour
	donpcevent "WeeklyDropRotation::OnCheckDay";
	initnpctimer;
	end;

OnCheckDay:
	.@today = gettime(DT_DAYOFWEEK);
	
	// If day changed
	if (.@today != .current_day) {
		// Clear previous day's drops
		if (.current_day >= 0) {
			donpcevent "WeeklyDropRotation::OnClearDrops";
		}
		
		// Apply new day's drops
		.current_day = .@today;
		donpcevent "WeeklyDropRotation::OnApplyDailyDrops";
	}
	
	end;

OnClearDrops:
	// ═══════════════════════════════════════
	// CLEAR ALL ROTATION DROPS
	// ═══════════════════════════════════════
	
	debugmes "[ROTATION] Clearing drops...";
	
	// Sunday
	delmonsterdrop 1002, 607;  // Yggdrasil Berry
	
	// Monday
	delmonsterdrop 1113, 512;  // Apple
	delmonsterdrop 1113, 513;  // Banana
	
	// Tuesday
	delmonsterdrop 1031, 608;  // Yggdrasil Seed
	
	// Wednesday
	delmonsterdrop 1002, 909;  // Jellopy
	delmonsterdrop 1113, 909;
	
	// Thursday
	delmonsterdrop 1031, 938;  // Sticky Mucus
	
	// Friday
	delmonsterdrop 1002, 512;
	delmonsterdrop 1002, 513;
	delmonsterdrop 1031, 512;
	
	// Saturday
	delmonsterdrop 1002, 607;
	delmonsterdrop 1113, 607;
	delmonsterdrop 1031, 607;
	
	end;

OnApplyDailyDrops:
	// ═══════════════════════════════════════
	// APPLY DAY'S DROPS
	// ═══════════════════════════════════════
	
	.@day = .current_day;
	
	switch (.@day) {
		case 0:  // Sunday - RARE DAY
			addmonsterdrop 1002, 607, 100;  // 1% Yggdrasil Berry
			.@day_name$ = "Sunday - RARE DAY";
			break;
		
		case 1:  // Monday - HEALING DAY
			addmonsterdrop 1113, 512, 3000;  // 30% Apple
			addmonsterdrop 1113, 513, 2000;  // 20% Banana
			.@day_name$ = "Monday - HEALING DAY";
			break;
		
		case 2:  // Tuesday - SEED DAY
			addmonsterdrop 1031, 608, 500;  // 5% Yggdrasil Seed
			.@day_name$ = "Tuesday - SEED DAY";
			break;
		
		case 3:  // Wednesday - MATERIAL DAY
			addmonsterdrop 1002, 909, 8000;  // 80% Jellopy
			addmonsterdrop 1113, 909, 8000;
			.@day_name$ = "Wednesday - MATERIAL DAY";
			break;
		
		case 4:  // Thursday - STICKY DAY
			addmonsterdrop 1031, 938, 7000;  // 70% Sticky Mucus
			.@day_name$ = "Thursday - STICKY DAY";
			break;
		
		case 5:  // Friday - BOOST DAY
			addmonsterdrop 1002, 512, 5000;
			addmonsterdrop 1002, 513, 5000;
			addmonsterdrop 1031, 512, 5000;
			.@day_name$ = "Friday - BOOST DAY";
			break;
		
		case 6:  // Saturday - EPIC DAY
			addmonsterdrop 1002, 607, 200;  // 2% Berry
			addmonsterdrop 1113, 607, 200;
			addmonsterdrop 1031, 607, 200;
			.@day_name$ = "Saturday - EPIC DAY";
			break;
	}
	
	// ═══════════════════════════════════════
	// ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  📅 DAILY ROTATION!            ║", bc_all | bc_blue;
	announce "║  " + .@day_name$, bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	debugmes "[ROTATION] Applied: " + .@day_name$;
	
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting to Clean Up

```javascript
// ✗ PROBLEM:
addmonsterdrop 1002, 512, 5000;
// Never calls delmonsterdrop = permanent!
```

```javascript
// ✓ CORRECT:
addmonsterdrop 1002, 512, 5000;
sleep 3600000;
delmonsterdrop 1002, 512;  // ALWAYS clean up!
```

---

### Error 2: Trying to Remove mob_db Drop

```javascript
// ✗ PROBLEM:
delmonsterdrop 1002, 909;
// If Jellopy is in mob_db.yml, won't remove!
```

```javascript
// ✓ CORRECT:
// delmonsterdrop only removes drops added by script
// Native mob_db drops always remain
```

---

### Error 3: Not Checking If Active

```javascript
// ✗ PROBLEM:
OnStart:
	addmonsterdrop 1002, 512, 5000;
	// Can be called multiple times!
```

```javascript
// ✓ CORRECT:
OnStart:
	if (.event_active) end;  // Prevent duplication
	.event_active = 1;
	addmonsterdrop 1002, 512, 5000;
```

---

## 🎮 Practical Exercises

### Challenge 1: 30 Minute Event

**Objective:** Quick drop boost

**Requirements:**
- 3 different mobs
- 3x drop rate
- Warnings: 15min, 5min, 1min
- Auto-cleanup

---

### Challenge 2: Weekend Rotation

**Objective:** Special drops Saturday and Sunday

**Requirements:**
- Detect weekend
- Epic drops
- Auto-activate/deactivate
- Appropriate announcements

---

### Challenge 3: Phase System

**Objective:** Event that evolves in 3 phases

**Requirements:**
- Phase 1 (1h): 1.5x drops
- Phase 2 (1h): 2x drops
- Phase 3 (1h): 3x drops
- Clean between phases
- Progress dashboard

---

## 📚 Lesson Summary

You learned:

✅ **delmonsterdrop** - remove drops  
✅ **Cleanup** of temporary events  
✅ **Rotation** of drops by day  
✅ **Flags** to prevent duplication  
✅ **Periodic warnings** for UX  
✅ **Switch/case** for rotations  

### Verification Checklist

- [ ] Always clean up drops after?
- [ ] Use flags to prevent duplication?
- [ ] Periodic warnings implemented?
- [ ] Understand it doesn't remove mob_db?

---

## 🔗 Next Steps

**Next Lesson:** [mob_idleevent - Idle Events](lesson-14-mob-idleevent.md)

In the next lesson you'll learn:
- Detect idle mobs
- Idle behaviors
- Automatic patrol
- Advanced boss mechanics

**Get ready for:** Intelligent mobs!

---

**[→ Next Lesson: mob_idleevent](lesson-14-mob-idleevent.md)**

[← Previous Lesson: addmonsterdrop](lesson-12-addmonsterdrop.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
