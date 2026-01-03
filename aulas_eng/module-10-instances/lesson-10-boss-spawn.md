# Lesson 10: Dynamic Boss Spawn and Mechanics

## 🎯 Lesson Objective

Create bosses with dynamic spawning, multiple phases, minions, special mechanics, and attack patterns.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Is Dynamic Boss Spawning?

**Dynamic Boss** = A boss that doesn't just spawn, but HAS BEHAVIOR.

### Static Boss (Simple):

```
Spawn boss
    ↓
Player kills
    ↓
End
```

### Dynamic Boss (Advanced):

```
Spawn boss
    ↓
Phase 1: HP 100-75%
  - Normal attack
  - Some minions
    ↓
Phase 2: HP 75-50%
  - Medium attack
  - More minions
  - Special skill 1
    ↓
Phase 3: HP 50-25%
  - Strong attack
  - Many minions
  - Special skill 2
    ↓
Phase 4: HP 25-0%
  - RAGE MODE
  - Tons of minions
  - All skills
    ↓
Boss dead → Rewards
```

---

## 💡 Elements of a Dynamic Boss

### 1. **Phases (HP-Based)**

Boss changes behavior based on current HP.

### 2. **Minions**

Boss summons helpers periodically.

### 3. **Special Skills**

Boss uses abilities at specific moments.

### 4. **Temporary Invulnerability**

Boss becomes invincible during certain mechanics.

### 5. **Danger Zones**

Boss creates areas that damage players.

### 6. **Enrage Timer**

If it takes too long, boss becomes extremely strong.

---

## 🎨 Basic Boss with Phases

