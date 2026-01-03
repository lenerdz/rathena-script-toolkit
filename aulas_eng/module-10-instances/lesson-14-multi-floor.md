# Lesson 14: Multi-Floor Dungeons

## 🎯 Lesson Objective

Create complex dungeons with multiple floors, vertical progression, warps between floors, and save between floors.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Are Multi-Floor Dungeons?

**Multi-Floor Dungeon** = Dungeon with multiple connected floors, each with unique challenges.

### Typical Structure:

```
Entrance
  ↓
Floor 1 (Easy)
  ↓
Floor 2 (Medium)
  ↓
Floor 3 (Hard)
  ↓
...
  ↓
Floor 10 (Final Boss)
```

---

## 💡 Types of Progression

### 1. **Linear**
```
F1 → F2 → F3 → F4 → Boss
(always the same order)
```

### 2. **Branched**
```
     ┌─ F2a ─┐
F1 ──┤       ├─ F4
     └─ F2b ─┘
(different choices)
```

### 3. **Tower**
```
F100
 ...
F50
 ...
F10
 ...
F1
(climb vertically)
```

### 4. **Central Hub**
```
    F2  F3  F4
     \  |  /
       F1 (Hub)
     /  |  \
    F5  F6  F7
(multiple paths)
```

---

## 🎨 Basic Multi-Floor System

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-FLOOR DUNGEON - 10 FLOORS
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	FloorController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Initialize
	setinstancevar("current_floor", 1);
	setinstancevar("total_floors", 10);
	
	mapannounce .@map$, "=== 10-FLOOR TOWER ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Defeat all monsters to advance!", bc_map | bc_blue;
	
	sleep 3000;
	
	// Start Floor 1
	donpcevent instance_npcname("FloorController") + "::OnFloor1";
	
	end;

// ────────────────────────────────────
// FLOOR 1
// ────────────────────────────────────

OnFloor1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   FLOOR 1/10      ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	// Spawn floor 1 monsters
	monster .@map$, 0, 0, "Poring", 1002, 10,
	        instance_npcname("FloorController") + "::OnFloor1Clear";
	
	.floor1_count = 10;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	// Floor 1 complete!
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "FLOOR 1 COMPLETE!", bc_map | bc_green;
	
	// Update current floor
	setinstancevar("current_floor", 2);
	
	// Open portal to next floor
	enablenpc instance_npcname("Portal_Floor2");
	
	mapannounce .@map$, "Portal to Floor 2 opened!", bc_map | bc_cyan;
	
	end;

// ────────────────────────────────────
// FLOOR 2
// ────────────────────────────────────

OnFloor2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   FLOOR 2/10      ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	monster .@map$, 0, 0, "Drops", 1113, 15,
	        instance_npcname("FloorController") + "::OnFloor2Clear";
	
	.floor2_count = 15;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "FLOOR 2 COMPLETE!", bc_map | bc_green;
	
	setinstancevar("current_floor", 3);
	enablenpc instance_npcname("Portal_Floor3");
	
	mapannounce .@map$, "Portal to Floor 3 opened!", bc_map | bc_cyan;
	
	end;

// ... Floors 3-9 follow the same pattern ...

// ────────────────────────────────────
// FLOOR 10 (FINAL)
// ────────────────────────────────────

OnFloor10:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   FLOOR 10 - FINAL!    ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 3000;
	
	// Final boss
	monster .@map$, 100, 100, "Tower Lord", 1039, 1,
	        instance_npcname("FloorController") + "::OnBossFinal";
	
	end;

OnBossFinal:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  TOWER COMPLETE!       ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Give rewards
	getexp 1000000, 500000;
	getitem 512, 1000;
	
	// Close
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// PORTALS BETWEEN FLOORS
// ═══════════════════════════════════════

1@tower,50,50,0	script	Portal_Floor2	WARPNPC,2,2,{
end;

OnTouch:
	// Teleport to floor 2 area
	warp instance_mapname("1@tower"), 100, 100;
	
	// Start floor 2
	donpcevent instance_npcname("FloorController") + "::OnFloor2";
	
	// Disable this portal
	disablenpc instance_npcname("Portal_Floor2");
	
	end;

OnInstanceInit:
	// Disable at start
	disablenpc instance_npcname("Portal_Floor2");
	end;
}

