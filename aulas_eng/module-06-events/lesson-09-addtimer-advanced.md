# Lesson 09: Advanced addtimer - Complex Techniques

## 🎯 Lesson Objective

Master advanced techniques with `addtimer`: complex recursive timers, coordinated systems, combos, chains, and pausable timers to create sophisticated mechanics.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lesson 08 (basic addtimer) complete

---

## 📖 Why Does This Matter?

Advanced timers allow creating **unique gameplay mechanics**:

**Simple timers:**
- ✓ Buff for X seconds
- ✓ Basic cooldown

**Advanced timers:**
- ✅ Combos with time windows
- ✅ Sequential chain events
- ✅ Timers that pause/resume
- ✅ Multiple coordinated timers
- ✅ Complex and dynamic systems!

### Real World Analogy

```
SIMPLE TIMER:               ADVANCED TIMER:
┌────────────────┐           ┌────────────────────────┐
│ Fixed alarm    │           │ Pomodoro Timer         │
│ Rings in 5min  │     VS    │ - 25min work           │
│ End            │           │ - 5min break           │
└────────────────┘           │ - Repeat 4x            │
                             │ - Long break           │
                             │ - Pausable/Resumable   │
                             └────────────────────────┘
```

**Advanced Timers** = Complex and interactive mechanics!

---

## 💡 Recursive Timer - Concept

Recursive timer is when a label **reschedules itself**, creating a loop:

```
RECURSIVE FLOW
===============

OnStart:
    @counter = 0;
    addtimer 1000, "NPC::OnRecursive";
    end;

OnRecursive:
    @counter++;
    announce "Iteration: " + @counter, bc_self;
    
    if (@counter < 10) {
        addtimer 1000, "NPC::OnRecursive";  ← RECURSION!
    } else {
        announce "Complete!", bc_self;
    }
    end;

RESULT:
• OnRecursive executes
• If @counter < 10, schedules itself again
• Loop continues until condition stops
```

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Combo System

**Objective:** Combo that increases with fast kills.

```javascript
//═══════════════════════════════════════════════════════════
// COMBO SYSTEM WITH TIMER
//═══════════════════════════════════════════════════════════

-	script	ComboSystem	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// START OR INCREMENT COMBO
	// ═══════════════════════════════════════
	
	if (!@combo_active) {
		// Start new combo
		@combo_active = 1;
		@combo_count = 1;
		@combo_window_end = gettimetick(2) + 5;  // 5 second window
		
		announce "━━ COMBO STARTED! ━━", bc_self | bc_yellow;
		
		// Timer to reset combo
		addtimer 5000, "ComboSystem::OnComboReset";
		
	} else {
		// Increment existing combo
		@combo_count++;
		@combo_window_end = gettimetick(2) + 5;  // Renew window
		
		// IMPORTANT: Cancel old timer and create new
		deltimer "ComboSystem::OnComboReset";
		addtimer 5000, "ComboSystem::OnComboReset";
		
		// Special announcement for high combos
		if (@combo_count % 5 == 0) {
			announce "★━━ COMBO: x" + @combo_count + "! ━━★", bc_self | bc_red;
			specialeffect2 EF_LORD;
			
			// Bonus for high combo
			.@bonus = @combo_count * 200;
			getexp .@bonus, .@bonus / 2;
			
		} else {
			announce "━━ COMBO: x" + @combo_count + " ━━", bc_self | bc_yellow;
		}
	}
	
	// ═══════════════════════════════════════
	// APPLY COMBO BONUS
	// ═══════════════════════════════════════
	
	// EXP multiplier based on combo
	.@multiplier = 100 + (@combo_count * 10);  // +10% per combo
	if (.@multiplier > 300) .@multiplier = 300;  // Max 300%
	
	dispbottom "Combo Multiplier: " + .@multiplier + "%";
	
	end;

OnComboReset:
	// Check if should really reset
	if (@combo_window_end <= gettimetick(2)) {
		// Time expired - reset combo
		
		if (@combo_count >= 10) {
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			announce "  COMBO FINISHED!", bc_self | bc_green;
			announce "  Total: x" + @combo_count, bc_self | bc_green;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			
			// Final reward
			.@reward = @combo_count * 500;
			getexp .@reward, .@reward / 2;
			
			announce "Final Bonus: " + .@reward + " EXP!", bc_self | bc_green;
		} else {
			announce "Combo lost: x" + @combo_count, bc_self | bc_red;
		}
		
		@combo_active = 0;
		@combo_count = 0;
	}
	
	end;
}

// NPC to test combo
prontera,150,150,4	script	Combo Tester	4_M_BARBER	{
	mes "[Combo Test]";
	mes " ";
	
	if (@combo_active) {
		.@remaining = @combo_window_end - gettimetick(2);
		
		mes "Active Combo: ^FF0000x" + @combo_count + "^000000";
		mes "Window: ^0000FF" + .@remaining + "s^000000";
	} else {
		mes "No active combo";
	}
	
	next;
	
	mes "Simulate a kill?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Kill!";
		close2;
		
		donpcevent "ComboSystem::OnNPCKillEvent";
		end;
	}
	
	close;
}
```

