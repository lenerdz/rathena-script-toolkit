# Lesson 08: Cooldowns and Timers - Precise Time Control

## 🎯 Lesson Objective

Implement robust cooldown systems, create precise timers, manage multiple simultaneous cooldowns, build timeout systems, and develop time-based mechanics that prevent exploits.

**Estimated duration:** 2h  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-07

---

## 📖 What Is Cooldown?

**Cooldown** = Mandatory waiting time between uses of an ability/action!

### Real World Analogy

```
MEDICATION:

Without Cooldown:          With Cooldown:
══════════════            ══════════════

Take medicine             Take medicine
├─ Take again              ├─ WAIT 8 HOURS
│  └─ Take again           │  └─ Try before: BLOCKED!
│     └─ Overdose!         └─ After 8h: Can take again

COOLDOWN = Protection against abuse!
```

---

## 💡 Cooldown Types

### 1. Simple Cooldown (Fixed Time)

```javascript
prontera,150,150,4	script	Skill Cooldown	4_M_SAGE_C	{
	
	mes "[Skill Cooldown]";
	mes "Use powerful skill?";
	next;
	
	// ══════════════════════════════════════════════════════
	// CHECK COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@cooldown_duration = 300;  // 5 minutes
	
	if (#skill_last_use > 0) {
		.@time_passed = .@now - #skill_last_use;
		.@time_remaining = .@cooldown_duration - .@time_passed;
		
		if (.@time_remaining > 0) {
			// ON COOLDOWN
			.@minutes = .@time_remaining / 60;
			.@seconds = .@time_remaining % 60;
			
			mes "[Skill Cooldown]";
			mes "^FF0000Skill on cooldown!^000000";
			mes " ";
			mes "Time remaining:";
			mes "^FFD700" + .@minutes + "m " + .@seconds + "s^000000";
			
			// Progress bar
			.@progress = callfunc("Percentage", .@time_passed, .@cooldown_duration);
			mes " ";
			mes callfunc("ProgressBar", .@progress, 100, 20);
			
			close;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// USE SKILL
	// ══════════════════════════════════════════════════════
	
	#skill_last_use = .@now;
	
	// Skill effect
	sc_start SC_INCREASEAGI, 60000, 10;
	sc_start SC_BLESSING, 60000, 10;
	heal 5000, 2000;
	
	specialeffect2 EF_MAGICALATTHIT;
	
	mes "[Skill Cooldown]";
	mes "^00FF00Skill used successfully!^000000";
	mes " ";
	mes "Cooldown: 5 minutes";
	
	close;
}
```

**Flow:**

```
FIRST TIME:
#skill_last_use = 0
└─ No cooldown → USE
   └─ #skill_last_use = 1735315800

SECOND TIME (2 min later):
.@now = 1735315920 (120s later)
.@time_passed = 120s
.@time_remaining = 300 - 120 = 180s
└─ ON COOLDOWN! (3 minutes remaining)

THIRD TIME (6 min later):
.@now = 1735316160 (360s later)
.@time_passed = 360s
.@time_remaining = 300 - 360 = -60s (negative)
└─ COOLDOWN ENDED! → USE
```

---

## 📊 Example 1: Multiple Cooldowns

