# Lesson 06: OnNPCKillEvent - Monster Kill Events

## 🎯 Lesson Objective

Master the OnNPCKillEvent event to create rewarding hunting systems, kill tracking, bounty hunting, kill streaks, and integration with hunting quests.

**Estimated duration:** 2h  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-05 complete

---

## 📖 Why Does This Matter?

Killing monsters is the **main activity** in MMORPGs! OnNPCKillEvent allows you to make each kill meaningful:

**Server without kill tracking:**
- ❌ Kills are just EXP numbers
- ❌ No sense of progress
- ❌ Mechanical and boring grinding
- ❌ No special rewards

**Server with kill system:**
- ✅ Each kill counts for something
- ✅ Milestones and achievements
- ✅ Rewarding streaks and combos
- ✅ Bounties and dynamic quests
- ✅ Hunting becomes engaging!

### Real World Analogy

```
WORK WITHOUT FEEDBACK:      WORK WITH PROGRESS:
┌────────────────────┐      ┌──────────────────────────┐
│ Do tasks           │      │ ✓ Task 1 complete (+10%)│
│ No counting        │ VS   │ ✓ Task 2 complete (+20%)│
│ No goals           │      │ ⚡ 10 tasks = Bonus!    │
│ Demotivating       │      │ 🏆 50 tasks = Promotion!│
└────────────────────┘      │ Motivating and rewarding│
                            └──────────────────────────┘
```

**OnNPCKillEvent** = Progress system for monster hunting!

---

## 💡 What is OnNPCKillEvent?

OnNPCKillEvent is a **special label** executed automatically when a player **kills a monster (NPC)**.

### When is it Triggered?

```
MONSTER KILL FLOW
========================

┌────────────────────────────┐
│ Player in combat           │
│ Monster HP: 1,234 / 10,000 │
└──────────┬─────────────────┘
           ↓ (fatal attack)
┌────────────────────────────┐
│ Monster HP reaches 0       │
│ Monster dies               │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnNPCKillEvent FIRES!   │ ← Critical moment
│ Executes for the killer    │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Monster disappears from map│
│ Drops loot (if any)        │
│ Respawn timer starts       │
└────────────────────────────┘
```

**Important:** Triggers ONLY for who gave the killing blow (last hit)!

---

## 🔍 Special Variables Available

```javascript
OnNPCKillEvent:
    // ID of killed monster
    .@mob_id = killedrid;
    
    // Monster information
    .@name$ = getmonsterinfo(.@mob_id, MOB_NAME);
    .@level = getmonsterinfo(.@mob_id, MOB_LV);
    .@hp = getmonsterinfo(.@mob_id, MOB_MAXHP);
    .@race = getmonsterinfo(.@mob_id, MOB_RACE);
    .@element = getmonsterinfo(.@mob_id, MOB_ELEMENT);
    
    // Killer information (you)
    .@killer$ = strcharinfo(0);
    .@killer_level = BaseLevel;
    
    end;
```

### getmonsterinfo() Constants

