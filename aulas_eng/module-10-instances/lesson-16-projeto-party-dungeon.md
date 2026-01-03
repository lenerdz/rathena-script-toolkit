# Lesson 16: PROJECT - Party Dungeon

## 🎯 Project Objective

Create a cooperative dungeon for groups of 3-12 players with teamwork mechanics.

**Estimated Duration:** 3 hours  
**Level:** Practical Project  
**Complexity:** ⭐⭐⭐⭐⭐

---

## 📖 Specifications

### **Name:** "Dragon's Lair"

**Features:**
- Party of 3-12 players
- Cooperative mechanics
- Boss with phases
- Roles (Tank/DPS/Support)
- Shared loot
- Party size scaling
- Time limit: 1 hour

---

## 🎨 Complete Code

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: DRAGON'S LAIR - PARTY DUNGEON
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Dragon's Lair	4_M_DRGMASTER	{
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0) {
		mes "[Dragon Master]";
		mes "^FF0000You need to be in a party!^000000";
		close;
	}
	
	// Leader only
	if (getpartyleader(.@party_id, 2) != getcharid(0)) {
		mes "[Dragon Master]";
		mes "Only the ^0000FFleader^000000 can create!";
		close;
	}
	
	mes "[Dragon Master]";
	mes "Welcome to Dragon's Lair!";
	mes "Cooperative dungeon for 3-12 players.";
	next;
	
	// Check party
	if (!instance_check_party(.@party_id, 3, 99, 150)) {
		mes "[Dragon Master]";
		mes "^FF0000Requirements:^000000";
		mes "- Minimum 3 members";
		mes "- Level 99-150";
		mes "- All on same map";
		close;
	}
	
	mes "[Dragon Master]";
	mes "Party OK!";
	mes "Members: " + getpartymember(.@party_id, 0);
	next;
	
	mes "[Dragon Master]";
	mes "Create dungeon?";
	next;
	
	if (select("Yes!:No") == 2) close;
	
	// Create
	.@id = instance_create("Dragon's Lair", .@party_id);
	
	if (.@id < 0) {
		mes "Error!";
		close;
	}
	
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(3600, 300, .@id);
	
	// Save party size for scaling
	setinstancevar("party_size", getpartymember(.@party_id, 0), .@id);
	setinstancevar("start_time", gettimetick(2), .@id);
	
	mes "Created! Everyone can enter!";
	
	announce "Dragon's Lair created! Enter now!", bc_party | bc_blue;
	
	close2;
	instance_enter("1@tower");
	end;
}

// ═══════════════════════════════════════
// CONTROLLER
// ═══════════════════════════════════════

1@tower,1,1,0	script	DragonController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	mapannounce .@map$, "=== DRAGON'S LAIR ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Party: " + .@party_size + " players", bc_map | bc_cyan;
	sleep 2000;
	mapannounce .@map$, "Work together!", bc_map | bc_blue;
	
	sleep 5000;
	
	// PHASE 1: Clear area
	donpcevent instance_npcname("DragonController") + "::OnPhase1";
	
	end;

// ────────────────────────────────────
// PHASE 1: CLEANUP
// ────────────────────────────────────

OnPhase1:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	mapannounce .@map$, "PHASE 1: Eliminate the guards!", bc_map | bc_yellow;
	
	// Scaling: 10 per player
	.@count = 10 * .@party_size;
	
	monster .@map$, 0, 0, "Dragon Guard", 1046, .@count,
	        instance_npcname("DragonController") + "::OnPhase1Clear";
	
	.phase1_count = .@count;
	end;

