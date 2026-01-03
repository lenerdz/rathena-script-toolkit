# Lesson 06: OnMyMobDead - Event Labels and Tracking

## 🎯 Lesson Objective

Master event labels on monsters to create tracking systems, custom rewards, and basic boss mechanics.

**Estimated duration:** 1h 30min  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-05 complete

---

## 📖 Why Does This Matter?

**Event labels** = **Total control** over mob death!

**Without event labels:**
- ❌ No custom tracking
- ❌ Rewards only from mob_db
- ❌ No custom logic
- ❌ **Too limited!**

**With event labels:**
- ✅ Individual tracking
- ✅ Custom rewards
- ✅ Counters and quests
- ✅ Boss mechanics
- ✅ **Total control!**

### Real World Analogy

```
WITHOUT EVENT LABEL:       WITH EVENT LABEL:
┌──────────────────┐       ┌───────────────────────┐
│ Mob dies         │       │ Mob dies              │
│ ↓                │  VS   │ ↓                     │
│ Default drop     │       │ Triggers event        │
│ ...that's it     │       │ → Script executes     │
│                  │       │ → Custom rewards      │
│                  │       │ → Update counters     │
│                  │       │ → Quests advance      │
└──────────────────┘       └───────────────────────┘
```

**Event label** = Callback when mob dies!

---

## 💡 How Do Event Labels Work?

### Syntax

```javascript
monster "map", x, y, "name", mob_id, qty, "NPC::Label";
                                            └─ Event label
```

### Execution Flow

```
CYCLE WITH EVENT LABEL:
══════════════════════

1. monster(..., "MyScript::OnMobDead");
   ↓
2. Mob spawns and becomes active
   ↓
3. Player kills the mob
   ↓
4. DEFAULT DROP happens (mob_db)
   ↓
5. Label is executed:
   MyScript::OnMobDead
   ↓
6. Custom script runs
   • killerrid = who killed
   • killedrid = mob ID
   ↓
7. Extra rewards, counters, etc.
```

---

## 📝 Special Variables

### Available in Label

```javascript
OnMobDead:
	// ═══════════════════════════════════════
	// AUTOMATIC VARIABLES
	// ═══════════════════════════════════════
	
	// killerrid = RID of player who killed
	.@killer_name$ = rid2name(killerrid);
	
	// killedrid = ID of monster that died
	.@mob_name$ = getmonsterinfo(killedrid, MOB_NAME);
	
	// Check if it was really a player
	if (killerrid == 0) end;  // Mob killed another mob
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Tracking

**Objective:** Count kills of specific mobs.

```javascript
//═══════════════════════════════════════════════════════════
// BASIC KILL TRACKER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kill Tracker	4_M_BARBER	{
	mes "[Kill Tracker]";
	mes "Spawn mobs for tracking?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	// ═══════════════════════════════════════
	// SPAWN WITH EVENT LABEL
	// ═══════════════════════════════════════
	
	monster "prontera", 0, 0, "Tracked Mob", 1002, 20, "KillTracker::OnMobKilled";
	
	mes "^00FF00" + 20 + " mobs spawned!^000000";
	mes " ";
	mes "Each death will be tracked!";
	
	announce "━━ 20 Tracked Mobs spawned! ━━", bc_map | bc_blue;
	
	close;
}

// ═══════════════════════════════════════════════════════════
// TRACKING SCRIPT
// ═══════════════════════════════════════════════════════════

