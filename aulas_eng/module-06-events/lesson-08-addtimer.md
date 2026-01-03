# Lesson 08: addtimer - Individual Timers

## 🎯 Lesson Objective

Master the use of `addtimer` and `deltimer` to create individual timers per player, enabling temporary buffs, personalized cooldowns, and precise time systems.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-07 complete

---

## 📖 Why Does This Matter?

Individual timers are **essential** for dynamic gameplay! They allow creating personalized experiences per player:

**Server without individual timers:**
- ❌ Buffs without duration control
- ❌ Global cooldowns (everyone affected)
- ❌ No warnings before expiring
- ❌ Generic experience

**Server with addtimer:**
- ✅ Temporary buffs with warnings
- ✅ Individual cooldowns
- ✅ Temporary login protection
- ✅ Auto-systems per player
- ✅ Personalized experience!

### Real World Analogy

```
GLOBAL TIMER (OnClock):      INDIVIDUAL TIMER (addtimer):
┌───────────────────┐        ┌──────────────────────────┐
│ Everyone's alarm  │        │ Your phone timer         │
│ 18:00 = Happy Hour│   VS   │ Personalized reminder    │
│ Everyone affected │        │ Only you receive         │
│ Same time         │        │ When you need it         │
└───────────────────┘        └──────────────────────────┘
```

**addtimer** = Personal timer for each player!

---

## 💡 What is addtimer?

`addtimer` creates an **individual timer for the current player**, which executes a label after X milliseconds.

### Operation Flow

```
addtimer FLOW
=================

┌────────────────────────────┐
│ Player activates buff      │
│ addtimer 5000, "NPC::OnEnd"│
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Timer is "attached"        │
│ to player                  │
│ Countdown: 5000ms          │
└──────────┬─────────────────┘
           ↓ (after 5 seconds)
┌────────────────────────────┐
│ Label "NPC::OnEnd" executes│
│ IN CONTEXT of this player  │
│ (has player RID)           │
└────────────────────────────┘
```

**Important:** The timer is **bound to player**, even if they logout it is cancelled!

---

## 📝 Syntax

```javascript
// Add timer
addtimer time_ms, "NPCName::Label";

// Remove specific timer
deltimer "NPCName::Label";

// Example:
addtimer 5000, "BuffSystem::OnBuffEnd";     // 5 seconds
addtimer 60000, "CooldownSystem::OnReady";  // 1 minute

// Cancel before finishing:
deltimer "BuffSystem::OnBuffEnd";
```

### Important Differences

```
addtimer vs sleep:
══════════════════
addtimer 5000, "NPC::OnEnd";
  → DOES NOT block script
  → Player can continue playing
  → Label executes LATER

sleep 5000;
  → BLOCKS script
  → Player gets stuck
  → Continues in same script
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Temporary Buff with Warning

**Objective:** Apply buff and warn before expiring.

```javascript
prontera,150,150,4	script	Simple Buff	4_M_SAGE_C	{
	mes "[Temporary Buff]";
	mes "Receive 30 second buff?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Buff applied for 30 seconds!";
		mes " ";
		mes "^00FF00+10 AGI^000000";
		mes "^00FF00+10 Blessing^000000";
		close2;
		
		// ═══════════════════════════════════════
		// APPLY BUFFS
		// ═══════════════════════════════════════
		
		sc_start SC_INCREASEAGI, 30000, 10;
		sc_start SC_BLESSING, 30000, 10;
		
		announce "Buff activated!", bc_self | bc_blue;
		
		// ═══════════════════════════════════════
		// SCHEDULE WARNINGS
		// ═══════════════════════════════════════
		
		// Warning 10 seconds before
		addtimer 20000, strnpcinfo(3) + "::OnBuff10Sec";
		
		// Warning on expiration
		addtimer 30000, strnpcinfo(3) + "::OnBuffEnd";
		
		end;
	}
	
	close;

OnBuff10Sec:
	announce "⏰ Buff expires in 10 seconds!", bc_self | bc_yellow;
	end;