```javascript
//═══════════════════════════════════════════════════════════
// MULTIPLE COOLDOWN SYSTEM
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Multi Cooldown	4_M_SAGE_A	{
	
L_Menu:
	mes "[Multi Cooldown]";
	mes "Choose an action:";
	next;
	
	switch(select("Buff (CD: 10min):Heal (CD: 5min):Teleport (CD: 1min):View Cooldowns:Exit")) {
		case 1: callsub(L_Buff); break;
		case 2: callsub(L_Heal); break;
		case 3: callsub(L_Teleport); break;
		case 4: callsub(L_ViewCooldowns); break;
		case 5: close;
	}
	
	goto L_Menu;

L_Buff:
	// ══════════════════════════════════════════════════════
	// BUFF (10 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@cd = 600;  // 10 minutes
	
	if (callsub(L_CheckCooldown, #cd_buff, .@cd)) {
		// On cooldown
		return;
	}
	
	// Use buff
	#cd_buff = .@now;
	
	sc_start SC_INCREASEAGI, 600000, 10;
	sc_start SC_BLESSING, 600000, 10;
	
	mes "[Multi Cooldown]";
	mes "^00FF00Buff applied!^000000";
	next;
	
	return;

L_Heal:
	// ══════════════════════════════════════════════════════
	// HEAL (5 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@cd = 300;  // 5 minutes
	
	if (callsub(L_CheckCooldown, #cd_heal, .@cd)) {
		return;
	}
	
	// Use heal
	#cd_heal = .@now;
	
	heal MaxHp, MaxSp;
	
	mes "[Multi Cooldown]";
	mes "^00FF00Fully healed!^000000";
	next;
	
	return;

L_Teleport:
	// ══════════════════════════════════════════════════════
	// TELEPORT (1 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@cd = 60;  // 1 minute
	
	if (callsub(L_CheckCooldown, #cd_teleport, .@cd)) {
		return;
	}
	
	// Use teleport
	#cd_teleport = .@now;
	
	mes "[Multi Cooldown]";
	mes "Choose destination:";
	next;
	
	switch(select("Prontera:Payon:Geffen:Cancel")) {
		case 1: warp "prontera", 155, 185; break;
		case 2: warp "payon", 152, 75; break;
		case 3: warp "geffen", 119, 59; break;
		case 4: break;
	}
	
	return;

L_ViewCooldowns:
	// ══════════════════════════════════════════════════════
	// SHOW ALL COOLDOWNS
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	
	mes "[Multi Cooldown]";
	mes "^FFD700═══ COOLDOWNS ═══^000000";
	mes " ";
	
	// Buff
	callsub(L_ShowCD, "Buff", #cd_buff, 600);
	
	// Heal
	callsub(L_ShowCD, "Heal", #cd_heal, 300);
	
	// Teleport
	callsub(L_ShowCD, "Teleport", #cd_teleport, 60);
	
	next;
	return;

L_CheckCooldown:
	// ══════════════════════════════════════════════════════
	// FUNCTION: CHECK COOLDOWN
	// Returns: 1 (on CD), 0 (available)
	// ══════════════════════════════════════════════════════
	
	.@last_use = getarg(0);
	.@duration = getarg(1);
	
	if (.@last_use == 0) return 0;  // Never used
	
	.@now = gettimetick(2);
	.@time_passed = .@now - .@last_use;
	.@time_remaining = .@duration - .@time_passed;
	
	if (.@time_remaining > 0) {
		// ON COOLDOWN
		.@min = .@time_remaining / 60;
		.@sec = .@time_remaining % 60;
		
		mes "[Multi Cooldown]";
		mes "^FF0000On cooldown!^000000";
		mes " ";
		mes "Time remaining: ^FFD700" + .@min + "m " + .@sec + "s^000000";
		next;
		
		return 1;
	}
	
	return 0;

L_ShowCD:
	// ══════════════════════════════════════════════════════
	// FUNCTION: SHOW COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@name$ = getarg(0);
	.@last_use = getarg(1);
	.@duration = getarg(2);
	
	if (.@last_use == 0) {
		mes "^00FF00" + .@name$ + ": Available^000000";
		return;
	}
	
	.@now = gettimetick(2);
	.@time_passed = .@now - .@last_use;
	.@time_remaining = .@duration - .@time_passed;
	
	if (.@time_remaining > 0) {
		// On cooldown
		.@min = .@time_remaining / 60;
		.@sec = .@time_remaining % 60;
		
		mes "^FF0000" + .@name$ + ": " + .@min + "m " + .@sec + "s^000000";
		
		// Bar
		.@prog = callfunc("Percentage", .@time_passed, .@duration);
		mes callfunc("ProgressBar", .@prog, 100, 15);
	}
	else {
		// Available
		mes "^00FF00" + .@name$ + ": Available^000000";
		mes callfunc("ProgressBar", 100, 100, 15);
	}
	
	mes " ";
	return;
}
```

---

## 🎮 Example 2: Global Cooldown (Shared)

```javascript
//═══════════════════════════════════════════════════════════
// GLOBAL COOLDOWN (GCD - Global Cooldown)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	GCD Demo	4_M_SAGE_B	{
	
	mes "[GCD Demo]";
	mes "Global Cooldown system!";
	mes " ";
	mes "All skills share";
	mes "a 3 second cooldown.";
	next;
	
L_Menu:
	mes "[GCD Demo]";
	mes "Choose a skill:";
	next;
	
	switch(select("Fireball:Ice Bolt:Lightning:Heal:Exit")) {
		case 1: callsub(L_UseSkill, "Fireball", EF_FIREBALL); break;
		case 2: callsub(L_UseSkill, "Ice Bolt", EF_COLDBOLT); break;
		case 3: callsub(L_UseSkill, "Lightning", EF_LIGHTBOLT); break;
		case 4: callsub(L_UseSkill, "Heal", EF_HEAL); break;
		case 5: close;
	}
	
	goto L_Menu;

L_UseSkill:
	.@name$ = getarg(0);
	.@effect = getarg(1);
	
	// ══════════════════════════════════════════════════════
	// CHECK GCD
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@gcd = 3;  // 3 seconds
	
	if (@gcd_last > 0) {
		.@time_passed = .@now - @gcd_last;
		
		if (.@time_passed < .@gcd) {
			.@time_remaining = .@gcd - .@time_passed;
			
			mes "[GCD Demo]";
			mes "^FF0000Global Cooldown active!^000000";
			mes " ";
			mes "Wait ^FFD700" + .@time_remaining + "s^000000";
			next;
			
			return;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// USE SKILL
	// ══════════════════════════════════════════════════════
	
	@gcd_last = .@now;
	
	specialeffect2 .@effect;
	
	mes "[GCD Demo]";
	mes "^00FF00" + .@name$ + " used!^000000";
	mes " ";
	mes "GCD active for 3 seconds.";
	next;
	
	return;
}
```