**Features:**
- Renewable time window
- Cancel and reschedule timer
- Growing multiplier
- Reward for high combo

---

### Example 2: Advanced - Chain Timer System

**Objective:** Chained events with timers.

```javascript
//═══════════════════════════════════════════════════════════
// CHAIN TIMER SYSTEM
//═══════════════════════════════════════════════════════════

-	script	ChainTimerSystem	-1,{
end;

OnStartChain:
	// Receives: @chain_type (1=buff, 2=heal, 3=mixed)
	
	@chain_active = 1;
	@chain_step = 0;
	@chain_type = (@chain_type > 0 ? @chain_type : 1);
	@chain_start_time = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  ⚡ CHAIN EVENT!", bc_self | bc_blue;
	announce "  Type: " + @chain_type, bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Start first stage
	addtimer 2000, "ChainTimerSystem::OnChainStep";
	
	end;

OnChainStep:
	if (!@chain_active) {
		end;
	}
	
	@chain_step++;
	
	announce "Stage: " + @chain_step + "/5", bc_self | bc_yellow;
	
	// ═══════════════════════════════════════
	// EXECUTE STAGE EFFECT
	// ═══════════════════════════════════════
	
	switch (@chain_type) {
	case 1:
		// Buff chain
		sc_start SC_BLESSING, 10000, @chain_step * 2;
		sc_start SC_INCREASEAGI, 10000, @chain_step * 2;
		dispbottom "Buff Level: " + (@chain_step * 2);
		break;
		
	case 2:
		// Heal chain
		percentheal 10 * @chain_step, 10 * @chain_step;
		dispbottom "Heal: +" + (10 * @chain_step) + "% HP/SP";
		break;
		
	case 3:
		// Mixed chain
		if (@chain_step % 2 == 1) {
			// Odd = buff
			sc_start SC_CONCENTRATION, 10000, @chain_step;
			dispbottom "Buff applied!";
		} else {
			// Even = heal
			percentheal 15, 15;
			dispbottom "Heal: +15% HP/SP";
		}
		break;
	}
	
	// Visual effect
	specialeffect2 EF_ENHANCE;
	
	// ═══════════════════════════════════════
	// CONTINUE OR FINISH
	// ═══════════════════════════════════════
	
	if (@chain_step < 5) {
		// Next stage
		.@delay = 2000 + (@chain_step * 500);  // Growing delay
		addtimer .@delay, "ChainTimerSystem::OnChainStep";
		
	} else {
		// Chain complete
		addtimer 2000, "ChainTimerSystem::OnChainComplete";
	}
	
	end;

OnChainComplete:
	.@duration = gettimetick(2) - @chain_start_time;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ✓ CHAIN COMPLETE!", bc_self | bc_green;
	announce "  Duration: " + .@duration + "s", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	// Final reward
	getexp 50000, 25000;
	getitem 512, 20;
	
	specialeffect2 EF_MAXPOWER;
	
	@chain_active = 0;
	@chain_step = 0;
	
	end;
}

prontera,155,150,4	script	Chain Starter	4_F_SISTER	{
	mes "[Chain Timer]";
	mes "Start timer sequence!";
	next;
	
	if (@chain_active) {
		mes "Chain already active!";
		mes "Stage: " + @chain_step + "/5";
		close;
	}
	
	mes "Choose chain type:";
	next;
	
	switch (select("Buff Chain:Heal Chain:Mixed Chain:Cancel")) {
	case 1: @chain_type = 1; break;
	case 2: @chain_type = 2; break;
	case 3: @chain_type = 3; break;
	case 4:
		mes "Cancelled!";
		close;
	}
	
	mes "Chain started!";
	close2;
	
	donpcevent "ChainTimerSystem::OnStartChain";
	
	end;
}
```

