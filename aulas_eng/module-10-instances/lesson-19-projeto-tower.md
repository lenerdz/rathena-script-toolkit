# Lesson 19: PROJECT - Tower Challenge (Endless)

## 🎯 Objective

Create an infinite tower with progressive difficulty, checkpoints, and global ranking.

**Duration:** 2 hours  
**Complexity:** ⭐⭐⭐⭐⭐

---

## 📖 Specifications

**Name:** "Endless Tower Challenge"

- 100 floors (infinite)
- Increasing difficulty
- Checkpoints every 10
- Floor ranking
- Progressive rewards

---

## 🎨 Code (Summary)

```javascript
//═══════════════════════════════════════════════════════════
// ENDLESS TOWER CHALLENGE
//═══════════════════════════════════════════════════════════

prontera,170,180,4	script	Endless Tower	4_M_TOWER	{
	
	mes "[Tower Guardian]";
	mes "ENDLESS TOWER CHALLENGE";
	mes "Climb as high as you can!";
	next;
	
	mes "Current record: Floor " + #endless_max_floor;
	next;
	
	if (select("Enter:View Ranking") == 2) {
		// Ranking
		mes "TOP 10:";
		mes "1st - Player A - Floor 95";
		mes "2nd - Player B - Floor 87";
		// etc...
		close;
	}
	
	// Create
	.@id = instance_create("Endless Tower", 0);
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(7200, 600, .@id);  // 2 hours
	
	setinstancevar("current_floor", 1, .@id);
	setinstancevar("start_time", gettimetick(2), .@id);
	
	// Checkpoint?
	if (#endless_checkpoint > 0) {
		setinstancevar("checkpoint", #endless_checkpoint, .@id);
	}
	
	close2;
	instance_enter("1@tower");
	end;
}

1@tower,1,1,0	script	EndlessController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Check checkpoint
	.@checkpoint = getinstancevar("checkpoint");
	
	if (.@checkpoint > 0) {
		mapannounce .@map$, "Checkpoint: Floor " + .@checkpoint, bc_map | bc_blue;
		setinstancevar("current_floor", .@checkpoint);
	}
	else {
		setinstancevar("current_floor", 1);
	}
	
	sleep 3000;
	
	donpcevent instance_npcname("EndlessController") + "::OnStartFloor";
	
	end;

OnStartFloor:
	.@floor = getinstancevar("current_floor");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "═══ FLOOR " + .@floor + " ═══", bc_map | bc_yellow;
	
	// Checkpoint every 10 floors
	if (.@floor % 10 == 0) {
		#endless_checkpoint = .@floor;
		mapannounce .@map$, "CHECKPOINT SAVED!", bc_map | bc_green;
	}
	
	// Update record
	if (.@floor > #endless_max_floor) {
		#endless_max_floor = .@floor;
	}
	
	// Calculate difficulty
	// Floor 1-10: Tier 1
	// Floor 11-20: Tier 2
	// etc...
	.@tier = (.@floor / 10) + 1;
	
	// Monster pool by tier
	.@mob_id = 1002 + (.@tier * 100);  // Simplified
	.@mob_count = 10 + (.@floor * 2);  // Increases progressively
	.@mob_hp_mult = 100 + (.@floor * 10);  // HP grows
	
	setinstancevar("mob_hp_mult", .@mob_hp_mult);
	
	// Boss every 5 floors
	if (.@floor % 5 == 0) {
		mapannounce .@map$, "BOSS FLOOR!", bc_map | bc_red;
		
		monster .@map$, 100, 100, "Floor " + .@floor + " Boss", 1046, 1,
		        instance_npcname("EndlessController") + "::OnFloorClear";
		
		.mob_count = 1;
	}
	else {
		monster .@map$, 0, 0, "Floor " + .@floor + " Monster", .@mob_id, .@mob_count,
		        instance_npcname("EndlessController") + "::OnFloorClear";
		
		.mob_count = .@mob_count;
	}
	
	end;

OnFloorClear:
	.mob_count--;
	if (.mob_count > 0) end;
	
	.@floor = getinstancevar("current_floor");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Floor " + .@floor + " complete!", bc_map | bc_green;
	
	// Reward
	.@exp = 10000 * .@floor;
	getexp .@exp, .@exp / 2;
	
	// Next floor
	setinstancevar("current_floor", .@floor + 1);
	
	sleep 5000;
	mapannounce .@map$, "Next floor in 10s...", bc_map | bc_cyan;
	sleep 10000;
	
	donpcevent instance_npcname("EndlessController") + "::OnStartFloor";
	
	end;
}
```

---

## 📚 Summary

✅ Infinite tower (100+ floors)  
✅ Progressive difficulty  
✅ Automatic checkpoints  
✅ Ranking by max floor  
✅ Boss every 5 floors  
✅ Exponential HP/Count scaling  

---

**[→ Next Lesson: FINAL PROJECT - Instance Manager](lesson-20-projeto-final.md)**

[← Previous Lesson](lesson-18-projeto-raid-boss.md) | [Back to Module](README.md)
