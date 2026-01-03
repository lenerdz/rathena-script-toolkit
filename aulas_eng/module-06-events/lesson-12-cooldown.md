# Lesson 12: Cooldown Systems

## 🎯 Lesson Objective

Master the creation of robust cooldown systems for skills, items, and actions, with multiple patterns: simple, charges, shared, and daily.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-11 complete

---

## 📖 Why Does This Matter?

Cooldowns are **essential for balanced gameplay**! They control pace and prevent spam:

**Without cooldowns:**
- ❌ Players spam skills
- ❌ No strategy or timing
- ❌ Infinite resources
- ❌ Broken gameplay

**With well-made cooldowns:**
- ✅ Strategic skill usage
- ✅ Timing and important decisions
- ✅ Natural balancing
- ✅ Deep and satisfying gameplay!

### Real World Analogy

```
WITHOUT COOLDOWN:           WITH COOLDOWN:
┌────────────────────┐      ┌──────────────────────────┐
│ Infinite coffee    │      │ 1 coffee every 4 hours   │
│ Drink 20x in a row │  VS  │ Need to wait             │
│ Overdose guaranteed│      │ Conscious use            │
│ No planning        │      │ Plan when to drink       │
└────────────────────┘      └──────────────────────────┘
```

**Cooldown** = Pace control and balancing!

---

## 💡 Cooldown Types

### 1. Simple Cooldown (Timestamp)
```
Most basic and efficient:

Use → Timestamp = now + duration
     ↓
Check → If timestamp > now = on cooldown
```

### 2. Charge System
```
Multiple "charges" that recover:

3/3 charges → Use 1 → 2/3 charges
     ↓ (wait 30s)
   3/3 charges (recovered 1)
```

### 3. Shared Cooldown
```
Multiple skills share same CD:

Skill A, B or C → All enter CD
```

### 4. Daily Limit
```
Usage limit per day:

5 uses/day → Use 3 → 2 remaining
     ↓ (midnight)
5 uses/day (automatic reset)
```

---

## 📝 Basic Cooldown Flow