---

### Example 3: Expert - Pausable Timer

**Objective:** Timer that can pause and resume.

```javascript
//═══════════════════════════════════════════════════════════
// PAUSABLE TIMER SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Pausable Timer	4_M_SAGE_C	{
	mes "[Pausable Timer]";
	mes " ";
	
	// ═══════════════════════════════════════
	// CHECK STATUS
	// ═══════════════════════════════════════
	
	if (@ptimer_active) {
		.@now = gettimetick(2);
		
		if (@ptimer_paused) {
			// Paused
			mes "Status: ^FF0000PAUSED^000000";
			mes " ";
			mes "Remaining time: " + @ptimer_remaining + "s";
			
		} else {
			// Running
			.@elapsed = .@now - @ptimer_start;
			.@remaining = @ptimer_duration - .@elapsed;
			
			mes "Status: ^00FF00RUNNING^000000";
			mes " ";
			mes "Remaining time: " + .@remaining + "s";
		}
	} else {
		mes "No active timer";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// ACTION MENU
	// ═══════════════════════════════════════
	
	if (!@ptimer_active) {
		// Start new timer
		mes "Start timer for how many seconds?";
		next;
		
		input .@seconds;
		
		if (.@seconds <= 0 || .@seconds > 300) {
			mes "Invalid time! (1-300)";
			close;
		}
		
		mes "Timer started: " + .@seconds + "s";
		close2;
		
		// Start timer
		@ptimer_active = 1;
		@ptimer_paused = 0;
		@ptimer_start = gettimetick(2);
		@ptimer_duration = .@seconds;
		@ptimer_remaining = .@seconds;
		
		// Schedule end
		addtimer .@seconds * 1000, strnpcinfo(3) + "::OnTimerEnd";
		
		end;
		
	} else if (@ptimer_paused) {
		// Timer paused - can resume or cancel
		switch (select("Resume:Cancel")) {
		case 1:
			// Resume
			mes "Timer resumed!";
			close2;
			
			@ptimer_paused = 0;
			@ptimer_start = gettimetick(2);
			
			// Reschedule with remaining time
			addtimer @ptimer_remaining * 1000, strnpcinfo(3) + "::OnTimerEnd";
			
			end;
			
		case 2:
			// Cancel
			@ptimer_active = 0;
			@ptimer_paused = 0;
			
			mes "Timer cancelled!";
			close;
		}
		
	} else {
		// Timer running - can pause or cancel
		switch (select("Pause:Cancel")) {
		case 1:
			// Pause
			mes "Timer paused!";
			close2;
			
			// Cancel current timer
			deltimer strnpcinfo(3) + "::OnTimerEnd";
			
			// Calculate remaining time
			.@now = gettimetick(2);
			.@elapsed = .@now - @ptimer_start;
			@ptimer_remaining = @ptimer_duration - .@elapsed;
			
			@ptimer_paused = 1;
			
			dispbottom "Remaining time saved: " + @ptimer_remaining + "s";
			
			end;
			
		case 2:
			// Cancel
			deltimer strnpcinfo(3) + "::OnTimerEnd";
			
			@ptimer_active = 0;
			@ptimer_paused = 0;
			
			mes "Timer cancelled!";
			close;
		}
	}
	
	close;

OnTimerEnd:
	// Check if not paused
	if (!@ptimer_paused) {
		@ptimer_active = 0;
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  ⏰ TIMER COMPLETE!", bc_self | bc_green;
		announce "  Duration: " + @ptimer_duration + "s", bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Reward
		getexp 10000, 5000;
		specialeffect2 EF_ENHANCE;
	}
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis (Combo with Reset)

```javascript
deltimer "ComboSystem::OnComboReset";
```
**→** **CRITICAL:** Removes old timer before adding new  
**→** Prevents multiple simultaneous reset timers

```javascript
addtimer 5000, "ComboSystem::OnComboReset";
```
**→** Adds new 5 second timer  
**→** Effect: "renews" combo window

```javascript
@combo_window_end = gettimetick(2) + 5;
```
**→** Updates window end timestamp  
**→** Used for verification in OnComboReset

```javascript
if (@combo_window_end <= gettimetick(2)) {
```
**→** Checks if window really expired  
**→** Protection against race conditions

---

## 🎯 Real Use Cases

### When to Use Advanced Timers?

✅ **Action Combos**
```javascript
// Fast kills = bigger combo
```

✅ **Quick Time Events**
```javascript
// Player must act in time window
```

✅ **Phase Systems**
```javascript
// Chain timers for multi-phase events
```

✅ **Pausable Mechanics**
```javascript
// Minigames that pause
```

✅ **Coordinated Cooldowns**
```javascript
// Multiple synchronized skills
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Canceling Timer When Renewing

```javascript
// ✗ PROBLEM:
addtimer 5000, "NPC::OnReset";
// ... later ...
addtimer 5000, "NPC::OnReset";
// Now has 2 timers!
```

```javascript
// ✓ CORRECT:
deltimer "NPC::OnReset";  // Cancel old
addtimer 5000, "NPC::OnReset";  // New timer
```

---

### Error 2: Pausable Timer Without Saving Remaining Time

```javascript
// ✗ PROBLEM:
deltimer "NPC::OnEnd";
@paused = 1;
// Lost remaining time!
```

```javascript
// ✓ CORRECT:
.@elapsed = gettimetick(2) - @start_time;
@remaining = @duration - .@elapsed;

deltimer "NPC::OnEnd";
@paused = 1;

// On resume:
addtimer @remaining * 1000, "NPC::OnEnd";
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Recursive Countdown

**Objective:** Countdown from 10 to 0

**Requirements:**
- Announce each second
- Recursive timer
- Special effect when reaching 0

---

### Challenge 2: Intermediate - Phase System

**Objective:** Event with 3 temporal phases

**Requirements:**
- Phase 1 (30s): Spawn common mobs
- Phase 2 (30s): Spawn elite mobs
- Phase 3 (60s): Boss fight
- Chain timers between phases

---

### Challenge 3: Advanced - Quick Time Event System

**Objective:** QTE with multiple windows

**Requirements:**
- Player must press NPC in 2s window
- 5 QTEs in a row
- Fail = restart from beginning
- Success = big reward

---

## 📚 Lesson Summary

You learned:

✅ **Recursive timers** = reschedule itself  
✅ **Combo system** = renewable window  
✅ **deltimer + addtimer** = renew timer  
✅ **Chain timers** = sequential events  
✅ **Pausable timer** = save remaining time  
✅ **Multiple coordinated timers**  
✅ **Race condition checks**  

### Verification Checklist

- [ ] Can I create recursive timer?
- [ ] Do I understand combo with renewable window?
- [ ] Can I implement chain timers?
- [ ] Can I pause and resume timers?
- [ ] Do I understand when to cancel timers?

---

## 🔗 Next Steps

**Next Lesson:** [initnpctimer - NPC Timers](lesson-10-initnpctimer.md)

In the next lesson you will learn:
- `initnpctimer` for independent timers
- `OnTimer<time>` special labels
- NPC timers vs player timers
- Periodic auto-events
- Maintenance countdown

**Get ready to:** Create server-wide automations!

---

**[→ Next Lesson: initnpctimer](lesson-10-initnpctimer.md)**

[← Previous Lesson: Basic addtimer](lesson-08-addtimer.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
