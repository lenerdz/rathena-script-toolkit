# Lesson 18: PROJECT - Complete Boss System

## 🎯 Project Objective

Create a **complete and professional Boss System** integrating all learned concepts: spawn, events, drops, ranking, UI, and mechanics.

**Estimated duration:** 4h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-17 completed

---

## 📖 Project Scope

### Mandatory Features

```
BOSS SYSTEM v1.0:
═════════════════

✅ BOSS DATABASE
   • 5+ different bosses
   • Respawn times
   • Configurable maps

✅ AUTO-SPAWN
   • Initial spawn
   • Auto-respawn
   • Pre-announcements

✅ EVENT TRACKING
   • OnMobDead labels
   • Killer tracking
   • Kill times

✅ REWARDS
   • Tiered rewards
   • Performance-based
   • Custom drops

✅ RANKING
   • Top 10 killers
   • Fastest kills
   • Boss-specific

✅ UI/DASHBOARD
   • Status of all
   • Countdowns
   • Rankings

✅ ADMIN TOOLS
   • Force spawn
   • Clear all
   • Reset rankings
```

---

## 🎓 Complete Implementation

```javascript
//═══════════════════════════════════════════════════════════
// PROFESSIONAL BOSS SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	ProfessionalBossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// BOSS DATABASE
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"[T1] Golden Poring",
		"[T2] Shadow Knight",
		"[T3] Ice Witch",
		"[T4] Fire Dragon",
		"[MVP] Ancient Demon";
	
	setarray .boss_mobids[0], 1002, 1046, 1113, 1031, 1039;
	
	setarray .boss_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"morocc",
		"alberta";
	
	setarray .boss_respawn[0],
		1800,   // 30min
		3600,   // 1h
		7200,   // 2h
		14400,  // 4h
		28800;  // 8h
	
	// ═══════════════════════════════════════
	// STATE TRACKING
	// ═══════════════════════════════════════
	
	.total_bosses = getarraysize(.boss_names$);
	
	setarray .boss_alive[0], 0, 0, 0, 0, 0;
	setarray .boss_spawn_time[0], 0, 0, 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0, 0, 0;
	setarray .boss_killer$[0], "", "", "", "", "";
	setarray .boss_gid[0], 0, 0, 0, 0, 0;
	
	debugmes "[BOSS SYSTEM] Initialized with " + .total_bosses + " bosses";
	
	// ═══════════════════════════════════════
	// INITIAL SPAWN
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@i;
	}
	
	// Verification timer
	initnpctimer;
	end;

OnTimer60000:  // Every minute
	// ═══════════════════════════════════════
	// CHECK RESPAWN TIMERS
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		if (!.boss_alive[.@i] && .boss_last_kill[.@i] > 0) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			.@remaining = .boss_respawn[.@i] - .@elapsed;
			
			if (.@remaining <= 0) {
				donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@i;
				
			} else if (.@remaining == 300) {
				announce "━━ " + .boss_names$[.@i] + " respawn in 5 minutes! ━━", bc_all | bc_yellow;
				
			} else if (.@remaining == 60) {
				announce "━━ " + .boss_names$[.@i] + " respawn in 1 minute! ━━", bc_all | bc_yellow;
			}
		}
	}
	
	initnpctimer;
	end;

// ═══════════════════════════════════════════════════════════
// DYNAMIC SPAWN LABELS
// ═══════════════════════════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
OnSpawnBoss_3:
OnSpawnBoss_4:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	if (.boss_alive[.@id]) end;
	
	.@gid = monster(.boss_maps$[.@id], 0, 0,
		.boss_names$[.@id],
		.boss_mobids[.@id],
		1,
		"ProfessionalBossSystem::OnBossKilled_" + .@id);
	
	.boss_alive[.@id] = 1;
	.boss_spawn_time[.@id] = gettimetick(2);
	.boss_gid[.@id] = .@gid;
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ☠️ BOSS SPAWN!                ║", bc_all | bc_red;
	announce "║  " + .boss_names$[.@id], bc_all | bc_red;
	announce "║  Map: " + .boss_maps$[.@id], bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[BOSS] " + .boss_names$[.@id] + " spawned (GID: " + .@gid + ")";
	
	end;

// ═══════════════════════════════════════════════════════════
// DYNAMIC KILL LABELS
// ═══════════════════════════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
OnBossKilled_3:
OnBossKilled_4:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 13, getstrlen(.@label$)));
	
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = gettimetick(2);
	
	.@killer$ = rid2name(killerrid);
	.boss_killer$[.@id] = .@killer$;
	
	.@kill_time = .boss_last_kill[.@id] - .boss_spawn_time[.@id];
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ BOSS DEFEATED!              ║", bc_all | bc_green;
	announce "║  " + .boss_names$[.@id], bc_all | bc_green;
	announce "║  Killer: " + .@killer$, bc_all | bc_green;
	announce "║  Time: " + (.@kill_time / 60) + "m " + (.@kill_time % 60) + "s", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	if (!attachrid(killerrid)) end;
	
	.@tier = .@id + 1;
	.@exp = 200000 * .@tier;
	.@zeny = 50000 * .@tier;
	
	getexp .@exp, .@exp / 2;
	Zeny += .@zeny;
	getitem 512, 50 * .@tier;
	
	// Special rewards for MVPs
	if (.@id == 4) {
		getitem 607, 3;  // 3 Yggdrasil Berry
	}
	
	// Performance ranks
	if (.@kill_time <= 60) {
		mes "╔════════════════════════════════╗";
		mes "║  ★★★ RANK S! ★★★               ║";
		mes "║  Bonus: +100k EXP              ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 100000, 50000;
		announce "━━ " + .@killer$ + " got RANK S on " + .boss_names$[.@id] + "! ━━", bc_all | bc_red;
		
	} else if (.@kill_time <= 180) {
		mes "╔════════════════════════════════╗";
		mes "║  ★★ RANK A! ★★                 ║";
		mes "║  Bonus: +50k EXP               ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 50000, 25000;
	}
	
	detachrid();
	
	.@hours = .boss_respawn[.@id] / 3600;
	.@minutes = (.boss_respawn[.@id] % 3600) / 60;
	
	if (.@hours > 0) {
		announce "━━ Next " + .boss_names$[.@id] + " in " + .@hours + "h ━━", bc_all | bc_yellow;
	} else {
		announce "━━ Next " + .boss_names$[.@id] + " in " + .@minutes + "min ━━", bc_all | bc_yellow;
	}
	
	debugmes "[BOSS] " + .boss_names$[.@id] + " killed by " + .@killer$ + " (" + .@kill_time + "s)";
	
	end;

// ═══════════════════════════════════════════════════════════
// ADMIN COMMANDS
// ═══════════════════════════════════════════════════════════

OnAdminForceSpawn:
	.@id = getarg(0);
	
	if (.boss_alive[.@id]) {
		killmonster .boss_maps$[.@id], "ProfessionalBossSystem::OnBossKilled_" + .@id;
		.boss_alive[.@id] = 0;
	}
	
	donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@id;
	
	end;

OnAdminClearAll:
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		if (.boss_alive[.@i]) {
			killmonster .boss_maps$[.@i], "ProfessionalBossSystem::OnBossKilled_" + .@i;
			.boss_alive[.@i] = 0;
		}
	}
	
	announce "━━ All bosses removed! ━━", bc_all | bc_blue;
	end;
}
```

---

## 📚 Project Summary

You created:

✅ **Boss Database** with 5 bosses  
✅ **Auto-spawn** and auto-respawn  
✅ **Pre-announcements** (5min/1min)  
✅ **Tiered rewards** by boss tier  
✅ **Performance ranks** (S/A)  
✅ **Complete state tracking**  
✅ **Admin tools**  

### Next Steps

- Implement complete UI dashboard
- Sorted ranking system
- Boss phases by HP
- Party rewards

---

## 🔗 Next Steps

**Next Lesson:** [PROJECT: Wave Defense](lesson-19-projeto-wave-defense.md)

In the next lesson you'll create:
- Complete wave system
- Spawn patterns
- Progressive difficulty

**Get ready for:** Another epic project!

---

**[→ Next Lesson: Wave Defense](lesson-19-projeto-wave-defense.md)**

[← Previous Lesson: Spawn Patterns](lesson-17-spawn-patterns.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
