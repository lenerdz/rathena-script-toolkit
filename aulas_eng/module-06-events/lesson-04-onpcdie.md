# Lesson 04: OnPCDieEvent - Death Events

## 🎯 Lesson Objective

Master the OnPCDieEvent event to create custom death systems, balanced penalties, death tracking, and mechanics that make death meaningful in gameplay.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-03 complete

---

## 📖 Why Does This Matter?

Death is a **critical moment** in any MMORPG gameplay. How you handle player death defines much about the experience:

**Server without death system:**
- ❌ Death without consequences = no tension
- ❌ Players rush without strategy
- ❌ No sense of danger
- ❌ Empty gameplay without depth

**Server with well-made death system:**
- ✅ Balanced penalties create tension
- ✅ Players think before risking
- ✅ Victories are more rewarding
- ✅ Death has narrative meaning

### Real World Analogy

```
GAME WITHOUT CONSEQUENCES:   GAME WITH CONSEQUENCES:
┌─────────────────────┐     ┌──────────────────────────┐
│ Game Over           │     │ -10% EXP                 │
│ Instant respawn     │     │ -5,000 Zeny              │
│ No penalty          │ VS  │ Revive cooldown          │
│ = No tension        │     │ Break streak             │
│ = Boring            │     │ = Real consequences      │
└─────────────────────┘     │ = Deep gameplay          │
                            └──────────────────────────┘
```

**OnPCDieEvent** = Chance to create meaningful and balanced death!

---

## 💡 What is OnPCDieEvent?

OnPCDieEvent is a **special label** executed automatically when a player **dies** (HP reaches 0).

### When is it Triggered?

```
DEATH FLOW
==============

┌────────────────────────────┐
│ Player in combat           │
│ HP: 5,432 / 10,000         │
└──────────┬─────────────────┘
           ↓ (receives fatal damage)
┌────────────────────────────┐
│ HP reaches 0               │
│ Status: DEAD               │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCDieEvent FIRES!     │ ← Critical moment
│ Executes ALL scripts       │
│ that have this label       │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Death screen appears       │
│ (message "You have died")  │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Player respawns            │
│ (save point or choice)     │
└────────────────────────────┘
```

**Important:** OnPCDieEvent executes **BEFORE** respawn, allowing you to process the death!

---

## 🔍 Special Variables Available

Inside OnPCDieEvent, you have access to:

```javascript
OnPCDieEvent:
    // Information about the dead
    .@dead_name$ = strcharinfo(0);     // Name of dead char
    .@dead_level = BaseLevel;          // Char level
    
    // Death location
    .@map$ = strcharinfo(3);           // Map where died
    getmapxy(.@map$, .@x, .@y, 0);    // Exact coordinates
    
    // Who killed (if PvP)
    .@killer_aid = killerrid;          // Killer's Account ID (0 if mob)
    .@killer_name$ = rid2name(killerrid);  // Killer's name
    
    // Type of death
    if (killerrid) {
        // Was killed by player (PvP)
    } else {
        // Was killed by mob (PvM)
    }
    
    end;
```

---

## 📝 Difference: OnPCDieEvent vs OnPCKillEvent

It's crucial to understand the difference:

```
OnPCDieEvent:
• Triggers for who DIED
• Context: victim
• Used for: penalties, death tracking

OnPCKillEvent:
• Triggers for who KILLED another player
• Context: killer (PvP only)
• Used for: rewards, kill tracking

EXAMPLE:
Player A kills Player B in PvP

Player B executes: OnPCDieEvent (died)
Player A executes: OnPCKillEvent (killed)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Death Counter

**Objective:** Register and inform player deaths.

```javascript
-	script	DeathCounter	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// COUNTERS
	// ═══════════════════════════════════════
	
	#total_deaths++;        // Total deaths (permanent)
	@session_deaths++;      // Deaths this session (temporary)
	
	// ═══════════════════════════════════════
	// NOTIFICATION
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ YOU DIED!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1000;
	
	// Information
	dispbottom "Deaths this session: " + @session_deaths;
	dispbottom "Total deaths: " + #total_deaths;
	
	// Death location
	.@map$ = strcharinfo(3);
	dispbottom "Location: " + .@map$;
	
	// Log in console
	debugmes "[DEATH] " + strcharinfo(0) + " died";
	debugmes "[DEATH] Location: " + .@map$;
	debugmes "[DEATH] Total: " + #total_deaths;
	
	end;
}
```

**Test:** Die intentionally and see the messages!

---

### Example 2: Intermediate - Penalty System

**Objective:** Different penalties based on death type.

```javascript
-	script	DeathPenaltySystem	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// WAIT FOR PROCESSING
	// ═══════════════════════════════════════
	
	sleep2 500;
	
	// ═══════════════════════════════════════
	// DEATH INFORMATION
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	.@killer_rid = killerrid;  // 0 if mob, >0 if player
	
	// Counter
	#total_deaths++;
	
	// ═══════════════════════════════════════
	// DETERMINE DEATH TYPE
	// ═══════════════════════════════════════
	
	.@death_type = 0;  // 0=PvM, 1=PvP, 2=GvG
	
	if (.@killer_rid > 0) {
		// Died to player
		if (getmapflag(.@map$, mf_gvg)) {
			.@death_type = 2;  // GvG
		} else {
			.@death_type = 1;  // PvP
		}
	} else {
		// Died to mob
		.@death_type = 0;  // PvM
	}
	
	// ═══════════════════════════════════════
	// APPLY PENALTIES
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ YOU DIED!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1000;
	
	if (.@death_type == 0) {
		// ─────────────────────────────────
		// PvM (Monster)
		// ─────────────────────────────────
		
		dispbottom "Death in PvM";
		
		// Light penalty: lose consumable items
		.@potion_count = countitem(512);  // Red Potion
		if (.@potion_count > 0) {
			.@lost = (.@potion_count * 10) / 100;  // 10% of potions
			if (.@lost > 0) {
				delitem 512, .@lost;
				dispbottom "Lost: " + .@lost + " Red Potions";
			}
		}
		
		// No EXP loss in PvM (friendly server)
		dispbottom "No EXP loss";
		
	} else if (.@death_type == 1) {
		// ─────────────────────────────────
		// PvP (Player)
		// ─────────────────────────────────
		
		.@killer_name$ = rid2name(.@killer_rid);
		
		dispbottom "Death in PvP";
		dispbottom "Killer: " + .@killer_name$;
		
		// Moderate penalty: lose EXP
		.@current_exp = readparam(bBaseExp);
		.@lost_exp = (.@current_exp * 5) / 100;  // 5% of current EXP
		
		set BaseExp, BaseExp - .@lost_exp;
		
		dispbottom "Lost: 5% EXP (" + .@lost_exp + ")";
		
		// Lose Zeny
		.@lost_zeny = (Zeny * 3) / 100;  // 3% of Zeny
		if (.@lost_zeny > 50000) .@lost_zeny = 50000;  // Max 50k
		
		Zeny -= .@lost_zeny;
		dispbottom "Lost: " + .@lost_zeny + " Zeny";
		
	} else if (.@death_type == 2) {
		// ─────────────────────────────────
		// GvG (War)
		// ─────────────────────────────────
		
		dispbottom "Death in GvG";
		
		// Minimal penalty in GvG (to not discourage participation)
		dispbottom "No penalties in GvG";
		
		// Only counters
		#gvg_deaths++;
	}
	
	// ═══════════════════════════════════════
	// BREAK STREAKS
	// ═══════════════════════════════════════
	
	// No-death streak
	if (#no_death_streak > 0) {
		announce "No-death streak broken!", bc_self | bc_yellow;
		dispbottom "Your streak was: " + #no_death_streak + " days";
		
		#no_death_streak = 0;
	}
	
	// Kill streak (PvP)
	if (@kill_streak > 0) {
		announce "Kill streak lost: " + @kill_streak, bc_self | bc_yellow;
		@kill_streak = 0;
	}
	
	// ═══════════════════════════════════════
	// SAVE DEATH LOCATION
	// ═══════════════════════════════════════
	
	getmapxy(.@map$, .@x, .@y, 0);
	
	#last_death_map$ = .@map$;
	#last_death_x = .@x;
	#last_death_y = .@y;
	#last_death_time = gettimetick(2);
	
	// ═══════════════════════════════════════
	// DETAILED LOG
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[DEATH] Player: " + strcharinfo(0);
	debugmes "[DEATH] Type: " + (.@death_type == 0 ? "PvM" : (.@death_type == 1 ? "PvP" : "GvG"));
	debugmes "[DEATH] Location: " + .@map$ + " (" + .@x + "," + .@y + ")";
	if (.@killer_rid > 0) {
		debugmes "[DEATH] Killer: " + rid2name(.@killer_rid);
	}
	debugmes "[DEATH] Total Deaths: " + #total_deaths;
	debugmes "═══════════════════════════════════";
	
	end;
}
```

**Features:**
- Different penalties by death type
- PvM: loses consumable items
- PvP: loses EXP and Zeny
- GvG: no penalties
- Automatic streak breaking
- Location tracking

---

### Example 3: Advanced - Complete System with Protections

**Objective:** Robust system with protections, cooldowns, and achievements.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED DEATH SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AdvancedDeathSystem	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// PROCESSING DELAY
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// COLLECT INFORMATION
	// ═══════════════════════════════════════
	
	.@name$ = strcharinfo(0);
	.@level = BaseLevel;
	.@map$ = strcharinfo(3);
	getmapxy(.@map$, .@x, .@y, 0);
	
	.@killer_rid = killerrid;
	.@now = gettimetick(2);
	
	// ═══════════════════════════════════════
	// COUNTERS
	// ═══════════════════════════════════════
	
	#total_deaths++;
	@session_deaths++;
	
	// Counter per map
	#deaths_per_map$[.@map$]++;
	
	// ═══════════════════════════════════════
	// PROTECTION: RECENT DEATH
	// ═══════════════════════════════════════
	
	// Check if died recently (anti-grief protection)
	.@time_since_death = .@now - #last_death_time;
	
	if (.@time_since_death < 30) {  // Less than 30 seconds
		// Recent death - protection active
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🛡️ PROTECTION ACTIVE!", bc_self | bc_blue;
		announce "  No penalties", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		dispbottom "You died again too quickly.";
		dispbottom "Anti-grief protection activated!";
		
		#protected_deaths++;
		
		debugmes "[DEATH] Protection activated for " + .@name$;
		
		end;  // Don't apply penalties
	}
	
	// ═══════════════════════════════════════
	// DETERMINE DEATH CONTEXT
	// ═══════════════════════════════════════
	
	.@is_pvp = 0;
	.@is_gvg = 0;
	.@is_safe_zone = 0;
	
	// Check map flags
	if (getmapflag(.@map$, mf_gvg)) {
		.@is_gvg = 1;
	} else if (getmapflag(.@map$, mf_pvp)) {
		.@is_pvp = 1;
	}
	
	// Check if it's city (safe zone)
	if (.@map$ == "prontera" || .@map$ == "geffen" || 
	    .@map$ == "payon" || .@map$ == "alberta" ||
	    .@map$ == "izlude" || .@map$ == "morocc") {
		.@is_safe_zone = 1;
	}
	
	// ═══════════════════════════════════════
	// PERSONALIZED ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ YOU DIED!", bc_self | bc_red;
	
	if (.@killer_rid > 0) {
		.@killer_name$ = rid2name(.@killer_rid);
		announce "  Killer: " + .@killer_name$, bc_self | bc_red;
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1200;
	
	// ═══════════════════════════════════════
	// APPLY GRADUAL PENALTIES
	// ═══════════════════════════════════════
	
	.@penalty_multiplier = 100;  // 100% = full penalty
	
	// Reduce penalty for low levels
	if (.@level < 20) {
		.@penalty_multiplier = 20;  // 20% of penalty
		dispbottom "Newbie protection: Reduced penalty";
	} else if (.@level < 40) {
		.@penalty_multiplier = 50;  // 50% of penalty
	} else if (.@level < 60) {
		.@penalty_multiplier = 75;  // 75% of penalty
	}
	
	// ═══════════════════════════════════════
	// PENALTY: EXPERIENCE
	// ═══════════════════════════════════════
	
	if (!.@is_safe_zone && !.@is_gvg) {
		.@current_exp = readparam(bBaseExp);
		.@exp_to_next = readparam(bNextBaseExp);
		
		// Calculate loss (2-5% depending on context)
		.@base_penalty = .@is_pvp ? 5 : 2;  // 5% PvP, 2% PvM
		
		.@lost_percent = (.@base_penalty * .@penalty_multiplier) / 100;
		.@lost_exp = (.@current_exp * .@lost_percent) / 100;
		
		// Apply loss
		if (.@lost_exp > 0) {
			set BaseExp, BaseExp - .@lost_exp;
			
			dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
			dispbottom "EXP Penalty: " + .@lost_percent + "%";
			dispbottom "Lost: " + .@lost_exp + " EXP";
			dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		}
	}
	
	// ═══════════════════════════════════════
	// PENALTY: ZENY
	// ═══════════════════════════════════════
	
	if (.@is_pvp && !.@is_safe_zone) {
		.@lost_zeny = (Zeny * 2) / 100;  // 2% of Zeny
		
		// Limits
		if (.@lost_zeny > 100000) .@lost_zeny = 100000;  // Max 100k
		if (.@lost_zeny < 1000) .@lost_zeny = 1000;      // Min 1k
		
		// Apply multiplier
		.@lost_zeny = (.@lost_zeny * .@penalty_multiplier) / 100;
		
		Zeny -= .@lost_zeny;
		
		dispbottom "Zeny Penalty: " + .@lost_zeny;
	}
	
	// ═══════════════════════════════════════
	// BREAK STREAKS AND BONUSES
	// ═══════════════════════════════════════
	
	if (#no_death_streak > 0) {
		.@lost_streak = #no_death_streak;
		#no_death_streak = 0;
		
		announce "No-death streak lost: " + .@lost_streak + " days", bc_self | bc_yellow;
		
		// Save best streak
		if (.@lost_streak > #best_no_death_streak) {
			#best_no_death_streak = .@lost_streak;
		}
	}
	
	// Kill streak (session)
	if (@kill_streak > 0) {
		announce "Kill streak lost: " + @kill_streak, bc_self | bc_yellow;
		@kill_streak = 0;
	}
	
	// ═══════════════════════════════════════
	// DEATH-RELATED ACHIEVEMENTS
	// ═══════════════════════════════════════
	
	// Achievement: First death
	if (#total_deaths == 1 && !#achievement_first_death) {
		#achievement_first_death = 1;
		announce "Achievement: First Death", bc_self | bc_blue;
	}
	
	// Achievement: 100 deaths
	if (#total_deaths == 100 && !#achievement_die_hard) {
		#achievement_die_hard = 1;
		announce "★ Achievement: Die Hard (100 deaths)", bc_self | bc_blue;
		getexp 50000, 25000;
	}
	
	// Achievement: Died 10x on same map
	if (#deaths_per_map$[.@map$] == 10) {
		announce "Achievement: Haunted (" + .@map$ + ")", bc_self | bc_blue;
	}
	
	// ═══════════════════════════════════════
	// OFFER PREMIUM RESURRECTION
	// ═══════════════════════════════════════
	
	if (#premium_revives > 0) {
		sleep2 2000;
		
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		dispbottom "You have " + #premium_revives + " premium resurrections!";
		dispbottom "Use @revive to revive at location!";
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	}
	
	// ═══════════════════════════════════════
	// SAVE DEATH DATA
	// ═══════════════════════════════════════
	
	#last_death_map$ = .@map$;
	#last_death_x = .@x;
	#last_death_y = .@y;
	#last_death_time = .@now;
	
	if (.@killer_rid > 0) {
		#last_killer_rid = .@killer_rid;
		#last_killer_name$ = rid2name(.@killer_rid);
	} else {
		#last_killer_rid = 0;
		#last_killer_name$ = "Monster";
	}
	
	// ═══════════════════════════════════════
	// COMPLETE LOG
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[DEATH SYSTEM] Advanced Death Processed";
	debugmes "[DEATH] Player: " + .@name$ + " (Lv " + .@level + ")";
	debugmes "[DEATH] Location: " + .@map$ + " (" + .@x + "," + .@y + ")";
	debugmes "[DEATH] Context: " + (.@is_gvg ? "GvG" : (.@is_pvp ? "PvP" : "PvM"));
	
	if (.@killer_rid > 0) {
		debugmes "[DEATH] Killer: " + rid2name(.@killer_rid) + " (RID: " + .@killer_rid + ")";
	}
	
	debugmes "[DEATH] Total Deaths: " + #total_deaths;
	debugmes "[DEATH] Session Deaths: " + @session_deaths;
	debugmes "[DEATH] Penalty Multiplier: " + .@penalty_multiplier + "%";
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// DEATH STATISTICS NPC
// ═══════════════════════════════════════

prontera,160,150,4	script	Death Statistics	4_M_SAGE_C	{
	mes "[Death Statistics]";
	mes "View your statistics?";
	next;
	
	mes "[Your Deaths]";
	mes " ";
	mes "^FFD700General:^000000";
	mes "• Total Deaths: ^FF0000" + #total_deaths + "^000000";
	mes "• Protected Deaths: ^0000FF" + #protected_deaths + "^000000";
	mes "• Deaths in GvG: " + #gvg_deaths;
	mes " ";
	
	mes "^FFD700Last Death:^000000";
	mes "• Location: " + #last_death_map$;
	
	if (#last_death_time > 0) {
		.@time_ago = gettimetick(2) - #last_death_time;
		.@hours = .@time_ago / 3600;
		.@mins = (.@time_ago % 3600) / 60;
		
		mes "• Ago: " + .@hours + "h " + .@mins + "min";
	}
	
	if (#last_killer_name$ != "") {
		mes "• Killer: " + #last_killer_name$;
	}
	
	next;
	
	mes "[Streaks]";
	mes " ";
	mes "• Best No-Death Streak:";
	mes "  ^00FF00" + #best_no_death_streak + " days^000000";
	mes " ";
	mes "• Current Streak:";
	
	if (#no_death_streak > 0) {
		mes "  ^00FF00" + #no_death_streak + " days (active!)^000000";
	} else {
		mes "  ^FF0000Broken^000000";
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Anti-Grief Protection)

```javascript
.@time_since_death = .@now - #last_death_time;
```
**→** Calculates how many seconds since last death  
**→** Current timestamp minus previous death timestamp

```javascript
if (.@time_since_death < 30) {
```
**→** If died less than 30 seconds ago  
**→** Indicates possible grief/spawn kill

```javascript
	#protected_deaths++;
	end;
```
**→** Increments protected deaths counter  
**→** `end;` = exits WITHOUT applying penalties  
**→** Protection active!

```javascript
.@penalty_multiplier = 100;
```
**→** Base 100% = full penalty

```javascript
if (.@level < 20) {
	.@penalty_multiplier = 20;
}
```
**→** Newbies (level <20) have only 20% of penalty  
**→** Protection for beginner players

```javascript
.@lost_percent = (.@base_penalty * .@penalty_multiplier) / 100;
```
**→** Math: base (2-5%) × multiplier ÷ 100  
**→** Ex: 5% × 50% = 2.5% final penalty

---

## 🎯 Real Use Cases

### When to Use OnPCDieEvent?

✅ **Death Penalties**
```javascript
// Lose EXP, Zeny, items
```

✅ **Death Tracking**
```javascript
// Statistics, achievements
```

✅ **Break Streaks**
```javascript
// No-death streaks, kill streaks
```

✅ **Anti-Grief Protection**
```javascript
// Detect quick death
```

✅ **Location Saving**
```javascript
// Allow teleport back
```

### When NOT to Use?

❌ **To Reward Killer**
```javascript
// Use OnPCKillEvent instead!
```

❌ **Very Heavy Penalties**
```javascript
// Players stop playing
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Excessive Penalty

```javascript
// ✗ BAD:
OnPCDieEvent:
	set BaseExp, 0;  // LOST EVERYTHING!
	// Players quit the server
```

```javascript
// ✓ BALANCED:
OnPCDieEvent:
	.@lost = readparam(bBaseExp) * 2 / 100;  // 2%
	set BaseExp, BaseExp - .@lost;
	// Fair penalty
```

---

### Error 2: Not Differentiating PvM from PvP

```javascript
// ✗ PROBLEM:
OnPCDieEvent:
	// Same penalty always
	Zeny -= 50000;
	// PvM becomes unfair!
```

```javascript
// ✓ CORRECT:
OnPCDieEvent:
	if (killerrid > 0) {
		// PvP - bigger penalty
		Zeny -= 50000;
	} else {
		// PvM - smaller penalty
		Zeny -= 10000;
	}
```

---

### Error 3: Forgetting Newbie Protection

```javascript
// ✗ BAD:
OnPCDieEvent:
	// Level 5 loses same as level 99!
```

```javascript
// ✓ BETTER:
OnPCDieEvent:
	if (BaseLevel < 30) {
		// No penalty for newbies
		dispbottom "Newbie protection active!";
		end;
	}
	// Normal penalties...
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Lives System

**Objective:** Player has 3 lives, then bigger penalty

**Requirements:**
- Variable @lives = 3
- Each death decrements
- If lives = 0, big penalty
- Reset lives every hour

---

### Challenge 2: Intermediate - Cemetery Map

**Objective:** Create "cemetery" map where souls appear

**Requirements:**
- On death, spawn "ghost" in cemetery
- Ghost with dead person's name
- Disappears after 5 minutes
- Other players can see

---

### Challenge 3: Advanced - Revenge System

**Objective:** Allow revenge against killer

**Requirements:**
- Save last killer
- Command @revenge to teleport
- 10 minute cooldown
- Cost of 50k Zeny
- Temporary buff of +20% damage

---

## 📚 Lesson Summary

You learned:

✅ **OnPCDieEvent** = triggered on death  
✅ Executes BEFORE respawn  
✅ `killerrid` = 0 for mob, >0 for player  
✅ Different penalties: PvM vs PvP vs GvG  
✅ Anti-grief protection (quick death)  
✅ Newbie protection (low level)  
✅ Penalty multiplier for balancing  
✅ Break streaks automatically  
✅ Save location and killer  
✅ Death-related achievements  

### Verification Checklist

- [ ] Can I create basic OnPCDieEvent?
- [ ] Do I understand difference between killerrid 0 and >0?
- [ ] Can I differentiate PvM, PvP, and GvG?
- [ ] Can I apply balanced penalties?
- [ ] Can I protect newbies?
- [ ] Do I understand anti-grief protection?
- [ ] Can I break streaks on death?

---

## 🔗 Next Steps

**Next Lesson:** [OnPCLoadMapEvent - Map Change Events](lesson-05-onpcloadmap.md)

In the next lesson you will learn:
- OnPCLoadMapEvent when changing maps
- Welcome messages by location
- Map restrictions by level
- Exploration and discovery system
- Map tracking and achievements

**Get ready to:** Create unique experiences by location!

---

**[→ Next Lesson: OnPCLoadMapEvent](lesson-05-onpcloadmap.md)**

[← Previous Lesson: OnPCLoginEvent](lesson-03-onpcloginevent.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