OnBuffEnd:
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ⏰ BUFF EXPIRED!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	end;
}
```

**Features:**
- 30 second timer
- Warning 10 seconds before
- Warning on expiration
- Visual buffs

---

### Example 2: Intermediate - Cooldown System

**Objective:** Skill with individual cooldown.

```javascript
prontera,155,150,4	script	Skill System	4_M_BARBER	{
	mes "[Skill System]";
	
	// ═══════════════════════════════════════
	// CHECK COOLDOWN
	// ═══════════════════════════════════════
	
	if (@skill_cooldown > gettimetick(2)) {
		.@remaining = @skill_cooldown - gettimetick(2);
		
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
	mes "Cooldown: 30 seconds";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Skill used!";
		close2;
		
		// ─────────────────────────────────
		// SKILL EFFECT
		// ─────────────────────────────────
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  ⚡ POWER STRIKE!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		// Temporary buff
		sc_start SC_CONCENTRATION, 10000, 5;
		
		// Visual effect
		specialeffect2 EF_TEIHIT3;
		
		// ─────────────────────────────────
		// APPLY COOLDOWN
		// ─────────────────────────────────
		
		@skill_cooldown = gettimetick(2) + 30;
		
		dispbottom "Cooldown: 30 seconds";
		
		// ─────────────────────────────────
		// COOLDOWN WARNINGS
		// ─────────────────────────────────
		
		// Warning when 10 seconds remain
		addtimer 20000, strnpcinfo(3) + "::OnCooldown10Sec";
		
		// Warning when ready
		addtimer 30000, strnpcinfo(3) + "::OnCooldownReady";
		
		end;
	}
	
	close;

OnCooldown10Sec:
	// Check if cooldown still active
	if (@skill_cooldown > gettimetick(2)) {
		dispbottom "Skill ready in 10 seconds!";
	}
	end;

OnCooldownReady:
	// Check if cooldown expired
	if (@skill_cooldown <= gettimetick(2)) {
		announce "⚡ Power Strike ready!", bc_self | bc_green;
		specialeffect2 EF_ENHANCE;
	}
	end;
}
```

**Features:**
- Individual cooldown per player
- Progressive warnings
- Timestamp verification
- Visual feedback

---

### Example 3: Advanced - Complete Multi-Timer System

**Objective:** Manage multiple simultaneous timers.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED MULTIPLE TIMER SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Multi Timer System	4_F_SISTER	{
	mes "[Timer System]";
	mes "Manage multiple timers!";
	next;
	
	// ═══════════════════════════════════════
	// MAIN MENU
	// ═══════════════════════════════════════
	
	mes "[Menu]";
	next;
	
	switch (select("Buff Timer:Protection Timer:Auto-Heal Timer:View Status:Cancel All:Exit")) {
	case 1:
		// ─────────────────────────────────
		// BUFF TIMER
		// ─────────────────────────────────
		
		if (@buff_active) {
			mes "You already have active buff!";
			mes " ";
			
			.@remaining = @buff_end_time - gettimetick(2);
			mes "Remaining time: " + .@remaining + "s";
			close;
		}
		
		mes "Activate buff for how long?";
		next;
		
		switch (select("30 seconds:1 minute:2 minutes:5 minutes")) {
		case 1: .@duration = 30; break;
		case 2: .@duration = 60; break;
		case 3: .@duration = 120; break;
		case 4: .@duration = 300; break;
		}
		
		mes "Buff activated for " + .@duration + " seconds!";
		close2;
		
		// Mark buff active
		@buff_active = 1;
		@buff_end_time = gettimetick(2) + .@duration;
		
		// Apply buffs
		sc_start SC_BLESSING, .@duration * 1000, 10;
		sc_start SC_INCREASEAGI, .@duration * 1000, 10;
		
		// Warnings
		.@warning_time = .@duration - 10;
		if (.@warning_time > 0) {
			addtimer .@warning_time * 1000, strnpcinfo(3) + "::OnBuffWarning";
		}
		
		// End timer
		addtimer .@duration * 1000, strnpcinfo(3) + "::OnBuffEnd";
		
		end;
		
	case 2:
		// ─────────────────────────────────
		// PROTECTION TIMER
		// ─────────────────────────────────
		
		if (@protection_active) {
			mes "Protection already active!";
			mes " ";
			
			.@remaining = @protection_end_time - gettimetick(2);
			mes "Remaining time: " + .@remaining + "s";
			close;
		}
		
		mes "Activate protection?";
		mes " ";
		mes "Duration: 60 seconds";
		mes "Effect: Immunity to damage";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Protection activated!";
			close2;
			
			@protection_active = 1;
			@protection_end_time = gettimetick(2) + 60;
			
			// Apply effect
			sc_start SC_KYRIE, 60000, 10;
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			announce "  🛡️ PROTECTION ACTIVE!", bc_self | bc_blue;
			announce "  Duration: 60 seconds", bc_self | bc_blue;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			
			// Warnings
			addtimer 50000, strnpcinfo(3) + "::OnProtectionWarning";
			addtimer 60000, strnpcinfo(3) + "::OnProtectionEnd";
			
			end;
		}
		break;
		
	case 3:
		// ─────────────────────────────────
		// AUTO-HEAL TIMER
		// ─────────────────────────────────
		
		if (@autoheal_active) {
			mes "Auto-Heal already active!";
			mes " ";
			mes "Do you want to deactivate?";
			next;
			
			if (select("Yes:No") == 1) {
				// Cancel timer
				deltimer strnpcinfo(3) + "::OnAutoHeal";
				
				@autoheal_active = 0;
				
				mes "Auto-Heal deactivated!";
			}
			close;
		}
		
		mes "Activate Auto-Heal?";
		mes " ";
		mes "Effect: Heal every 30 seconds";
		mes "HP/SP below 50% = +30% HP/SP";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Auto-Heal activated!";
			close2;
			
			@autoheal_active = 1;
			
			announce "Auto-Heal activated!", bc_self | bc_green;
			dispbottom "Heal every 30 seconds when HP/SP < 50%";
			
			// First immediate heal
			donpcevent strnpcinfo(3) + "::OnAutoHeal";
			
			end;
		}
		break;
		
	case 4:
		// ─────────────────────────────────
		// VIEW STATUS
		// ─────────────────────────────────
		
		mes "[Timer Status]";
		mes " ";
		
		.@now = gettimetick(2);
		
		// Buff
		if (@buff_active && @buff_end_time > .@now) {
			.@t = @buff_end_time - .@now;
			mes "Buff: ^00FF00Active^000000 (" + .@t + "s)";
		} else {
			mes "Buff: ^808080Inactive^000000";
		}
		
		// Protection
		if (@protection_active && @protection_end_time > .@now) {
			.@t = @protection_end_time - .@now;
			mes "Protection: ^0000FFActive^000000 (" + .@t + "s)";
		} else {
			mes "Protection: ^808080Inactive^000000";
		}
		
		// Auto-Heal
		if (@autoheal_active) {
			mes "Auto-Heal: ^00FF00Active^000000";
		} else {
			mes "Auto-Heal: ^808080Inactive^000000";
		}
		
		close;
		
	case 5:
		// ─────────────────────────────────
		// CANCEL ALL
		// ─────────────────────────────────
		
		mes "Cancel ALL timers?";
		next;
		
		if (select("Yes:No") == 1) {
			// Remove all timers
			deltimer strnpcinfo(3) + "::OnBuffWarning";
			deltimer strnpcinfo(3) + "::OnBuffEnd";
			deltimer strnpcinfo(3) + "::OnProtectionWarning";
			deltimer strnpcinfo(3) + "::OnProtectionEnd";
			deltimer strnpcinfo(3) + "::OnAutoHeal";
			
			// Reset flags
			@buff_active = 0;
			@protection_active = 0;
			@autoheal_active = 0;
			
			mes "All timers cancelled!";
		}
		close;
		
	case 6:
		mes "See you!";
		close;
	}
	
	close;

// ═══════════════════════════════════════
// TIMER LABELS
// ═══════════════════════════════════════

OnBuffWarning:
	if (@buff_active) {
		announce "⏰ Buff expires in 10 seconds!", bc_self | bc_yellow;
	}
	end;

OnBuffEnd:
	@buff_active = 0;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ⏰ BUFF EXPIRED!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	end;

OnProtectionWarning:
	if (@protection_active) {
		announce "⏰ Protection expires in 10 seconds!", bc_self | bc_yellow;
	}
	end;

OnProtectionEnd:
	@protection_active = 0;
	
	announce "⏰ Protection expired!", bc_self | bc_red;
	end;

OnAutoHeal:
	if (!@autoheal_active) {
		end;
	}
	
	// Check HP/SP
	.@hp_percent = Hp * 100 / MaxHp;
	.@sp_percent = Sp * 100 / MaxSp;
	
	if (.@hp_percent < 50 || .@sp_percent < 50) {
		percentheal 30, 30;
		
		announce "Auto-Heal executed! (+30% HP/SP)", bc_self | bc_blue;
		specialeffect2 EF_HEAL;
	}
	
	// Reschedule next heal
	addtimer 30000, strnpcinfo(3) + "::OnAutoHeal";
	end;
}

// ═══════════════════════════════════════
// LOGIN PROTECTION SYSTEM
// ═══════════════════════════════════════

-	script	LoginProtection	-1,{
end;

OnPCLoginEvent:
	sleep2 1000;
	
	// ═══════════════════════════════════════
	// APPLY PROTECTION
	// ═══════════════════════════════════════
	
	@login_protection = 1;
	@login_protection_end = gettimetick(2) + 30;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  🛡️ LOGIN PROTECTION!", bc_self | bc_blue;
	announce "  Duration: 30 seconds", bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Apply visual buff
	sc_start SC_KYRIE, 30000, 10;
	
	// ═══════════════════════════════════════
	// WARNING TIMERS
	// ═══════════════════════════════════════
	
	addtimer 20000, "LoginProtection::OnProtection10Sec";
	addtimer 30000, "LoginProtection::OnProtectionEnd";
	
	end;

OnProtection10Sec:
	if (@login_protection) {
		announce "⏰ Protection expires in 10 seconds!", bc_self | bc_yellow;
	}
	end;

OnProtectionEnd:
	@login_protection = 0;
	
	announce "⏰ Login protection expired!", bc_self | bc_red;
	dispbottom "You can now be attacked normally!";
	end;
}
```