1@tower,60,60,0	duplicate(Portal_Floor2)	Portal_Floor3	WARPNPC,2,2
// ... Other portals duplicated ...
```

---

## 🔥 Advanced System with Save Between Floors

```javascript
//═══════════════════════════════════════════════════════════
// TOWER WITH SAVE BETWEEN FLOORS
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	SaveFloorController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Check if player has save
	.@saved_floor = #tower_saved_floor;
	
	if (.@saved_floor > 0) {
		// Has save! Ask if wants to continue
		mapannounce .@map$, "Save detected! Floor " + .@saved_floor, bc_map | bc_blue;
		
		// Teleport to saved floor
		// (Implement choice NPC)
		
		setinstancevar("current_floor", .@saved_floor);
		donpcevent instance_npcname("SaveFloorController") + "::OnFloor" + .@saved_floor;
	}
	else {
		// No save, start from floor 1
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("SaveFloorController") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// FLOOR WITH AUTO-SAVE
// ────────────────────────────────────

OnFloor5:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_cyan;
	mapannounce .@map$, "║  FLOOR 5 - SAVE!  ║", bc_map | bc_cyan;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_cyan;
	
	// AUTO-SAVE
	#tower_saved_floor = 5;
	
	sleep 2000;
	mapannounce .@map$, "Progress saved automatically!", bc_map | bc_green;
	
	// Continue normally
	monster .@map$, 0, 0, "Floor 5 Monster", 1031, 20,
	        instance_npcname("SaveFloorController") + "::OnFloor5Clear";
	
	.floor5_count = 20;
	end;

OnFloor5Clear:
	.floor5_count--;
	if (.floor5_count > 0) end;
	
	// Clear (optional: can keep save until complete all)
	// #tower_saved_floor = 0;
	
	// Next floor...
	end;
}

// ═══════════════════════════════════════
// CHECKPOINT NPC
// ═══════════════════════════════════════

1@tower,50,100,4	script	Floor Checkpoint	4_F_TELEPORTER	{
	mes "[Checkpoint]";
	mes "Current floor: " + getinstancevar("current_floor");
	mes " ";
	mes "Your save: Floor " + #tower_saved_floor;
	next;
	
	mes "[Checkpoint]";
	mes "Do you want to:";
	next;
	
	switch (select("Save here:Return to start:Exit")) {
		case 1:
			// Save
			#tower_saved_floor = getinstancevar("current_floor");
			mes "Saved on floor " + #tower_saved_floor + "!";
			close;
			
		case 2:
			// Return to floor 1
			mes "Returning...";
			close2;
			warp instance_mapname("1@tower"), 50, 50;
			donpcevent instance_npcname("SaveFloorController") + "::OnFloor1";
			end;
			
		case 3:
			// Exit
			mes "Exiting... Progress saved!";
			close2;
			warp "SavePoint", 0, 0;
			end;
	}
}
```

---

## 🏗️ Non-Linear Progression System

```javascript
//═══════════════════════════════════════════════════════════
// DUNGEON WITH CHOICES
//═══════════════════════════════════════════════════════════

