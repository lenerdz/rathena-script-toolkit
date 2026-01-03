# Lesson 07: Boss Spawn - Advanced Boss Systems

## 🎯 Lesson Objective

Master advanced boss spawn systems with multiple bosses, automatic respawn, timers, and organized database.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-06 completed

---

## 📖 Why Does This Matter?

Professional boss systems = **End-game content** and **player retention**!

**Amateur boss system:**
- ❌ Manual spawn
- ❌ No automatic respawn
- ❌ Disorganized
- ❌ **Poor gameplay!**

**Professional boss system:**
- ✅ Automatic spawn
- ✅ Multiple bosses
- ✅ Precise timers
- ✅ Organized database
- ✅ **Epic end-game!**

### Real-World Analogy

```
SIMPLE EVENT:              ORGANIZED FESTIVAL:
┌──────────────────┐       ┌───────────────────────┐
│ 1 stage          │       │ Multiple stages       │
│ 1 band           │  VS   │ Different bands       │
│ No schedule      │       │ Synchronized schedule │
│                  │       │ Precise times         │
│ Disorganized     │       │ → PROFESSIONAL!       │
└──────────────────┘       └───────────────────────┘
```

**Boss system** = Well-organized boss festival!

---

## 💡 Boss System Components

### Complete Structure

```
BOSS SYSTEM ARCHITECTURE:
═════════════════════════

1. DATABASE
   • Boss names
   • Mob IDs
   • Maps
   • Respawn times
   • Rewards

2. STATE TRACKING
   • Boss alive/dead
   • Last kill
   • Killer name
   • Kill time

3. SPAWN MANAGEMENT
   • Auto-spawn
   • Timer checks
   • Pre-announcements

4. REWARDS
   • Custom rewards
   • Time-based ranks
   • Party rewards

5. UI/FEEDBACK
   • Epic announcements
   • Status dashboard
   • Countdown timers
```

---

## 🎓 Complete Example: Multi-Boss System

**Objective:** System with 3 automatically managed bosses.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED BOSS SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	AdvancedBossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// BOSS DATABASE
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"[BOSS] Golden Poring",
		"[BOSS] Shadow Lord",
		"[BOSS] Ancient Dragon";
	
	setarray .boss_mobids[0], 1002, 1046, 1039;
	
	setarray .boss_maps$[0], "prontera", "geffen", "payon";
	
	setarray .boss_respawn_time[0],
		3600,   // 1 hour
		7200,   // 2 hours
		14400;  // 4 hours
	
	// ═══════════════════════════════════════
	// STATE TRACKING
	// ═══════════════════════════════════════
	
	setarray .boss_alive[0], 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0;
	setarray .boss_killer_name$[0], "", "", "";
	
	// ═══════════════════════════════════════
	// LOG
	// ═══════════════════════════════════════
	
	debugmes "[BOSS SYSTEM] Initialized with " + getarraysize(.boss_names$) + " bosses";
	
	// ═══════════════════════════════════════
	// INITIAL SPAWN
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		donpcevent "AdvancedBossSystem::OnSpawnBoss_" + .@i;
	}
	
	// Start verification timer
	initnpctimer;
	end;

OnTimer60000:  // Check every 1 minute
	// ═══════════════════════════════════════
	// CHECK RESPAWN TIMERS
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		if (!.boss_alive[.@i]) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			.@remaining = .boss_respawn_time[.@i] - .@elapsed;
			
			// ═══════════════════════════════════════
			// TIME TO RESPAWN
			// ═══════════════════════════════════════
			
			if (.@remaining <= 0) {
				donpcevent "AdvancedBossSystem::OnSpawnBoss_" + .@i;
				
			// ═══════════════════════════════════════
			// PRE-ANNOUNCEMENTS
			// ═══════════════════════════════════════
			
			} else if (.@remaining == 300) {
				// 5 minutes before
				announce "━━ " + .boss_names$[.@i] + " respawn in 5 minutes! ━━", bc_all | bc_yellow;
				
			} else if (.@remaining == 60) {
				// 1 minute before
				announce "━━ " + .boss_names$[.@i] + " respawn in 1 minute! ━━", bc_all | bc_yellow;
			}
		}
	}
	
	// Restart timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// SPAWN LABELS (dynamic)
// ═══════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
	// Extract boss ID from label
	.@label$ = strnpcinfo(4);
	.@boss_id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	// ═══════════════════════════════════════
	// CHECK IF ALREADY ALIVE
	// ═══════════════════════════════════════
	
	if (.boss_alive[.@boss_id]) {
		debugmes "[BOSS] " + .boss_names$[.@boss_id] + " is already alive!";
		end;
	}
	
	// ═══════════════════════════════════════
	// SPAWN BOSS
	// ═══════════════════════════════════════
	
	monster .boss_maps$[.@boss_id], 150, 150,
		.boss_names$[.@boss_id],
		.boss_mobids[.@boss_id],
		1,
		"AdvancedBossSystem::OnBossKilled_" + .@boss_id;
	
	.boss_alive[.@boss_id] = 1;
	
	// ═══════════════════════════════════════
	// EPIC ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ☠️ BOSS SPAWN!                ║", bc_all | bc_red;
	announce "║  " + .boss_names$[.@boss_id], bc_all | bc_red;
	announce "║  Map: " + .boss_maps$[.@boss_id], bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[BOSS] " + .boss_names$[.@boss_id] + " spawned in " + .boss_maps$[.@boss_id];
	
	end;