---

## 🔍 Line-by-Line Analysis (Recursive Timer)

```javascript
@autoheal_active = 1;
```
**→** Marks auto-heal as active

```javascript
donpcevent strnpcinfo(3) + "::OnAutoHeal";
```
**→** Executes first heal immediately  
**→** `strnpcinfo(3)` = current NPC name

```javascript
OnAutoHeal:
	if (!@autoheal_active) {
		end;  // Stops if deactivated
	}
```
**→** Safety check  
**→** If player deactivated, doesn't continue

```javascript
	percentheal 30, 30;
```
**→** Executes the heal

```javascript
	addtimer 30000, strnpcinfo(3) + "::OnAutoHeal";
```
**→** **CRITICAL:** Reschedules the SAME label  
**→** Creates recursion = executes every 30 seconds  
**→** Infinite loop until `@autoheal_active = 0`

---

## 🎯 Real Use Cases

### When to Use addtimer?

✅ **Temporary Buffs**
```javascript
// With warnings before expiring
```

✅ **Individual Cooldowns**
```javascript
// Each player has their cooldown
```

✅ **Auto-Systems**
```javascript
// Auto-heal, recursive auto-buff
```

✅ **Temporary Protections**
```javascript
// Login protection, respawn protection
```

✅ **Temporary Penalties**
```javascript
// Death debuff, temporary silence
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting to Cancel Timers

```javascript
// ✗ PROBLEM:
addtimer 60000, "NPC::OnTimer";
// If player uses again, will have 2 timers!
```

```javascript
// ✓ CORRECT:
// Cancel previous timer
deltimer "NPC::OnTimer";