```javascript
//═══════════════════════════════════════════════════════════
// BOSS WITH BASIC PHASES
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	BossController#basic	FAKE_NPC,{
end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== THE BOSS HAS APPEARED! ===", bc_map | bc_red;
	
	// Spawn boss
	.@boss_gid = monster(.@map$, 100, 100, "Demon Lord", 1046, 1,
	                     instance_npcname("BossController#basic") + "::OnBossDead");
	
	// Save GID (Game ID) of the boss
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	
	// Start HP monitoring
	initnpctimer;
	
	end;

// ────────────────────────────────────
// MONITOR BOSS HP
// ────────────────────────────────────

OnTimer2000:  // Every 2 seconds
	.@boss_gid = getinstancevar("boss_gid");
	
	// Check if boss still exists
	if (.@boss_gid == 0 || !unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	// Get current HP
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_percent = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	.@map$ = instance_mapname("1@tower");
	
	// Check phase change
	if (.@hp_percent <= 75 && .@phase == 1) {
		// Enter Phase 2
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase2";
	}
	else if (.@hp_percent <= 50 && .@phase == 2) {
		// Enter Phase 3
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase3";
	}
	else if (.@hp_percent <= 25 && .@phase == 3) {
		// Enter Phase 4 (Rage)
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase4";
	}
	
	// Continue monitoring
	initnpctimer;
	end;

// ────────────────────────────────────
// PHASE 2 (75% HP)
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss: \"You will pay for this!\"", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "=== PHASE 2: MINIONS APPEAR ===", bc_map | bc_yellow;
	
	// Spawn minions
	monster .@map$, 0, 0, "Minion", 1002, 10;
	
	// Boss gets faster
	.@boss_gid = getinstancevar("boss_gid");
	setunitdata .@boss_gid, UMOB_SPEED, 150;  // Faster
	
	end;

// ────────────────────────────────────
// PHASE 3 (50% HP)
// ────────────────────────────────────

OnPhase3:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss: \"THIS IS TRUE POWER!\"", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "=== PHASE 3: SPECIAL SKILL ===", bc_map | bc_yellow;
	
	// Spawn more minions
	monster .@map$, 0, 0, "Elite Minion", 1113, 15;
	
	// Boss uses skill (simulation)
	.@boss_gid = getinstancevar("boss_gid");
	unittalk .@boss_gid, "METEOR STRIKE!";
	
	// Deal area damage (simulation)
	sleep 2000;
	mapannounce .@map$, "Meteor fell! Watch out!", bc_map | bc_red;
	
	// Boss gets even faster
	setunitdata .@boss_gid, UMOB_SPEED, 120;
	
	end;

// ────────────────────────────────────
// PHASE 4 (25% HP - RAGE)
// ────────────────────────────────────

OnPhase4:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   BOSS ENTERED RAGE!  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 2000;
	
	.@boss_gid = getinstancevar("boss_gid");
	unittalk .@boss_gid, "AAARRRGHHH! I'LL DESTROY YOU ALL!";
	
	// Spawn horde of minions
	monster .@map$, 0, 0, "Rage Minion", 1031, 25;
	
	// Boss very fast and strong
	setunitdata .@boss_gid, UMOB_SPEED, 100;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 2;
	
	// Visual effects (if available)
	// unitemote .@boss_gid, e_omg;
	
	end;

// ────────────────────────────────────
// BOSS DIED
// ────────────────────────────────────

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "   BOSS DEFEATED!      ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Clear remaining minions
	killmonster .@map$, "All";
	
	// Give rewards
	getexp 500000, 250000;
	getitem 512, 100;
	
	// Close dungeon
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔥 Advanced Boss with Complex Mechanics

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED BOSS
// - Multiple phases
// - Periodic minion summoning
// - Special skills
// - Temporary invulnerability
// - Enrage timer
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvBossController	FAKE_NPC,{
end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	// Dramatic intro
	mapannounce .@map$, "...", bc_map;
	sleep 3000;
	mapannounce .@map$, "You hear a distant roar...", bc_map | bc_yellow;
	sleep 3000;
	mapannounce .@map$, "The ground begins to shake...", bc_map | bc_yellow;
	sleep 3000;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   SUPREME BOSS APPEARS! ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	// Spawn boss
	.@boss_gid = monster(.@map$, 100, 100, "Supreme Demon King", 1039, 1,
	                     instance_npcname("AdvBossController") + "::OnBossDead");
	
	// Save data
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	setinstancevar("boss_start_time", gettimetick(2));
	setinstancevar("minion_spawn_count", 0);
	
	// Boss message
	sleep 2000;
	unittalk .@boss_gid, "You dare challenge me?!";
	
	// Start systems
	initnpctimer;  // HP monitoring
	donpcevent instance_npcname("AdvBossController") + "::OnMinionTimer";
	donpcevent instance_npcname("AdvBossController") + "::OnEnrageTimer";
	
	end;

// ────────────────────────────────────
// MONITOR HP
// ────────────────────────────────────

OnTimer2000:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_pct = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	
	// Phase changes
	if (.@hp_pct <= 80 && .@phase == 1) {
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase2";
	}
	else if (.@hp_pct <= 60 && .@phase == 2) {
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase3";
	}
	else if (.@hp_pct <= 40 && .@phase == 3) {
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase4";
	}
	else if (.@hp_pct <= 20 && .@phase == 4) {
		setinstancevar("boss_phase", 5);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase5";
	}
	
	initnpctimer;
	end;

// ────────────────────────────────────
// MINION TIMER (Every 30s)
// ────────────────────────────────────

OnMinionTimer:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) end;
	
	.@map$ = instance_mapname("1@tower");
	.@phase = getinstancevar("boss_phase");
	.@count = getinstancevar("minion_spawn_count") + 1;
	setinstancevar("minion_spawn_count", .@count);
	
	// Minion quantity based on phase
	.@minion_amt = 3 * .@phase;
	
	unittalk .@boss_gid, "Minions, come to my aid!";
	mapannounce .@map$, "Boss summoned " + .@minion_amt + " minions!", bc_map | bc_yellow;
	
	// Spawn minions around boss
	.@boss_x = getunitdata(.@boss_gid, UMOB_X);
	.@boss_y = getunitdata(.@boss_gid, UMOB_Y);
	
	for (.@i = 0; .@i < .@minion_amt; .@i++) {
		.@spawn_x = .@boss_x + rand(-5, 5);
		.@spawn_y = .@boss_y + rand(-5, 5);
		
		monster .@map$, .@spawn_x, .@spawn_y, "Demon Minion", 1002, 1;
	}
	
	// Next summon in 30s
	sleep 30000;
	donpcevent instance_npcname("AdvBossController") + "::OnMinionTimer";
	
	end;

// ────────────────────────────────────
// ENRAGE TIMER (10 minutes)
// ────────────────────────────────────

OnEnrageTimer:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) end;
	
	.@start = getinstancevar("boss_start_time");
	.@elapsed = gettimetick(2) - .@start;
	
	// 10 minutes = 600 seconds
	if (.@elapsed >= 600) {
		// ENRAGE!
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		mapannounce .@map$, "   BOSS ENRAGED!!!      ", bc_map | bc_red;
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		
		unittalk .@boss_gid, "ENOUGH! TIME TO END THIS!";
		
		// Boss becomes extremely strong
		setunitdata .@boss_gid, UMOB_ATK1, 9999;
		setunitdata .@boss_gid, UMOB_SPEED, 50;
		
		// Spawn horde of minions
		monster .@map$, 0, 0, "Enraged Minion", 1031, 50;
		
		end;
	}
	
	// Time warnings
	.@remaining = 600 - .@elapsed;
	.@map$ = instance_mapname("1@tower");
	
	if (.@remaining == 300) {  // 5 min remaining
		mapannounce .@map$, "5 minutes until Enrage!", bc_map | bc_yellow;
	}
	else if (.@remaining == 60) {  // 1 min remaining
		mapannounce .@map$, "1 MINUTE UNTIL ENRAGE!", bc_map | bc_red;
	}
	
	// Check again in 30s
	sleep 30000;
	donpcevent instance_npcname("AdvBossController") + "::OnEnrageTimer";
	
	end;

// ────────────────────────────────────
// PHASE 2 (80% HP)
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== PHASE 2 ===", bc_map | bc_yellow;
	unittalk .@boss_gid, "Hmph! You're stronger than I thought!";
	
	// Boss gains speed
	setunitdata .@boss_gid, UMOB_SPEED, 150;
	
	// Spawn extra minions
	monster .@map$, 0, 0, "Phase 2 Minion", 1113, 10;
	
	end;

// ────────────────────────────────────
// PHASE 3 (60% HP) - INVULNERABILITY
// ────────────────────────────────────

OnPhase3:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== PHASE 3 ===", bc_map | bc_cyan;
	unittalk .@boss_gid, "Time to show my TRUE power!";
	
	// Boss becomes INVULNERABLE temporarily
	setunitdata .@boss_gid, UMOB_MODE, MD_PLANT;  // Cannot be attacked
	
	mapannounce .@map$, "Boss became INVULNERABLE!", bc_map | bc_red;
	mapannounce .@map$, "Defeat the minions to break the barrier!", bc_map | bc_yellow;
	
	// Spawn special minions (barrier guardians)
	monster .@map$, 90, 90, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian1";
	monster .@map$, 110, 90, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian2";
	monster .@map$, 90, 110, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian3";
	monster .@map$, 110, 110, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian4";
	
	setinstancevar("guardians_killed", 0);
	
	end;

OnGuardian1:
OnGuardian2:
OnGuardian3:
OnGuardian4:
	// Guardian died
	.@killed = getinstancevar("guardians_killed") + 1;
	setinstancevar("guardians_killed", .@killed);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Guardian defeated! (" + .@killed + "/4)", bc_map | bc_green;
	
	// All guardians dead?
	if (.@killed >= 4) {
		sleep 2000;
		mapannounce .@map$, "All guardians defeated!", bc_map | bc_green;
		mapannounce .@map$, "Barrier DESTROYED!", bc_map | bc_blue;
		
		// Boss becomes vulnerable again
		.@boss_gid = getinstancevar("boss_gid");
		setunitdata .@boss_gid, UMOB_MODE, MD_AGGRESSIVE;
		
		unittalk .@boss_gid, "NO! My barrier!";
	}
	
	end;

// ────────────────────────────────────
// PHASE 4 (40% HP)
// ────────────────────────────────────

OnPhase4:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== PHASE 4 ===", bc_map | bc_red;
	unittalk .@boss_gid, "You will regret this!";
	
	// Boss much faster and stronger
	setunitdata .@boss_gid, UMOB_SPEED, 100;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 15 / 10;
	
	// Spawn elite minions
	monster .@map$, 0, 0, "Elite Demon", 1159, 15;
	
	end;

// ────────────────────────────────────
// PHASE 5 (20% HP) - FINAL PHASE
// ────────────────────────────────────

OnPhase5:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   FINAL PHASE!!!        ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	unittalk .@boss_gid, "IF I FALL... I'M TAKING YOU WITH ME!";
	
	// Boss ULTRA strong
	setunitdata .@boss_gid, UMOB_SPEED, 50;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 2;
	
	// Spawn tons of minions
	monster .@map$, 0, 0, "Desperate Minion", 1031, 30;
	
	end;

// ────────────────────────────────────
// BOSS DEFEATED
// ────────────────────────────────────

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	// Clear all minions
	killmonster .@map$, "All";
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  SUPREME BOSS DEFEATED!", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calculate time
	.@time_taken = gettimetick(2) - getinstancevar("boss_start_time");
	.@mins = .@time_taken / 60;
	.@secs = .@time_taken % 60;
	
	sleep 2000;
	mapannounce .@map$, "Battle time: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Time-based rewards
	.@base_exp = 1000000;
	
	if (.@time_taken < 300) {  // Less than 5 min
		.@base_exp = .@base_exp * 2;
		mapannounce .@map$, "SPEED KILL! Reward x2!", bc_map | bc_green;
	}
	else if (.@time_taken < 600) {  // Less than 10 min (before enrage)
		.@base_exp = .@base_exp * 15 / 10;
		mapannounce .@map$, "Killed before Enrage! Reward x1.5!", bc_map | bc_green;
	}
	
	getexp .@base_exp, .@base_exp / 2;
	getitem 512, 500;
	getitem 607, 100;
	
	// Close
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Boss with multiple phases (HP-based)  
✅ Real-time HP monitoring  
✅ Periodic minion summoning  
✅ Invulnerability system  
✅ Barrier guardians  
✅ Enrage timer (time limit)  
✅ Difficulty escalation per phase  
✅ Performance-based rewards  

---

## 🔜 Next Lesson

In the next lesson: **Progressive Rewards** - intelligent loot systems!

---

**[→ Next Lesson: Progressive Rewards](lesson-11-recompensas.md)**

[← Previous Lesson](lesson-09-sistema-waves.md) | [Back to Module](README.md)