1@tower,50,50,4	script	Path Choice	4_M_ORIENT01	{
	mes "[Guardian]";
	mes "You completed Floor 1!";
	mes " ";
	mes "Now choose your path:";
	next;
	
	mes "[Guardian]";
	mes "^FF0000Path of Strength^000000";
	mes "  - Many monsters";
	mes "  - Reward: Equipment";
	mes " ";
	mes "^0000FFPath of Wisdom^000000";
	mes "  - Puzzles and challenges";
	mes "  - Reward: EXP";
	mes " ";
	mes "^00FF00Path of Balance^000000";
	mes "  - Balanced";
	mes "  - Reward: Mixed";
	next;
	
	.@choice = select("Path of Strength:Path of Wisdom:Path of Balance");
	
	// Save choice
	setinstancevar("path_chosen", .@choice);
	
	mes "[Guardian]";
	
	switch (.@choice) {
		case 1:
			mes "Path of Strength chosen!";
			mes "Prepare for battle!";
			close2;
			warp instance_mapname("1@tower"), 100, 100;  // Combat area
			donpcevent instance_npcname("FloorController") + "::OnPathStrength";
			break;
			
		case 2:
			mes "Path of Wisdom chosen!";
			mes "Use your intelligence!";
			close2;
			warp instance_mapname("1@tower"), 150, 100;  // Puzzle area
			donpcevent instance_npcname("FloorController") + "::OnPathWisdom";
			break;
			
		case 3:
			mes "Path of Balance chosen!";
			mes "Good luck!";
			close2;
			warp instance_mapname("1@tower"), 200, 100;  // Mixed area
			donpcevent instance_npcname("FloorController") + "::OnPathBalance";
			break;
	}
	
	end;
}
```

---

## 🗺️ Map Layout by Floor

```javascript
//═══════════════════════════════════════════════════════════
// EACH FLOOR IN A DIFFERENT COORDINATE OF THE SAME MAP
//═══════════════════════════════════════════════════════════

// Floor 1: Coordinates (50, 50)
// Floor 2: Coordinates (150, 50)
// Floor 3: Coordinates (50, 150)
// Floor 4: Coordinates (150, 150)
// etc...

1@tower,1,1,0	script	LayoutController	FAKE_NPC,{
end;

// Teleport to specific floor area
function	TeleportToFloor	{
	.@floor = getarg(0);
	.@map$ = instance_mapname("1@tower");
	
	switch (.@floor) {
		case 1:
			warp .@map$, 50, 50;
			break;
		case 2:
			warp .@map$, 150, 50;
			break;
		case 3:
			warp .@map$, 50, 150;
			break;
		case 4:
			warp .@map$, 150, 150;
			break;
		case 5:
			warp .@map$, 250, 50;
			break;
		// ... etc
	}
}

OnFloorComplete:
	// When completing floor, teleport to next
	.@current = getinstancevar("current_floor");
	.@next = .@current + 1;
	
	setinstancevar("current_floor", .@next);
	
	// Teleport everyone
	.@map$ = instance_mapname("1@tower");
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Teleport each player
		if (attachrid(getcharid(3, strcharinfo(0)))) {
			callfunc("TeleportToFloor", .@next);
		}
	}
	
	// Start next floor
	donpcevent instance_npcname("LayoutController") + "::OnFloor" + .@next;
	
	end;
}
```

---

## 📊 Progression Diagram

```
ENTRANCE
   ↓
┌─────────┐
│ Floor 1 │ (Tutorial)
└────┬────┘
     ↓
┌─────────┐
│ Floor 2 │ (Easy)
└────┬────┘
     ↓
┌─────────┐
│ Floor 3 │ (Checkpoint - SAVE)
└────┬────┘
     ├─────────┐
     ↓         ↓
┌─────────┐ ┌─────────┐
│ 4a Force│ │4b Wisdom│ (Choice)
└────┬────┘ └────┬────┘
     └──────┬────┘
            ↓
       ┌─────────┐
       │ Floor 5 │ (Reunion)
       └────┬────┘
            ↓
       ┌─────────┐
       │Floor 6-9│ (Progression)
       └────┬────┘
            ↓
       ┌─────────┐
       │Floor 10 │ (FINAL BOSS)
       └─────────┘
```

---

## 📚 Lesson Summary

You learned:

✅ Basic multi-floor dungeons  
✅ Linear floor-by-floor progression  
✅ Portals between floors  
✅ Save system between floors  
✅ Checkpoints on specific floors  
✅ Non-linear progression (choices)  
✅ Map layout by coordinates  
✅ Auto-save at checkpoints  

---

## 🔜 Next Lesson

In the next lesson: **PROJECT: Complete Solo Dungeon** - first practical project!

---

**[→ Next Lesson: PROJECT Solo Dungeon](lesson-15-projeto-solo-dungeon.md)**

[← Previous Lesson](lesson-13-difficulty-scaling.md) | [Back to Module](README.md)