OnPhase1Clear:
	.phase1_count--;
	if (.phase1_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "PHASE 1 complete!", bc_map | bc_green;
	
	sleep 5000;
	
	// PHASE 2: Cooperative puzzle
	donpcevent instance_npcname("DragonController") + "::OnPhase2";
	
	end;

// ────────────────────────────────────
// PHASE 2: 4 SWITCHES PUZZLE
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "PHASE 2: Activate 4 switches SIMULTANEOUSLY!", bc_map | bc_yellow;
	sleep 2000;
	mapannounce .@map$, "You have 10 seconds after the first!", bc_map | bc_red;
	
	// Enable switches
	enablenpc instance_npcname("Switch1#dragon");
	enablenpc instance_npcname("Switch2#dragon");
	enablenpc instance_npcname("Switch3#dragon");
	enablenpc instance_npcname("Switch4#dragon");
	
	setinstancevar("switches_activated", 0);
	setinstancevar("first_switch_time", 0);
	
	end;

OnSwitchActivated:
	.@switches = getinstancevar("switches_activated") + 1;
	setinstancevar("switches_activated", .@switches);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch " + .@switches + "/4 activated!", bc_map | bc_cyan;
	
	// First switch?
	if (.@switches == 1) {
		setinstancevar("first_switch_time", gettimetick(2));
		
		// 10 second timer
		sleep 10000;
		
		if (getinstancevar("switches_activated") < 4) {
			// Failed!
			mapannounce .@map$, "Time ran out! Resetting...", bc_map | bc_red;
			
			// Reset
			setinstancevar("switches_activated", 0);
			setinstancevar("first_switch_time", 0);
			
			// Disable and re-enable switches
			disablenpc instance_npcname("Switch1#dragon");
			disablenpc instance_npcname("Switch2#dragon");
			disablenpc instance_npcname("Switch3#dragon");
			disablenpc instance_npcname("Switch4#dragon");
			
			sleep 3000;
			
			enablenpc instance_npcname("Switch1#dragon");
			enablenpc instance_npcname("Switch2#dragon");
			enablenpc instance_npcname("Switch3#dragon");
			enablenpc instance_npcname("Switch4#dragon");
		}
	}
	
	// All activated?
	if (.@switches >= 4) {
		mapannounce .@map$, "PUZZLE SOLVED!", bc_map | bc_green;
		
		sleep 5000;
		
		// Boss fight
		donpcevent instance_npcname("DragonController") + "::OnBossFight";
	}
	
	end;

// ────────────────────────────────────
// PHASE 3: BOSS FIGHT
// ────────────────────────────────────

OnBossFight:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   THE DRAGON AWAKENS!  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 5000;
	
	// Spawn dragon
	.@boss_gid = monster(.@map$, 100, 100, "Ancient Dragon", 1039, 1,
	                     instance_npcname("DragonController") + "::OnBossDead");
	
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	
	// Scale HP by party size
	.@party_size = getinstancevar("party_size");
	.@base_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@scaled_hp = .@base_hp * (100 + (.@party_size - 1) * 30) / 100;
	
	setunitdata .@boss_gid, UMOB_MAXHP, .@scaled_hp;
	setunitdata .@boss_gid, UMOB_HP, .@scaled_hp;
	
	// Start monitoring
	initnpctimer;
	
	end;

// Monitor boss HP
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
	
	// Boss phases
	if (.@hp_pct <= 75 && .@phase == 1) {
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase2";
	}
	else if (.@hp_pct <= 50 && .@phase == 2) {
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase3";
	}
	else if (.@hp_pct <= 25 && .@phase == 3) {
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase4";
	}
	
	initnpctimer;
	end;

OnBossPhase2:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: FOOLISH MORTALS!", bc_map | bc_red;
	
	// Spawn minions
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Whelp", 1002, 5 * .@party_size;
	
	end;

OnBossPhase3:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: FEEL MY WRATH!", bc_map | bc_red;
	
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Drake", 1031, 5 * .@party_size;
	
	end;

OnBossPhase4:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: THIS ISN'T OVER!", bc_map | bc_red;
	
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Dragon Elite", 1046, 10 * .@party_size;
	
	end;

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	killmonster .@map$, "All";
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "   DRAGON DEFEATED!    ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calculate time
	.@time = gettimetick(2) - getinstancevar("start_time");
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	sleep 2000;
	mapannounce .@map$, "Time: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Rewards for EVERYONE
	.@party_size = getinstancevar("party_size");
	.@base_exp = 500000;
	
	// Bonus per party size
	.@exp_per_player = .@base_exp + ((.@party_size - 1) * 50000);
	
	sleep 3000;
	mapannounce .@map$, "Distributing rewards...", bc_map | bc_green;
	
	// Give to everyone on map
	getexp .@exp_per_player, .@exp_per_player / 2;
	getitem 512, 500;
	getitem 607, 50;
	
	// Close
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// SWITCHES (4 NPCS)
// ═══════════════════════════════════════

1@tower,80,80,4	script	Switch1#dragon	CLEAR_NPC,{
	mes "Switch 1 activated!";
	close2;
	
	disablenpc instance_npcname("Switch1#dragon");
	donpcevent instance_npcname("DragonController") + "::OnSwitchActivated";
	end;

OnInstanceInit:
	disablenpc instance_npcname("Switch1#dragon");
	end;
}

1@tower,120,80,4	duplicate(Switch1#dragon)	Switch2#dragon	CLEAR_NPC
1@tower,80,120,4	duplicate(Switch1#dragon)	Switch3#dragon	CLEAR_NPC
1@tower,120,120,4	duplicate(Switch1#dragon)	Switch4#dragon	CLEAR_NPC
```

---

## 📚 Summary

✅ Party dungeon 3-12 players  
✅ Party size scaling  
✅ Cooperative mechanics  
✅ Teamwork puzzle  
✅ Boss with 4 phases  
✅ Scalable minions  
✅ Shared rewards  

---

**[→ Next Lesson: PROJECT Guild Instance](lesson-17-projeto-guild-instance.md)**

[← Previous Lesson](lesson-15-projeto-solo-dungeon.md) | [Back to Module](README.md)