**GCD Explained:**

```
INDEPENDENT SKILLS:        SKILLS WITH GCD:
════════════════════       ═══════════════

Fireball (CD: 5s)          Any skill used
Ice Bolt (CD: 5s)          └─ GCD 3s for ALL
Lightning (CD: 5s)

Can use one of             Fireball → GCD 3s
each at same time          ├─ Fireball on CD (5s)
                           ├─ Ice Bolt blocked (GCD)
                           ├─ Lightning blocked (GCD)
                           └─ Heal blocked (GCD)

                           After 3s: other skills
                           available again
```

---

## 🔢 Example 3: Charges System (Multiple Use)

```javascript
//═══════════════════════════════════════════════════════════
// CHARGES SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Charges System	4_M_SAGE_C	{
	
	mes "[Charges System]";
	mes "Charges system!";
	mes " ";
	mes "You have 3 charges.";
	mes "Each charge regenerates in 2 minutes.";
	next;
	
L_Menu:
	// ══════════════════════════════════════════════════════
	// REGENERATE CHARGES
	// ══════════════════════════════════════════════════════
	
	callsub(L_RegenerateCharges);
	
	// ══════════════════════════════════════════════════════
	// SHOW STATUS
	// ══════════════════════════════════════════════════════
	
	mes "[Charges System]";
	mes "^FFD700Available charges: " + #charges + "/3^000000";
	
	// Show time for next charge
	if (#charges < 3) {
		.@now = gettimetick(2);
		.@time_passed = .@now - #charges_last_use;
		.@charge_time = 120;  // 2 minutes
		.@time_remaining = .@charge_time - .@time_passed;
		
		if (.@time_remaining > 0) {
			.@min = .@time_remaining / 60;
			.@sec = .@time_remaining % 60;
			
			mes " ";
			mes "Next charge in: ^00FF00" + .@min + "m " + .@sec + "s^000000";
		}
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// USE CHARGE
	// ══════════════════════════════════════════════════════
	
	switch(select("Use charge:Exit")) {
		case 1:
			if (#charges <= 0) {
				mes "[Charges System]";
				mes "^FF0000No charges available!^000000";
				mes " ";
				mes "Wait for regeneration.";
				next;
				goto L_Menu;
			}
			
			// Use charge
			#charges--;
			#charges_last_use = gettimetick(2);
			
			// Effect
			heal 3000, 1000;
			specialeffect2 EF_HEAL;
			
			mes "[Charges System]";
			mes "^00FF00Charge used!^000000";
			mes " ";
			mes "Remaining charges: ^FFD700" + #charges + "/3^000000";
			next;
			
			goto L_Menu;
		
		case 2:
			close;
	}

L_RegenerateCharges:
	// ══════════════════════════════════════════════════════
	// REGENERATE CHARGES AUTOMATICALLY
	// ══════════════════════════════════════════════════════
	
	// Initialize if never used
	if (#charges == 0 && #charges_last_use == 0) {
		#charges = 3;  // Start with full charges
		return;
	}
	
	// If already full, do nothing
	if (#charges >= 3) {
		return;
	}
	
	// Calculate how many charges regenerated
	.@now = gettimetick(2);
	.@time_passed = .@now - #charges_last_use;
	.@time_per_charge = 120;  // 2 minutes
	
	.@charges_regenerated = .@time_passed / .@time_per_charge;
	
	if (.@charges_regenerated > 0) {
		#charges += .@charges_regenerated;
		
		// Limit to 3
		if (#charges > 3) {
			#charges = 3;
		}
		
		// Update timestamp
		.@remainder = .@time_passed % .@time_per_charge;
		#charges_last_use = .@now - .@remainder;
	}
	
	return;
}
```

**Charge Regeneration:**