// ═══════════════════════════════════════
// DEATH LABELS (dynamic)
// ═══════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
	// Extract boss ID
	.@label$ = strnpcinfo(4);
	.@boss_id = atoi(substr(.@label$, 13, getstrlen(.@label$)));
	
	// ═══════════════════════════════════════
	// UPDATE STATE
	// ═══════════════════════════════════════
	
	.boss_alive[.@boss_id] = 0;
	.boss_last_kill[.@boss_id] = gettimetick(2);
	.boss_killer_name$[.@boss_id] = rid2name(killerrid);
	
	// ═══════════════════════════════════════
	// DEATH ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ BOSS DEFEATED!              ║", bc_all | bc_green;
	announce "║  " + .boss_names$[.@boss_id], bc_all | bc_green;
	announce "║  Killer: " + .boss_killer_name$[.@boss_id], bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// ═══════════════════════════════════════
	// REWARDS
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Rewards based on boss_id
		.@exp = ((.@boss_id + 1) * 50000);
		.@zeny = ((.@boss_id + 1) * 25000);
		
		getexp .@exp, .@exp / 2;
		getitem 512, ((.@boss_id + 1) * 10);
		Zeny += .@zeny;
		
		mes "╔════════════════════════════════╗";
		mes "║  ★ BOSS REWARD! ★              ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: +" + .@exp + "           ║";
		mes "║  Zeny: +" + .@zeny + "         ║";
		mes "╚════════════════════════════════╝";
		next;
		
		detachrid();
	}
	
	// ═══════════════════════════════════════
	// RESPAWN ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	.@hours = .boss_respawn_time[.@boss_id] / 3600;
	.@minutes = (.boss_respawn_time[.@boss_id] % 3600) / 60;
	
	if (.@hours > 0) {
		announce "━━ Next " + .boss_names$[.@boss_id] + " in " + .@hours + "h ━━", bc_all | bc_yellow;
	} else {
		announce "━━ Next " + .boss_names$[.@boss_id] + " in " + .@minutes + "min ━━", bc_all | bc_yellow;
	}
	
	debugmes "[BOSS] " + .boss_names$[.@boss_id] + " killed by " + .boss_killer_name$[.@boss_id];
	
	end;
}

// ═══════════════════════════════════════════════════════════
// STATUS DASHBOARD
// ═══════════════════════════════════════════════════════════

prontera,150,155,4	script	Boss Dashboard	4_M_SAGE_C	{
	mes "[Boss Dashboard]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "  ALL BOSSES STATUS";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total_bosses = getarraysize(getvariableofnpc(.boss_names$, "AdvancedBossSystem"));
	
	for (.@i = 0; .@i < .@total_bosses; .@i++) {
		mes "[Boss #" + (.@i + 1) + "]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		
		.@name$ = getvariableofnpc(.boss_names$[.@i], "AdvancedBossSystem");
		.@map$ = getvariableofnpc(.boss_maps$[.@i], "AdvancedBossSystem");
		.@alive = getvariableofnpc(.boss_alive[.@i], "AdvancedBossSystem");
		
		mes "Name: " + .@name$;
		mes "Map: " + .@map$;
		
		if (.@alive) {
			mes "Status: ^00FF00ALIVE^000000";
			
		} else {
			.@last_kill = getvariableofnpc(.boss_last_kill[.@i], "AdvancedBossSystem");
			.@respawn_time = getvariableofnpc(.boss_respawn_time[.@i], "AdvancedBossSystem");
			.@killer$ = getvariableofnpc(.boss_killer_name$[.@i], "AdvancedBossSystem");
			
			.@elapsed = gettimetick(2) - .@last_kill;
			.@remaining = .@respawn_time - .@elapsed;
			
			.@hours = .@remaining / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			
			mes "Status: ^FF0000DEAD^000000";
			mes "Last killer: " + .@killer$;
			mes "Respawn in: " + .@hours + "h " + .@minutes + "m";
		}
		
		mes " ";
		next;
	}
	
	mes "End of report!";
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **Organized** boss database  
✅ **Arrays** for multiple bosses  
✅ **State tracking** (alive/dead)  
✅ **Auto-respawn** with timers  
✅ **Pre-announcements** (5min/1min)  
✅ **Dynamic labels** with substr()  
✅ **Status dashboard**  
✅ **Scalable rewards**  

### Verification Checklist

- [ ] Organized database?
- [ ] Multiple bosses working?
- [ ] Auto-respawn correct?
- [ ] Pre-announcements?
- [ ] Dashboard implemented?

---

## 🔗 Next Steps

**Next Lesson:** [MVP Mechanics](lesson-08-mvp.md)

In the next lesson you'll learn:
- Special MVP rewards
- Titles and achievements
- MVP tracking
- Leaderboards

**Get ready for:** Epic MVPs!

---

**[→ Next Lesson: MVP Mechanics](lesson-08-mvp.md)**

[← Previous Lesson: OnMyMobDead](lesson-06-onmymobdead.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