-	script	KillTracker	-1,{
end;

OnInit:
	// Initialize counter
	.total_kills = 0;
	end;

OnMobKilled:
	// ═══════════════════════════════════════
	// INCREMENT COUNTER
	// ═══════════════════════════════════════
	
	.total_kills++;
	
	// ═══════════════════════════════════════
	// GET KILLER INFO
	// ═══════════════════════════════════════
	
	.@killer_name$ = rid2name(killerrid);
	
	// ═══════════════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════════════
	
	announce "━━ " + .@killer_name$ + " killed a Tracked Mob! (Total: " + .total_kills + ") ━━", bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// CUSTOM REWARD
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Give extra reward to killer
		getitem 512, 1;  // 1 Red Potion
		
		dispbottom "You got 1 extra Red Potion!";
		
		detachrid();
	}
	
	end;
}
```

---

## 🔍 Line by Line Analysis

```javascript
monster "prontera", 0, 0, "Tracked Mob", 1002, 20, "KillTracker::OnMobKilled";
```
**→** **EVENT LABEL:** "KillTracker::OnMobKilled"  
**→** When any of the 20 mobs die  
**→** OnMobKilled will be executed

```javascript
.@killer_name$ = rid2name(killerrid);
```
**→** **killerrid** = automatic variable  
**→** RID of player who killed  
**→** rid2name() converts to name

```javascript
if (attachrid(killerrid)) {
	getitem 512, 1;
	detachrid();
}
```
**→** **IMPORTANT PATTERN:** attachrid to give rewards  
**→** Executes command as if it were the player  
**→** **ALWAYS** detachrid() after!

---

### Example 2: Advanced - Boss System with Rewards

**Objective:** Boss that drops special rewards and announces killer.

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE BOSS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	BossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIG
	// ═══════════════════════════════════════
	
	.boss_alive = 0;
	.respawn_time = 7200;  // 2 hours in seconds
	
	// Initial spawn
	donpcevent "BossSystem::OnSpawnBoss";
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// CHECK IF ALREADY EXISTS
	// ═══════════════════════════════════════
	
	if (.boss_alive) {
		announce "Boss is already alive!", bc_all;
		end;
	}
	
	// ═══════════════════════════════════════
	// SPAWN BOSS
	// ═══════════════════════════════════════
	
	monster "prontera", 150, 150, "[BOSS] Dark Poring", 1113, 1, "BossSystem::OnBossDead";
	
	.boss_alive = 1;
	.boss_spawn_time = gettimetick(2);
	
	// ═══════════════════════════════════════
	// EPIC ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "★ BOSS SPAWN! ★", bc_all | bc_red;
	announce "[BOSS] Dark Poring", bc_all | bc_red;
	announce "Location: Prontera", bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	end;

OnBossDead:
	// ═══════════════════════════════════════
	// BOSS WAS KILLED!
	// ═══════════════════════════════════════
	
	.boss_alive = 0;
	
	// ═══════════════════════════════════════
	// KILLER INFO
	// ═══════════════════════════════════════
	
	.@killer_name$ = rid2name(killerrid);
	.@kill_time = gettimetick(2) - .boss_spawn_time;
	.@minutes = .@kill_time / 60;
	.@seconds = .@kill_time % 60;
	
	// ═══════════════════════════════════════
	// ANNOUNCEMENTS
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	announce "★ BOSS DEFEATED! ★", bc_all | bc_green;
	announce "Killer: " + .@killer_name$, bc_all | bc_green;
	announce "Time: " + .@minutes + "m " + .@seconds + "s", bc_all | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	
	// ═══════════════════════════════════════
	// SPECIAL REWARDS
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Custom rewards
		getexp 100000, 50000;
		getitem 512, 50;
		getitem 513, 50;
		Zeny += 50000;
		
		// Feedback to killer
		mes "╔════════════════════════════════╗";
		mes "║  ★ BOSS REWARD! ★              ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: +100,000 / +50,000       ║";
		mes "║  Potions: 50 + 50              ║";
		mes "║  Zeny: +50,000                 ║";
		mes "╚════════════════════════════════╝";
		next;
		
		// ═══════════════════════════════════════
		// RANK BASED ON TIME
		// ═══════════════════════════════════════
		
		if (.@kill_time < 60) {
			// Rank S (< 1 minute)
			getitem 607, 1;  // Yggdrasil Berry
			
			announce "━━ " + .@killer_name$ + " got RANK S! ━━", bc_all | bc_red;
			
		} else if (.@kill_time < 180) {
			// Rank A (< 3 minutes)
			getitem 608, 1;  // Yggdrasil Seed
			
			announce "━━ " + .@killer_name$ + " got RANK A! ━━", bc_all | bc_blue;
		}
		
		detachrid();
	}
	
	// ═══════════════════════════════════════
	// SCHEDULE RESPAWN
	// ═══════════════════════════════════════
	
	.@respawn_hours = .respawn_time / 3600;
	
	announce "━━ Next boss in " + .@respawn_hours + " hour(s) ━━", bc_all | bc_yellow;
	
	sleep .respawn_time * 1000;
	
	donpcevent "BossSystem::OnSpawnBoss";
	
	end;
}

// NPC for information
prontera,155,150,4	script	Boss Info	4_F_SISTER	{
	mes "[Boss Info]";
	
	.@alive = getvariableofnpc(.boss_alive, "BossSystem");
	
	if (.@alive) {
		mes "Status: ^00FF00ALIVE^000000";
		mes " ";
		mes "Location: Prontera (150, 150)";
		mes " ";
		
		.@spawn_time = getvariableofnpc(.boss_spawn_time, "BossSystem");
		.@elapsed = gettimetick(2) - .@spawn_time;
		.@minutes = .@elapsed / 60;
		
		mes "Time alive: ^0000FF" + .@minutes + " minute(s)^000000";
		
	} else {
		mes "Status: ^FF0000DEAD^000000";
		mes " ";
		mes "Waiting respawn...";
	}
	
	close;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting detachrid()

```javascript
// ✗ PROBLEM:
if (attachrid(killerrid)) {
	getitem 512, 10;
	// Without detachrid = RID stays attached!
}
```

```javascript
// ✓ CORRECT:
if (attachrid(killerrid)) {
	getitem 512, 10;
	detachrid();  // ALWAYS!
}
```

---

### Error 2: Not Checking killerrid

```javascript
// ✗ PROBLEM:
OnMobDead:
	.@name$ = rid2name(killerrid);
	// If killerrid = 0 (mob killed mob) = crash!