```
TIMELINE:

00:00 - Use charge (3 → 2)
        #charges_last_use = timestamp_00:00

02:00 - +2 minutes
        └─ Regenerate 1 charge (2 → 3)
           #charges_last_use = timestamp_02:00

02:30 - Use charge (3 → 2)
        #charges_last_use = timestamp_02:30

04:30 - +2 minutes since 02:30
        └─ Regenerate 1 charge (2 → 3)

06:00 - Use 3 charges (3 → 0)
        #charges_last_use = timestamp_06:00

08:00 - +2 minutes (1 charge: 0 → 1)
10:00 - +4 minutes (2 charges: 1 → 2)
12:00 - +6 minutes (3 charges: 2 → 3) [FULL]
```

---

## 📚 Cooldown Library

```javascript
//═══════════════════════════════════════════════════════════
// REUSABLE COOLDOWN LIBRARY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: CHECK COOLDOWN
// Returns remaining seconds, 0 if available
// ═══════════════════════════════════════════════════════════
function	script	CheckCooldown	{
	.@last_use = getarg(0);
	.@duration = getarg(1);
	
	if (.@last_use == 0) return 0;
	
	.@now = gettimetick(2);
	.@time_passed = .@now - .@last_use;
	.@time_remaining = .@duration - .@time_passed;
	
	return ((.@time_remaining > 0) ? .@time_remaining : 0);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: START COOLDOWN
// Returns new timestamp
// ═══════════════════════════════════════════════════════════
function	script	StartCooldown	{
	return gettimetick(2);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT COOLDOWN
// Returns formatted string: "Xm Ys" or "Available"
// ═══════════════════════════════════════════════════════════
function	script	FormatCooldown	{
	.@seconds = getarg(0);
	
	if (.@seconds <= 0) {
		return "Available";
	}
	
	.@min = .@seconds / 60;
	.@sec = .@seconds % 60;
	
	if (.@min > 0) {
		return .@min + "m " + .@sec + "s";
	}
	
	return .@sec + "s";
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: RESET COOLDOWN
// Forces cooldown to 0
// ═══════════════════════════════════════════════════════════
function	script	ResetCooldown	{
	return 0;
}

// ═══════════════════════════════════════════════════════════
// LIBRARY USAGE
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Cooldown Lib Demo	4_M_SAGE_A	{
	
	mes "[Cooldown Lib]";
	mes "Use ability? (CD: 30s)";
	next;
	
	// Check cooldown
	.@cd_remaining = callfunc("CheckCooldown", #ability_cd, 30);
	
	if (.@cd_remaining > 0) {
		// On cooldown
		.@cd_formatted$ = callfunc("FormatCooldown", .@cd_remaining);
		
		mes "[Cooldown Lib]";
		mes "^FF0000On cooldown!^000000";
		mes " ";
		mes "Time remaining: ^FFD700" + .@cd_formatted$ + "^000000";
		close;
	}
	
	// Use ability
	#ability_cd = callfunc("StartCooldown");
	
	// Effect
	heal 1000, 500;
	
	mes "[Cooldown Lib]";
	mes "^00FF00Ability used!^000000";
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Simple cooldown** - Fixed time between uses  
✅ **Multiple cooldowns** - Manage several simultaneous  
✅ **GCD** - Global Cooldown (shared)  
✅ **Charges system** - Multiple use with regeneration  
✅ **Cooldown library** - Reusable functions  
✅ **Formatting** - Display remaining time  
✅ **Exploit prevention** - Abuse control  
✅ **Progress bar** - Visual feedback  

### Mastery Checklist

- [ ] Implement cooldowns correctly?
- [ ] Check remaining time before allowing action?
- [ ] Format time in readable way?
- [ ] Use reusable library?
- [ ] Charges system regenerates correctly?
- [ ] GCD works for all skills?
- [ ] Cooldowns persist after relog?

### Common Patterns

```javascript
// PATTERN 1: Simple Cooldown
.@cd_remaining = callfunc("CheckCooldown", #last_use, DURATION);
if (.@cd_remaining > 0) {
	// On cooldown
	return;
}
#last_use = callfunc("StartCooldown");

// PATTERN 2: GCD
if (@gcd_timestamp + GCD_DURATION > gettimetick(2)) {
	// GCD active
	return;
}
@gcd_timestamp = gettimetick(2);

// PATTERN 3: Charges
if (#charges <= 0) return;
#charges--;
#charges_last_use = gettimetick(2);
```

### Anti-Exploits

```
✅ Always use #permanent for important cooldowns
✅ Check cooldown BEFORE executing action
✅ Don't trust client-side only
✅ Log suspicious uses (many in short time)
✅ Minimum cooldown between ANY critical action
✅ GCD to prevent skill spam
```

---

**[→ Next Lesson: Calendar System](lesson-09-calendar.md)**

[← Previous Lesson](lesson-07-temporal-events.md) | [Back to Module](README.md)