```
SIMPLE COOLDOWN FLOW
==========================

Player tries to use skill:
  ↓
Check: #skill_cd > gettimetick(2)?
  ↓ YES: On cooldown
  └─→ Show remaining time
      end;
  ↓ NO: Can use
Apply skill effect
  ↓
#skill_cd = gettimetick(2) + duration
  ↓
Skill on cooldown!
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Cooldown

**Objective:** Basic skill with 60 second cooldown.

```javascript
prontera,150,150,4	script	Simple Cooldown	4_M_SAGE_C	{
	mes "[Simple Skill]";
	
	// ═══════════════════════════════════════
	// CHECK COOLDOWN
	// ═══════════════════════════════════════
	
	if (#skill_cooldown > gettimetick(2)) {
		.@remaining = #skill_cooldown - gettimetick(2);
		
		mes "Skill on cooldown!";
		mes " ";
		mes "Remaining time: ^FF0000" + .@remaining + "s^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// SKILL AVAILABLE
	// ═══════════════════════════════════════
	
	mes "Skill ready!";
	mes " ";
	mes "Use ^00FF00Power Strike^000000?";
	mes "Cooldown: 60 seconds";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Skill used!";
		close2;
		
		// ─────────────────────────────────
		// APPLY EFFECT
		// ─────────────────────────────────
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  ⚡ POWER STRIKE!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		sc_start SC_BLESSING, 30000, 10;
		specialeffect2 EF_TEIHIT3;
		
		// ─────────────────────────────────
		// APPLY COOLDOWN
		// ─────────────────────────────────
		
		#skill_cooldown = gettimetick(2) + 60;
		
		dispbottom "Cooldown: 60 seconds";
		
		end;
	}
	
	close;
}
```

**Features:**
- Simple cooldown with timestamp
- Check before using
- Clear feedback of remaining time

---

### Example 2: Intermediate - Charge System

**Objective:** Skill with 3 charges that recover every 30s.

```javascript
prontera,155,150,4	script	Charge System	4_M_BARBER	{
	mes "[Charge System]";
	mes "Skill with multiple charges!";
	next;
	
	// ═══════════════════════════════════════
	// RECOVER CHARGES
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	// Initialize if first time
	if (#charge_last_update == 0) {
		#charge_last_update = .@now;
		#charges = 3;
	}
	
	// Calculate recovered charges
	if (#charge_last_update < .@now && #charges < 3) {
		.@time_passed = .@now - #charge_last_update;
		.@charges_recovered = .@time_passed / 30;  // 1 charge every 30s
		
		if (.@charges_recovered > 0) {
			#charges += .@charges_recovered;
			
			if (#charges > 3) {
				#charges = 3;  // Max 3 charges
			}
			
			#charge_last_update = .@now;
		}
	}
	
	// ═══════════════════════════════════════
	// SHOW STATUS
	// ═══════════════════════════════════════
	
	mes "Charges: ^0000FF";
	
	// Show visually
	for (.@i = 0; .@i < 3; .@i++) {
		if (.@i < #charges) {
			mes "●";  // Full charge
		} else {
			mes "○";  // Empty charge
		}
	}
	
	mes "^000000";
	mes " ";
	mes "Available: ^00FF00" + #charges + "/3^000000";
	
	// Next charge
	if (#charges < 3) {
		.@next_charge = 30 - ((.@now - #charge_last_update) % 30);
		mes "Next: ^FFFF00" + .@next_charge + "s^000000";
	} else {
		mes "^00FF00Maximum reached!^000000";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// CHECK IF CAN USE
	// ═══════════════════════════════════════
	
	if (#charges <= 0) {
		mes "No charges available!";
		mes " ";
		mes "Wait to recover.";
		close;
	}
	
	mes "Use one charge?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Charge used!";
		close2;
		
		// ─────────────────────────────────
		// CONSUME CHARGE
		// ─────────────────────────────────
		
		#charges--;
		#charge_last_update = gettimetick(2);
		
		announce "⚡ Charge used! Remaining: " + #charges + "/3", bc_self | bc_blue;
		
		// Effect
		sc_start SC_BLESSING, 15000, 10;
		getexp 5000, 2500;
		specialeffect2 EF_ENHANCE;
		
		end;
	}
	
	close;
}
```

**Features:**
- Charge system (charges)
- Automatic recovery every 30s
- Visual feedback of charges

---

### Example 3: Advanced - Complete Multi-Cooldown System

**Objective:** Complete manager with all cooldown types.

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE COOLDOWN SYSTEM
//═══════════════════════════════════════════════════════════

-	script	CooldownManager	-1,{
end;

// ═══════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════

function	CheckCooldown	{
	// getarg(0) = Cooldown ID (0-9)
	// Returns: 0 = ready, N = seconds remaining
	
	.@cd_id = getarg(0);
	.@now = gettimetick(2);
	
	if (#cooldowns[.@cd_id] > .@now) {
		return #cooldowns[.@cd_id] - .@now;
	}
	
	return 0;
}

function	SetCooldown	{
	// getarg(0) = Cooldown ID
	// getarg(1) = Duration in seconds
	
	.@cd_id = getarg(0);
	.@duration = getarg(1);
	
	#cooldowns[.@cd_id] = gettimetick(2) + .@duration;
	
	// Timer to notify when finished
	addtimer .@duration * 1000, "CooldownManager::OnCooldownEnd";
	
	return 1;
}

function	ReduceCooldown	{
	// getarg(0) = Cooldown ID
	// getarg(1) = Reduction in seconds
	
	.@cd_id = getarg(0);
	.@reduction = getarg(1);
	.@now = gettimetick(2);
	
	if (#cooldowns[.@cd_id] > .@now) {
		#cooldowns[.@cd_id] -= .@reduction;
		
		// Cannot be negative
		if (#cooldowns[.@cd_id] < .@now) {
			#cooldowns[.@cd_id] = .@now;
		}
		
		return 1;
	}
	
	return 0;
}

function	ResetCooldown	{
	// getarg(0) = Cooldown ID
	
	.@cd_id = getarg(0);
	#cooldowns[.@cd_id] = 0;
	
	return 1;
}

function	FormatTime	{
	// getarg(0) = Seconds
	// Returns formatted string (ex: "1h 23m 45s")
	
	.@seconds = getarg(0);
	
	if (.@seconds >= 3600) {
		// Hours
		.@hours = .@seconds / 3600;
		.@mins = (.@seconds % 3600) / 60;
		.@secs = .@seconds % 60;
		
		return .@hours + "h " + .@mins + "m " + .@secs + "s";
		
	} else if (.@seconds >= 60) {
		// Minutes
		.@mins = .@seconds / 60;
		.@secs = .@seconds % 60;
		
		return .@mins + "m " + .@secs + "s";
		
	} else {
		// Seconds
		return .@seconds + "s";
	}
}

// ═══════════════════════════════════════
// END NOTIFICATION
// ═══════════════════════════════════════

OnCooldownEnd:
	announce "✓ Cooldown ready!", bc_self | bc_green;
	specialeffect2 EF_ENHANCE;
	end;
}

// ═══════════════════════════════════════
// TEST NPC
// ═══════════════════════════════════════

prontera,160,150,4	script	Cooldown System	4_F_SISTER	{
	mes "[Cooldown System]";
	mes "Test cooldowns!";
	next;
	
	while (1) {
		mes "[Menu]";
		next;
		
		switch (select("Skill 1 (30s):Skill 2 (60s):Skill 3 (5min):View Status:Reduce CDs:Reset All:Exit")) {
		case 1:
			// ─────────────────────────────────
			// SKILL 1 - 30s
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 0);
			
			if (.@cd > 0) {
				mes "Skill 1 on cooldown!";
				mes " ";
				mes "Time: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Use Skill 1?";
			mes "Cooldown: 30 seconds";
			next;
			
			if (select("Yes:No") == 2) continue;
			
			mes "Skill 1 used!";
			close2;
			
			callfunc("SetCooldown", 0, 30);
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			announce "  ⚡ SKILL 1!", bc_self | bc_blue;
			announce "  CD: 30s", bc_self | bc_blue;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			
			sc_start SC_BLESSING, 15000, 10;
			getexp 5000, 2500;
			
			end;
			
		case 2:
			// ─────────────────────────────────
			// SKILL 2 - 60s
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 1);
			
			if (.@cd > 0) {
				mes "Skill 2 on cooldown!";
				mes " ";
				mes "Time: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Use Skill 2?";
			mes "Cooldown: 60 seconds";
			next;
			
			if (select("Yes:No") == 2) continue;
			
			mes "Skill 2 used!";
			close2;
			
			callfunc("SetCooldown", 1, 60);
			
			announce "⚡ SKILL 2! CD: 60s", bc_self | bc_blue;
			
			sc_start SC_INCREASEAGI, 30000, 10;
			getexp 10000, 5000;
			
			end;
			
		case 3:
			// ─────────────────────────────────
			// SKILL 3 - 5 minutes
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 2);
			
			if (.@cd > 0) {
				mes "Skill 3 on cooldown!";
				mes " ";
				mes "Time: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Use Skill 3?";
			mes "Cooldown: 5 minutes";
			mes " ";
			mes "^FF0000Powerful skill!^000000";
			next;
			
			if (select("Yes:No") == 2) continue;
			
			mes "Skill 3 used!";
			close2;
			
			callfunc("SetCooldown", 2, 300);
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
			announce "  ★ ULTIMATE SKILL!", bc_self | bc_red;
			announce "  CD: 5 minutes", bc_self | bc_red;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
			
			sc_start SC_IMPOSITIO, 60000, 10;
			getexp 50000, 25000;
			Zeny += 10000;
			specialeffect2 EF_LORD;
			
			end;
			
		case 4:
			// ─────────────────────────────────
			// VIEW STATUS
			// ─────────────────────────────────
			
			mes "[Cooldown Status]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			
			.@cd1 = callfunc("CheckCooldown", 0);
			.@cd2 = callfunc("CheckCooldown", 1);
			.@cd3 = callfunc("CheckCooldown", 2);
			
			// Skill 1
			if (.@cd1 > 0) {
				mes "Skill 1: ^FF0000" + callfunc("FormatTime", .@cd1) + "^000000";
			} else {
				mes "Skill 1: ^00FF00Ready^000000";
			}
			
			// Skill 2
			if (.@cd2 > 0) {
				mes "Skill 2: ^FF0000" + callfunc("FormatTime", .@cd2) + "^000000";
			} else {
				mes "Skill 2: ^00FF00Ready^000000";
			}
			
			// Skill 3
			if (.@cd3 > 0) {
				mes "Skill 3: ^FF0000" + callfunc("FormatTime", .@cd3) + "^000000";
			} else {
				mes "Skill 3: ^00FF00Ready^000000";
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 5:
			// ─────────────────────────────────
			// REDUCE COOLDOWNS
			// ─────────────────────────────────
			
			mes "Reduce all cooldowns by 50%?";
			next;
			
			if (select("Yes:No") == 2) continue;
			
			.@cd1 = callfunc("CheckCooldown", 0);
			.@cd2 = callfunc("CheckCooldown", 1);
			.@cd3 = callfunc("CheckCooldown", 2);
			
			if (.@cd1 > 0) callfunc("ReduceCooldown", 0, .@cd1 / 2);
			if (.@cd2 > 0) callfunc("ReduceCooldown", 1, .@cd2 / 2);
			if (.@cd3 > 0) callfunc("ReduceCooldown", 2, .@cd3 / 2);
			
			mes "Cooldowns reduced by 50%!";
			
			announce "Cooldowns reduced!", bc_self | bc_green;
			
			next;
			continue;
			
		case 6:
			// ─────────────────────────────────
			// RESET ALL
			// ─────────────────────────────────
			
			mes "Reset all cooldowns?";
			next;
			
			if (select("Yes:No") == 2) continue;
			
			callfunc("ResetCooldown", 0);
			callfunc("ResetCooldown", 1);
			callfunc("ResetCooldown", 2);
			
			mes "All cooldowns reset!";
			
			announce "Cooldowns reset!", bc_self | bc_blue;
			
			next;
			continue;
			
		case 7:
			mes "See you!";
			close;
		}
	}
}
```

---

## 🔍 Line-by-Line Analysis (Charge System)

```javascript
.@time_passed = .@now - #charge_last_update;
```
**→** Calculates how many seconds passed since last update

```javascript
.@charges_recovered = .@time_passed / 30;
```
**→** Divides by 30 seconds = 1 charge every 30s  
**→** If 90s passed = 3 charges recovered

```javascript
if (.@charges_recovered > 0) {
	#charges += .@charges_recovered;
```
**→** Adds recovered charges

```javascript
	if (#charges > 3) {
		#charges = 3;
	}
```
**→** **CRITICAL:** Limits to maximum (3)  
**→** Cannot have 10 accumulated charges!

```javascript
	#charge_last_update = .@now;
```
**→** Updates timestamp for next calculation

---

## 🎯 Real Use Cases

### When to Use Each Type?

✅ **Simple Cooldown**
```javascript
// Skills with fixed CD
// Consumable items
```

✅ **Charge System**
```javascript
// Skills that can be used in burst
// Dash, teleport, etc.
```

✅ **Shared Cooldown**
```javascript
// Group of related skills
// Prevent infinite combo
```

✅ **Daily Limit**
```javascript
// Daily rewards
// Special events
// Prevent excessive farming
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Checking Before Using

```javascript
// ✗ PROBLEM:
// Apply effect without checking
#skill_cd = gettimetick(2) + 60;
// Player can spam!
```

```javascript
// ✓ CORRECT:
if (#skill_cd > gettimetick(2)) {
	mes "On cooldown!";
	close;
}
// Now apply
```

---

### Error 2: Charges Above Maximum

```javascript
// ✗ PROBLEM:
#charges += .@recovered;
// Can have 999 charges!
```

```javascript
// ✓ CORRECT:
#charges += .@recovered;
if (#charges > 3) {
	#charges = 3;  // Limit!
}
```

---

### Error 3: Wrong Timestamp

```javascript
// ✗ PROBLEM:
#cd = 60;  // Saves 60, not timestamp!
// Will always be < gettimetick(2)
```

```javascript
// ✓ CORRECT:
#cd = gettimetick(2) + 60;  // Future timestamp!
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Cooldown with Warnings

**Objective:** Cooldown that warns 10s before finishing

**Requirements:**
- 60s cooldown
- Warning at 10s remaining
- Notification when ready

---

### Challenge 2: Intermediate - Shared Cooldown

**Objective:** 3 skills that share CD

**Requirements:**
- Skill A, B and C
- Using any = all on CD
- 15 second CD
- Clear feedback

---

### Challenge 3: Advanced - Hybrid System

**Objective:** Combine charges + daily limit

**Requirements:**
- 3 charges that recover
- Maximum 10 uses per day
- Reset at midnight
- Complete status panel

---

## 📚 Lesson Summary

You learned:

✅ **Simple cooldown** with timestamp  
✅ **Charge system** with recovery  
✅ **Shared cooldown** between skills  
✅ **Daily limit** with automatic reset  
✅ Reusable helper functions  
✅ Readable time formatting  
✅ Cooldown reduction and reset  
✅ Visual feedback and notifications  

### Verification Checklist

- [ ] Can I implement simple cooldown?
- [ ] Do I understand charge system?
- [ ] Can I create shared cooldown?
- [ ] Can I implement daily limit?
- [ ] Do I understand when to use each type?
- [ ] Can I format readable time?

---

## 🔗 Next Steps

**Next Lesson:** [doevent and donpcevent - Communication Between NPCs](lesson-13-doevent.md)

In the next lesson you will learn:
- Difference between doevent and donpcevent
- Event broadcasting
- Sequential chain events
- Request-response pattern
- Event queue

**Get ready to:** Create interconnected systems!

---

**[→ Next Lesson: doevent and donpcevent](lesson-13-doevent.md)**

[← Previous Lesson: NPC Timer Management](lesson-11-npctimer-management.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
