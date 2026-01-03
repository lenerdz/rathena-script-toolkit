# Lesson 18: PROJECT - Raid Boss Instance

## 🎯 Objective

Create an epic raid boss with complex mechanics, multiple phases, and exclusive rewards.

**Duration:** 2 hours  
**Complexity:** ⭐⭐⭐⭐⭐

---

## 📖 Specifications

**Name:** "World Destroyer Raid"

- Epic boss
- 5 phases
- Unique mechanics
- 15 min enrage
- Exclusive loot

---

## 🎨 Code (Summary)

```javascript
//═══════════════════════════════════════════════════════════
// WORLD DESTROYER RAID
//═══════════════════════════════════════════════════════════

prontera,165,180,4	script	Raid Portal	4_ENERGY_RED	{
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0 || !instance_check_party(.@party_id, 5, 99, 150)) {
		mes "Raid requires party of 5-12 players (Lv 99-150)!";
		close;
	}
	
	if (getpartyleader(.@party_id, 2) != getcharid(0)) {
		mes "Leader only!";
		close;
	}
	
	mes "[Raid Master]";
	mes "WORLD DESTROYER RAID";
	mes "Epic boss with 5 phases!";
	mes "Enrage: 15 minutes!";
	next;
	
	mes "Ready?";
	next;
	
	if (select("YES!:No") == 2) close;
	
	.@id = instance_create("World Destroyer Raid", .@party_id);
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(1800, 300, .@id);
	
	setinstancevar("party_size", getpartymember(.@party_id, 0), .@id);
	setinstancevar("start_time", gettimetick(2), .@id);
	
	announce "RAID STARTED!", bc_party | bc_blue;
	
	close2;
	instance_enter("1@tower");
	end;
}

1@tower,1,1,0	script	RaidController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "═══════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "  WORLD DESTROYER RAID     ", bc_map | bc_red;
	mapannounce .@map$, "═══════════════════════════", bc_map | bc_red;
	
	sleep 5000;
	
	mapannounce .@map$, "Enrage in 15 minutes!", bc_map | bc_yellow;
	
	sleep 5000;
	
	// Spawn boss
	.@boss_gid = monster(.@map$, 100, 100, "WORLD DESTROYER", 1039, 1,
	                     instance_npcname("RaidController") + "::OnBossDead");
	
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	
	// MASSIVE HP
	.@party_size = getinstancevar("party_size");
	.@base_hp = 10000000;  // 10M base
	.@scaled_hp = .@base_hp * .@party_size;
	
	setunitdata .@boss_gid, UMOB_MAXHP, .@scaled_hp;
	setunitdata .@boss_gid, UMOB_HP, .@scaled_hp;
	
	mapannounce .@map$, "Boss HP: " + .@scaled_hp, bc_map | bc_red;
	
	// Start timers
	initnpctimer;
	donpcevent instance_npcname("RaidController") + "::OnEnrageTimer";
	
	end;

// Monitor HP
OnTimer3000:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_pct = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	
	// Phases: 90%, 70%, 50%, 30%, 10%
	if (.@hp_pct <= 90 && .@phase == 1) {
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("RaidController") + "::OnPhase2";
	}
	else if (.@hp_pct <= 70 && .@phase == 2) {
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("RaidController") + "::OnPhase3";
	}
	else if (.@hp_pct <= 50 && .@phase == 3) {
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("RaidController") + "::OnPhase4";
	}
	else if (.@hp_pct <= 30 && .@phase == 4) {
		setinstancevar("boss_phase", 5);
		donpcevent instance_npcname("RaidController") + "::OnPhase5";
	}
	
	initnpctimer;
	end;

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "PHASE 2 - Boss summons minions!", bc_map | bc_red;
	
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Destroyer Minion", 1002, 10 * .@party_size;
	end;

OnPhase3:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "PHASE 3 - Boss becomes INVULNERABLE!", bc_map | bc_red;
	mapannounce .@map$, "Destroy the 4 Crystals!", bc_map | bc_yellow;
	
	// Boss invulnerable
	.@boss_gid = getinstancevar("boss_gid");
	setunitdata .@boss_gid, UMOB_MODE, MD_PLANT;
	
	// Spawn crystals
	monster .@map$, 80, 80, "Power Crystal", 1046, 1,
	        instance_npcname("RaidController") + "::OnCrystal";
	monster .@map$, 120, 80, "Power Crystal", 1046, 1,
	        instance_npcname("RaidController") + "::OnCrystal";
	monster .@map$, 80, 120, "Power Crystal", 1046, 1,
	        instance_npcname("RaidController") + "::OnCrystal";
	monster .@map$, 120, 120, "Power Crystal", 1046, 1,
	        instance_npcname("RaidController") + "::OnCrystal";
	
	setinstancevar("crystals_killed", 0);
	end;

OnCrystal:
	.@killed = getinstancevar("crystals_killed") + 1;
	setinstancevar("crystals_killed", .@killed);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Crystal destroyed! (" + .@killed + "/4)", bc_map | bc_green;
	
	if (.@killed >= 4) {
		mapannounce .@map$, "Boss vulnerable again!", bc_map | bc_blue;
		
		.@boss_gid = getinstancevar("boss_gid");
		setunitdata .@boss_gid, UMOB_MODE, MD_AGGRESSIVE;
	}
	end;

OnPhase4:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "PHASE 4 - METEOR STORM!", bc_map | bc_red;
	
	// Spawn danger zones (simulated with monsters)
	monster .@map$, 0, 0, "Meteor", 1002, 20;
	end;

OnPhase5:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   FINAL PHASE - RAGE!   ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	// Boss ultra strong
	.@boss_gid = getinstancevar("boss_gid");
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 3;
	setunitdata .@boss_gid, UMOB_SPEED, 50;
	
	// Horde of minions
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Final Minion", 1031, 30 * .@party_size;
	end;

// Enrage Timer (15 min)
OnEnrageTimer:
	.@elapsed = gettimetick(2) - getinstancevar("start_time");
	
	if (.@elapsed >= 900) {  // 15 min
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		mapannounce .@map$, "    ENRAGED!!!          ", bc_map | bc_red;
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		
		// Boss one-shot
		.@boss_gid = getinstancevar("boss_gid");
		setunitdata .@boss_gid, UMOB_ATK1, 99999;
		
		end;
	}
	
	// Warnings
	.@map$ = instance_mapname("1@tower");
	.@remaining = 900 - .@elapsed;
	if (.@remaining == 300) mapannounce .@map$, "5 min until ENRAGE!", bc_map | bc_yellow;
	else if (.@remaining == 60) mapannounce .@map$, "1 MINUTE UNTIL ENRAGE!", bc_map | bc_red;
	
	sleep 30000;
	donpcevent instance_npcname("RaidController") + "::OnEnrageTimer";
	end;

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	killmonster .@map$, "All";
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  WORLD DESTROYER DEAD! ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	.@time = gettimetick(2) - getinstancevar("start_time");
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	sleep 2000;
	mapannounce .@map$, "Clear time: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// EPIC rewards
	.@base_exp = 5000000;
	
	if (.@time < 600) {  // Less than 10 min
		.@base_exp *= 2;
		mapannounce .@map$, "SPEED KILL! Reward x2!", bc_map | bc_green;
	}
	
	getexp .@base_exp, .@base_exp / 2;
	getitem 512, 5000;
	getitem 607, 500;
	
	// MVP Card chance (1%)
	if (rand(100) < 1) {
		getitem 4001, 1;  // Scorpion King Card (example)
		announce strcharinfo(0) + " obtained MVP Card from World Destroyer!", bc_all | bc_blue;
	}
	
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 📚 Summary

✅ Epic raid boss  
✅ 5 complex phases  
✅ Unique mechanics (crystals, meteors)  
✅ Enrage timer  
✅ Exclusive loot  
✅ Scaled massive HP  

---

**[→ Next Lesson: PROJECT Tower Challenge](lesson-19-projeto-tower.md)**

[← Previous Lesson](lesson-17-projeto-guild-instance.md) | [Back to Module](README.md)