```

```javascript
// ✓ CORRECT:
OnMobDead:
	if (killerrid == 0) end;  // Check first
	.@name$ = rid2name(killerrid);
```

---

### Error 3: Wrong Label

```javascript
// ✗ PROBLEM:
monster "map", 0, 0, "Mob", 1002, 1, "OnMobDead";
// Missing "NPC::" = doesn't work!
```

```javascript
// ✓ CORRECT:
monster "map", 0, 0, "Mob", 1002, 1, "MyScript::OnMobDead";
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Kill Counter

**Objective:** System that counts kills

**Requirements:**
- Spawn 10 mobs with label
- Count total kills
- announce each kill
- Extra reward to killer

---

### Challenge 2: Intermediate - Mini Boss

**Objective:** Mini boss with rewards

**Requirements:**
- Unique spawn
- Epic announcement
- Custom rewards
- 30 minute respawn

---

### Challenge 3: Advanced - Boss with Party Reward

**Objective:** Boss that rewards entire party

**Requirements:**
- Powerful boss
- Reward for killer's party
- Ranks by time
- Status dashboard

---

## 📚 Lesson Summary

You learned:

✅ **Event labels** in monster()  
✅ **killerrid** and **killedrid**  
✅ **attachrid/detachrid** pattern  
✅ **Custom rewards**  
✅ **Basic boss mechanics**  
✅ **Tracking and counters**  
✅ **Epic announcements**  

### Verification Checklist

- [ ] Can I use event labels?
- [ ] Do I use attachrid correctly?
- [ ] Do I always use detachrid()?
- [ ] Do I check killerrid?
- [ ] Do custom rewards work?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced Boss Spawn](lesson-07-boss-spawn.md)

In the next lesson you will learn:
- Boss spawn with timer
- Multiple bosses
- Boss respawn system
- Advanced announcements

**Get ready for:** Creating professional boss systems!

---

**[→ Next Lesson: Boss Spawn](lesson-07-boss-spawn.md)**

[← Previous Lesson: killmonster](lesson-05-killmonster.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