```javascript
MOB_NAME      // Monster name
MOB_LV        // Level
MOB_MAXHP     // Maximum HP
MOB_BASEEXP   // Base EXP it gives
MOB_JOBEXP    // Job EXP it gives
MOB_ATK1      // Minimum attack
MOB_ATK2      // Maximum attack
MOB_DEF       // Defense
MOB_MDEF      // Magic defense
MOB_RACE      // Race (0=Formless,1=Undead,2=Beast...)
MOB_ELEMENT   // Element (0=Neutral,1=Water,2=Earth...)
MOB_MODE      // Mode (aggressive, etc)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Kill Counter

**Objective:** Count and inform player kills.

```javascript
-	script	KillCounter	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// COUNTERS
	// ═══════════════════════════════════════
	
	#total_mob_kills++;     // Permanent total
	@session_kills++;       // Current session
	
	// ═══════════════════════════════════════
	// MONSTER INFORMATION
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@mob_name$ = getmonsterinfo(.@mob_id, MOB_NAME);
	
	// ═══════════════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════════════
	
	// Every 10 kills, show progress
	if (#total_mob_kills % 10 == 0) {
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		dispbottom "Total Kills: ^00FF00" + #total_mob_kills + "^000000";
		dispbottom "This session: ^0000FF" + @session_kills + "^000000";
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	}
	
	// ═══════════════════════════════════════
	// MILESTONES
	// ═══════════════════════════════════════
	
	// Every 100 kills
	if (#total_mob_kills % 100 == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🎯 " + #total_mob_kills + " TOTAL KILLS!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		// Milestone bonus
		getexp 10000, 5000;
		specialeffect2 EF_ENHANCE;
	}
	
	// ═══════════════════════════════════════
	// LOG
	// ═══════════════════════════════════════
	
	debugmes "[KILL] " + strcharinfo(0) + " killed " + .@mob_name$ + " (Total: " + #total_mob_kills + ")";
	
	end;
}
```

---

### Example 2: Intermediate - Bounty System

**Objective:** Special rewards for killing specific monsters.

```javascript
-	script	BountySystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURE BOUNTIES
	// ═══════════════════════════════════════
	
	// Mob IDs with bounty
	setarray .bounty_mobs[0],
		1002,  // Poring
		1113,  // Drops
		1031,  // Poporing
		1096,  // Angeling
		1046;  // Doppelganger
	
	// Rewards (EXP)
	setarray .bounty_exp[0],
		1000,
		2000,
		5000,
		50000,
		100000;
	
	// Rewards (Zeny)
	setarray .bounty_zeny[0],
		500,
		1000,
		2500,
		25000,
		50000;
	
	// Names for display
	setarray .bounty_names$[0],
		"Poring",
		"Drops",
		"Poporing",
		"Angeling",
		"Doppelganger";
	
	debugmes "[BOUNTY] System configured with " + getarraysize(.bounty_mobs) + " bounties";
	
	end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// CHECK IF HAS BOUNTY
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@found = 0;
	.@index = -1;
	
	// Search in bounty list
	for (.@i = 0; .@i < getarraysize(.bounty_mobs); .@i++) {
		if (.bounty_mobs[.@i] == .@mob_id) {
			.@found = 1;
			.@index = .@i;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// PROCESS BOUNTY
	// ═══════════════════════════════════════
	
	if (.@found) {
		.@exp = .bounty_exp[.@index];
		.@zeny = .bounty_zeny[.@index];
		.@name$ = .bounty_names$[.@index];
		
		// Specific counter for this bounty
		.@bounty_key$ = "bounty_" + .@mob_id;
		setd "#" + .@bounty_key$, getd("#" + .@bounty_key$) + 1;
		.@count = getd("#" + .@bounty_key$);
		
		// Announcement
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  💰 BOUNTY COMPLETED!", bc_self | bc_yellow;
		announce "  " + .@name$, bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		sleep2 500;
		
		// Rewards
		getexp .@exp, .@exp / 2;
		Zeny += .@zeny;
		
		// Visual effect
		specialeffect2 EF_COIN;
		
		dispbottom "Bounty Reward:";
		dispbottom "• " + .@exp + " Base EXP";
		dispbottom "• " + .@zeny + " Zeny";
		dispbottom "• Total hunted: " + .@count + "x";
		
		// Log
		debugmes "[BOUNTY] " + strcharinfo(0) + " completed bounty: " + .@name$ + " (Total: " + .@count + ")";
	}
	
	end;
}
```

---

### Example 3: Advanced - Complete System with Streaks

**Objective:** Robust system with kill streaks, combos, and achievements.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED KILL TRACKING SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AdvancedKillSystem	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// KILL INFORMATION
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@mob_name$ = getmonsterinfo(.@mob_id, MOB_NAME);
	.@mob_level = getmonsterinfo(.@mob_id, MOB_LV);
	.@mob_hp = getmonsterinfo(.@mob_id, MOB_MAXHP);
	
	// ═══════════════════════════════════════
	// GENERAL COUNTERS
	// ═══════════════════════════════════════
	
	#total_mob_kills++;
	@session_kills++;
	
	// Specific counter per mob
	.@mob_key$ = "kills_" + .@mob_id;
	setd "#" + .@mob_key$, getd("#" + .@mob_key$) + 1;
	.@mob_count = getd("#" + .@mob_key$);
	
	// ═══════════════════════════════════════
	// KILL STREAK SYSTEM
	// ═══════════════════════════════════════
	
	@kill_streak++;
	.@now = gettimetick(2);
	
	// Check time since last kill
	if (@last_kill_time > 0) {
		.@time_diff = .@now - @last_kill_time;
		
		// If more than 30 seconds passed, reset streak
		if (.@time_diff > 30) {
			if (@kill_streak > 5) {
				announce "Kill streak lost: " + (@kill_streak - 1), bc_self | bc_yellow;
			}
			@kill_streak = 1;
		}
	}
	
	@last_kill_time = .@now;
	
	// Save best streak
	if (@kill_streak > #best_kill_streak) {
		#best_kill_streak = @kill_streak;
	}
	
	// ═══════════════════════════════════════
	// STREAK ANNOUNCEMENTS
	// ═══════════════════════════════════════
	
	if (@kill_streak == 5) {
		announce strcharinfo(0) + " is on ^00FF00Kill Streak^000000! (5 kills)", bc_map | bc_blue;
		getexp 5000, 2500;
		
	} else if (@kill_streak == 10) {
		announce strcharinfo(0) + " is ^FFD700UNSTOPPABLE^000000! (10 kills)", bc_map | bc_yellow;
		getexp 15000, 7500;
		specialeffect2 EF_TEIHIT3;
		
	} else if (@kill_streak == 20) {
		announce strcharinfo(0) + " is a ^FF0000KILLING MACHINE^000000! (20 kills)", bc_all | bc_red;
		getexp 50000, 25000;
		specialeffect2 EF_LORD;
		
	} else if (@kill_streak == 50) {
		announce "═══════════════════════════════", bc_all | bc_red;
		announce strcharinfo(0) + " reached ^FF0000GODLIKE^000000!", bc_all | bc_red;
		announce "50 KILLS IN A ROW!", bc_all | bc_red;
		announce "═══════════════════════════════", bc_all | bc_red;
		
		getexp 200000, 100000;
		getitem 674, 10;  // 10x Mithril Coin
		specialeffect2 EF_MAXPOWER;
	}
	
	// ═══════════════════════════════════════
	// PROGRESSIVE STREAK BONUS
	// ═══════════════════════════════════════
	
	if (@kill_streak >= 10 && @kill_streak % 5 == 0) {
		.@bonus_exp = 1000 * (@kill_streak / 5);
		getexp .@bonus_exp, .@bonus_exp / 2;
		
		dispbottom "Streak Bonus: +" + .@bonus_exp + " EXP";
	}
	
	// ═══════════════════════════════════════
	// BOSS DETECTION
	// ═══════════════════════════════════════
	
	if (.@mob_hp >= 100000) {
		// Boss detected!
		#boss_kills++;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
		announce strcharinfo(0) + " defeated " + .@mob_name$ + "!", bc_all | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
		
		// Special reward
		getexp 100000, 50000;
		getitem 512, 30;
		
		dispbottom "Boss Kill Bonus!";
		specialeffect2 EF_ANGEL;
	}
	
	// ═══════════════════════════════════════
	// GENERAL MILESTONES
	// ═══════════════════════════════════════
	
	if (#total_mob_kills % 100 == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🎯 MILESTONE: " + #total_mob_kills + " KILLS!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		getexp 20000, 10000;
		specialeffect2 EF_ENHANCE;
	}
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS
	// ═══════════════════════════════════════
	
	// 1000 total kills
	if (#total_mob_kills == 1000 && !#achievement_hunter_1k) {
		#achievement_hunter_1k = 1;
		
		announce "★ ACHIEVEMENT: Novice Hunter!", bc_self | bc_green;
		announce "1,000 monsters eliminated!", bc_self | bc_green;
		
		getexp 100000, 50000;
		getitem 674, 5;
	}
	
	// 10000 total kills
	if (#total_mob_kills == 10000 && !#achievement_hunter_10k) {
		#achievement_hunter_10k = 1;
		
		announce "★★ ACHIEVEMENT: Veteran Hunter!", bc_self | bc_green;
		announce "10,000 monsters eliminated!", bc_self | bc_green;
		
		getexp 500000, 250000;
		getitem 674, 20;
	}
	
	// 100 kills of same mob
	if (.@mob_count == 100) {
		announce "★ SPECIALIST IN " + .@mob_name$ + "!", bc_self | bc_blue;
		announce "100 kills of this monster!", bc_self | bc_blue;
		
		getexp 50000, 25000;
	}
	
	// ═══════════════════════════════════════
	// QUEST INTEGRATION
	// ═══════════════════════════════════════
	
	// Check if has active hunting quest
	if (@quest_hunting_active && @quest_hunting_mob == .@mob_id) {
		@quest_hunting_count++;
		
		dispbottom "Quest: ^00FF00" + @quest_hunting_count + "/" + @quest_hunting_target + "^000000 " + .@mob_name$;
		
		// Check if completed
		if (@quest_hunting_count >= @quest_hunting_target) {
			announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			announce "  🎉 QUEST COMPLETE!", bc_self | bc_green;
			announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			
			// Call quest completion
			donpcevent "@quest_hunting::OnComplete";
			
			// Reset
			@quest_hunting_active = 0;
			@quest_hunting_mob = 0;
			@quest_hunting_count = 0;
		}
	}
	
	// ═══════════════════════════════════════
	// POINTS SYSTEM
	// ═══════════════════════════════════════
	
	// Earn points based on mob level
	.@points = (.@mob_level / 10) + 1;
	
	if (.@mob_hp >= 100000) {
		.@points *= 10;  // Boss worth 10x more
	}
	
	#hunting_points += .@points;
	
	// ═══════════════════════════════════════
	// VISUAL FEEDBACK
	// ═══════════════════════════════════════
	
	// Show current streak if >= 3
	if (@kill_streak >= 3) {
		dispbottom "Kill Streak: ^FF0000" + @kill_streak + "^000000 (+" + (@kill_streak * 100) + "% bonus)";
	}
	
	// ═══════════════════════════════════════
	// DETAILED LOG
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[KILL] Player: " + strcharinfo(0);
	debugmes "[KILL] Mob: " + .@mob_name$ + " (ID: " + .@mob_id + ", Lv " + .@mob_level + ")";
	debugmes "[KILL] Total Kills: " + #total_mob_kills;
	debugmes "[KILL] This Mob: " + .@mob_count + "x";
	debugmes "[KILL] Streak: " + @kill_streak;
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// STATISTICS NPC
// ═══════════════════════════════════════

prontera,170,150,4	script	Hunter Stats	4_M_ROGUE	{
	mes "[Hunting Statistics]";
	mes "View your progress?";
	next;
	
	mes "[Your Statistics]";
	mes " ";
	mes "^FFD700General Kills:^000000";
	mes "• Total Kills: ^00FF00" + #total_mob_kills + "^000000";
	mes "• Boss Kills: ^FFD700" + #boss_kills + "^000000";
	mes "• Hunting Points: ^0000FF" + #hunting_points + "^000000";
	mes " ";
	mes "^FFD700Streaks:^000000";
	mes "• Best Streak: ^FF0000" + #best_kill_streak + "^000000";
	mes "• Current Streak: " + (@kill_streak > 0 ? "^00FF00" + @kill_streak + "^000000" : "0");
	next;
	
	mes "[Top 5 Hunted Mobs]";
	mes " ";
	
	// List of common mobs to check
	setarray .@mobs[0], 1002, 1113, 1031, 1096, 1046;
	setarray .@names$[0], "Poring", "Drops", "Poporing", "Angeling", "Doppelganger";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@count = getd("#kills_" + .@mobs[.@i]);
		if (.@count > 0) {
			mes "• " + .@names$[.@i] + ": ^0000FF" + .@count + "x^000000";
		}
	}
	
	next;
	
	mes "[Achievements]";
	mes " ";
	
	if (#achievement_hunter_1k) {
		mes "^00FF00✓^000000 Novice Hunter (1K)";
	} else {
		mes "^999999✗ Novice Hunter (1K)^000000";
	}
	
	if (#achievement_hunter_10k) {
		mes "^00FF00✓^000000 Veteran Hunter (10K)";
	} else {
		mes "^999999✗ Veteran Hunter (10K)^000000";
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Kill Streak)

```javascript
@kill_streak++;
```
**→** Increments streak each kill  
**→** Temporary variable (session) - resets on logout

```javascript
.@time_diff = .@now - @last_kill_time;
```
**→** Calculates seconds since last kill  
**→** Used to detect if streak continues active

```javascript
if (.@time_diff > 30) {
	@kill_streak = 1;
}
```
**→** If more than 30 seconds passed without kill  
**→** Streak is broken, restarts at 1

```javascript
@last_kill_time = .@now;
```
**→** **CRITICAL:** Updates last kill timestamp  
**→** Necessary to calculate next interval

---

## 🎯 Real Use Cases

### When to Use OnNPCKillEvent?

✅ **Kill Tracking**
```javascript
// Count kills by type
```

✅ **Bounty Systems**
```javascript
// Rewards for specific mobs
```

✅ **Kill Streaks**
```javascript
// Bonus for consecutive kills
```

✅ **Hunting Quests**
```javascript
// Integration with quest system
```

✅ **Achievements**
```javascript
// Milestones and conquests
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Checking killedrid

```javascript
// ✗ PROBLEM:
OnNPCKillEvent:
	.@name$ = getmonsterinfo(1002, MOB_NAME);
	// Always Poring!
```

```javascript
// ✓ CORRECT:
OnNPCKillEvent:
	.@mob_id = killedrid;  // ID of killed mob
	.@name$ = getmonsterinfo(.@mob_id, MOB_NAME);
```

---

### Error 2: Infinite Streak

```javascript
// ✗ PROBLEM:
OnNPCKillEvent:
	@kill_streak++;
	// Never resets!
```

```javascript
// ✓ CORRECT:
OnNPCKillEvent:
	.@time_diff = gettimetick(2) - @last_kill_time;
	
	if (.@time_diff > 30) {
		@kill_streak = 1;
	} else {
		@kill_streak++;
	}
	
	@last_kill_time = gettimetick(2);
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Top 10 Mobs

**Objective:** System that shows top 10 most hunted mobs

**Requirements:**
- Array with 10 slots
- Sort by kill quantity
- NPC that shows ranking
- Update each kill

---

### Challenge 2: Intermediate - Daily Hunting Quest

**Objective:** Automatic daily hunting quest

**Requirements:**
- Random mob per day
- Quantity: 50-100
- Reward on completion
- Reset at midnight

---

### Challenge 3: Advanced - Kill Combo System

**Objective:** Special combos when killing sequence

**Requirements:**
- Detect 3+ kills of same mob in a row
- Growing bonus: 3=+10%, 5=+25%, 10=+50%
- Visual effect per combo
- Special sound
- Map announcement

---

## 📚 Lesson Summary

You learned:

✅ **OnNPCKillEvent** = triggers when killing monster  
✅ `killedrid` = ID of killed mob  
✅ `getmonsterinfo()` = mob information  
✅ Kill tracking by mob type  
✅ Bounty/reward system  
✅ Kill streaks with timeout  
✅ Milestones and achievements  
✅ Integration with hunting quests  
✅ Boss detection  
✅ Points system  

### Verification Checklist

- [ ] Can I create basic OnNPCKillEvent?
- [ ] Do I understand how to use killedrid?
- [ ] Can I use getmonsterinfo()?
- [ ] Can I create bounty system?
- [ ] Can I implement kill streaks?
- [ ] Do I understand streak timeout?
- [ ] Can I detect bosses by HP?

---

## 🔗 Next Steps

**Next Lesson:** [Custom Labels and doevent](lesson-07-labels-custom.md)

In the next lesson you will learn:
- Create custom labels
- doevent and donpcevent
- Communication between NPCs
- Event chains
- Modular systems

**Get ready to:** Create complex and modular architectures!

---

**[→ Next Lesson: Custom Labels](lesson-07-labels-custom.md)**

[← Previous Lesson: OnPCLoadMapEvent](lesson-05-onpcloadmap.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