// Add new timer
addtimer 60000, "NPC::OnTimer";
```

---

### Error 2: Timer Too Short

```javascript
// ✗ PROBLEM:
addtimer 100, "NPC::OnTimer";  // 100ms
// Too fast, can overload
```

```javascript
// ✓ BETTER:
addtimer 1000, "NPC::OnTimer";  // 1 second minimum
```

---

### Error 3: Not Checking Control Variables

```javascript
// ✗ PROBLEM:
OnAutoHeal:
	percentheal 30, 30;
	addtimer 30000, "NPC::OnAutoHeal";
	// Will execute ALWAYS!
```

```javascript
// ✓ CORRECT:
OnAutoHeal:
	if (!@autoheal_active) {
		end;  // Stops if deactivated
	}
	
	percentheal 30, 30;
	addtimer 30000, "NPC::OnAutoHeal";
	end;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Temporary Bonus System

**Objective:** Temporary EXP bonus

**Requirements:**
- +50% EXP bonus for 10 minutes
- Warnings at 5 minutes, 1 minute and on expiration
- Cannot activate if already has bonus

---

### Challenge 2: Intermediate - Combo Timer System

**Objective:** Combo that resets if stop attacking

**Requirements:**
- Each kill increments combo
- If 5 seconds pass without kill, resets
- Use `deltimer` + `addtimer` to reset timer
- EXP bonus for high combo

---

### Challenge 3: Advanced - Scheduled Notification System

**Objective:** Schedule future notifications

**Requirements:**
- Player schedules notification with message and time
- Array of pending notifications
- Cancel specific notifications
- View list of scheduled notifications

---

## 📚 Lesson Summary

You learned:

✅ **addtimer** = individual player timer  
✅ `addtimer time_ms, "NPC::Label"`  
✅ `deltimer "NPC::Label"` = cancel timer  
✅ Recursive timer = reschedule same label  
✅ Progressive warnings before expiring  
✅ Individual cooldowns per player  
✅ Auto-systems (auto-heal, auto-buff)  
✅ Temporary protections  
✅ Manage multiple simultaneous timers  

### Verification Checklist

- [ ] Can I use basic addtimer?
- [ ] Do I understand how to cancel with deltimer?
- [ ] Can I create recursive timer?
- [ ] Can I implement cooldown?
- [ ] Can I create progressive warnings?
- [ ] Do I understand when to cancel old timers?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced addtimer - Complex Techniques](lesson-09-addtimer-advanced.md)

In the next lesson you will learn:
- Complex recursive timers
- Multiple coordinated timer system
- Combo systems
- Chain timers
- Pausable timers

**Get ready to:** Master advanced timing techniques!

---

**[→ Next Lesson: Advanced addtimer](lesson-09-addtimer-advanced.md)**

[← Previous Lesson: Custom Labels](lesson-07-labels-custom.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
