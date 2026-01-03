# Lesson 08: Checkpoint and Progress System

## 🎯 Lesson Objective

Create advanced checkpoint systems that allow saving progress, resuming where left off and managing multiple save points.

**Estimated duration:** 2 hours  
**Level:** Advanced

---

## 📖 Why Checkpoints Are Important?

### Without Checkpoints:

```
Player enters dungeon
    ↓
Plays for 45 minutes
    ↓
Reaches floor 8/10
    ↓
Needs to leave (real life)
    ↓
Loses ALL progress ❌
    ↓
Frustration!
```

### With Checkpoints:

```
Player enters dungeon
    ↓
Plays for 45 minutes
    ↓
Reaches floor 8/10
    ↓
Automatic checkpoint saves
    ↓
Can exit safely ✅
    ↓
Returns: starts from floor 8!
```

---

## 💡 Checkpoint Types

### 1. **Automatic Checkpoint**

Automatic save at key points:
- Complete phase
- Defeat boss
- Reach new floor

### 2. **Manual Checkpoint**

Player needs to interact:
- Talk to NPC
- Activate save crystal
- Use specific item

### 3. **Temporary Checkpoint**

Saves only until exit:
- Progress in current session
- Resets on completion
- Useful for long dungeons

### 4. **Permanent Checkpoint**

Saves on character:
- Progress between days
- Permanent unlocks
- Campaign progress

---

## 🎨 Basic Checkpoint System

```javascript
//═══════════════════════════════════════════════════════════
// CHECKPOINT SYSTEM - BASIC
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	CheckpointSystem#basic	FAKE_NPC,{
end;

OnInstanceInit:
	// Check if player had saved checkpoint
	.@checkpoint = #dungeon_checkpoint;
	
	if (.@checkpoint > 0) {
		// Has checkpoint! Restore
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "Progress restored! Checkpoint: " + .@checkpoint, bc_map | bc_blue;
		
		// Teleport to checkpoint
		switch (.@checkpoint) {
			case 1:
				// Checkpoint 1: Floor 3
				warp .@map$, 50, 50;
				setinstancevar("current_floor", 3);
				break;
				
			case 2:
				// Checkpoint 2: Floor 6
				warp .@map$, 100, 100;
				setinstancevar("current_floor", 6);
				break;
				
			case 3:
				// Checkpoint 3: Floor 9
				warp .@map$, 150, 150;
				setinstancevar("current_floor", 9);
				break;
		}
		
		// Restore progress
		donpcevent instance_npcname("CheckpointSystem#basic") + "::OnRestore" + .@checkpoint;
	}
	else {
		// No checkpoint, start from zero
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "New dungeon! Starting from floor 1...", bc_map | bc_blue;
		
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// FLOOR 1-3 (Until Checkpoint 1)
// ────────────────────────────────────

OnFloor1:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== FLOOR 1 ===", bc_map;
	
	// Spawn monsters...
	monster .@map$, 0, 0, "Monster 1", 1002, 10,
	        instance_npcname("CheckpointSystem#basic") + "::OnFloor1Clear";
	
	.floor1_count = 10;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Floor 1 complete! Next...", bc_map;
	
	setinstancevar("current_floor", 2);
	
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor2";
	end;

OnFloor2:
	// Similar to Floor1...
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== FLOOR 2 ===", bc_map;
	
	monster .@map$, 0, 0, "Monster 2", 1113, 10,
	        instance_npcname("CheckpointSystem#basic") + "::OnFloor2Clear";
	
	.floor2_count = 10;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Floor 2 complete! Next...", bc_map;
	
	setinstancevar("current_floor", 3);
	
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor3";
	end;

OnFloor3:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== FLOOR 3 - CHECKPOINT ===", bc_map | bc_cyan;
	
	monster .@map$, 0, 0, "Mini Boss 1", 1046, 1,
	        instance_npcname("CheckpointSystem#basic") + "::OnCheckpoint1";
	
	end;

// ────────────────────────────────────
// CHECKPOINT 1 REACHED!
// ────────────────────────────────────

OnCheckpoint1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== CHECKPOINT 1 REACHED! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Progress saved! You can exit safely.", bc_map | bc_green;
	
	// SAVE CHECKPOINT ON CHARACTER
	// For EVERYONE in instance
	.@count = getmapusers(.@map$);
	for (.@i = 0; .@i < .@count; .@i++) {
		attachrid(getmapusers(.@map$, .@i));
		#dungeon_checkpoint = 1;
		dispbottom "Checkpoint 1 saved!";
	}
	
	// Save in instance too
	setinstancevar("checkpoint", 1);
	
	// Give checkpoint reward
	getexp 50000, 25000;
	
	sleep 10000;
	
	// Continue to next floors...
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor4";
	end;

// ────────────────────────────────────
// RESTORE CHECKPOINT 1
// ────────────────────────────────────

OnRestore1:
	// When player returns with checkpoint 1
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Checkpoint 1 restored! Continuing from floor 4...", bc_map;
	
	// Already teleported to right place (OnInstanceInit)
	// Just continue dungeon
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor4";
	end;

// ... Floors 4-10 continue similarly ...
}

// ═══════════════════════════════════════
// CHECKPOINT NPC (CRYSTAL)
// ═══════════════════════════════════════

1@tower,50,50,4	script	Checkpoint Crystal#1	CLEAR_NPC,{
	
	mes "[Checkpoint Crystal]";
	mes "This is a save point.";
	mes " ";
	mes "Your progress is saved here!";
	next;
	
	mes "[Checkpoint Crystal]";
	mes "What do you want to do?";
	next;
	
	switch (select("Heal HP/SP:View Progress:Exit Dungeon:Continue")) {
		case 1:
			// Heal
			percentheal 100, 100;
			specialeffect2 EF_HEAL;
			mes "You were healed!";
			close;
			
		case 2:
			// View progress
			.@floor = getinstancevar("current_floor");
			.@checkpoint = getinstancevar("checkpoint");
			
			mes "[Progress]";
			mes "Current floor: " + .@floor + "/10";
			mes "Checkpoint: " + .@checkpoint + "/3";
			mes " ";
			mes "You can exit and return here!";
			close;
			
		case 3:
			// Exit
			mes "Exiting...";
			mes "Progress saved!";
			close2;
			
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			// Continue
			mes "Good luck!";
			close;
	}
}
```

---

## 🔍 Advanced System: Multiple Checkpoints

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED CHECKPOINT SYSTEM
// - Multiple points
// - Specific coordinates
// - Detailed progress
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvancedCheckpoint	FAKE_NPC,{
end;

OnInstanceInit:
	// Load player's checkpoint
	.@cp_floor = #adv_cp_floor;
	.@cp_x = #adv_cp_x;
	.@cp_y = #adv_cp_y;
	
	if (.@cp_floor > 0) {
		// Has saved checkpoint!
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "Restoring checkpoint...", bc_map | bc_blue;
		sleep 2000;
		mapannounce .@map$, "Floor " + .@cp_floor + " - Position (" + .@cp_x + ", " + .@cp_y + ")", bc_map | bc_blue;
		
		// Teleport to exact position
		warp .@map$, .@cp_x, .@cp_y;
		
		// Restore dungeon state
		setinstancevar("current_floor", .@cp_floor);
		
		// Restore what was happening
		donpcevent instance_npcname("AdvancedCheckpoint") + "::OnRestoreFloor" + .@cp_floor;
	}
	else {
		// Start from zero
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "New journey beginning...", bc_map | bc_blue;
		
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("AdvancedCheckpoint") + "::OnStartFloor1";
	}
	
	end;

// ────────────────────────────────────
// SAVE CHECKPOINT
// ────────────────────────────────────

OnSaveCheckpoint:
	// This label is called to save
	
	.@floor = getinstancevar("current_floor");
	
	// Get player's current position
	getmapxy(.@map$, .@x, .@y, UNITTYPE_PC);
	
	// Save on character
	#adv_cp_floor = .@floor;
	#adv_cp_x = .@x;
	#adv_cp_y = .@y;
	
	// Feedback
	announce "Checkpoint saved! Floor " + .@floor + " (" + .@x + ", " + .@y + ")", bc_self | bc_green;
	
	// Visual effect
	specialeffect2 EF_BLESSING;
	
	end;

// ────────────────────────────────────
// CLEAR CHECKPOINT (On completion)
// ────────────────────────────────────

OnClearCheckpoint:
	// Clear player's checkpoint
	#adv_cp_floor = 0;
	#adv_cp_x = 0;
	#adv_cp_y = 0;
	
	announce "Checkpoint cleared! Dungeon completed!", bc_self | bc_blue;
	end;
}

// ═══════════════════════════════════════
// CHECKPOINT NPCs (Auto-Save)
// ═══════════════════════════════════════

// Checkpoint zone (auto-save when passing)
1@tower,50,50,3,3	script	CP_Zone1	FAKE_NPC,{
end;

OnTouch:
	// When stepping in zone, saves automatically
	
	// Check if already saved here
	if (#adv_cp_floor >= 3) {
		// Already passed here
		end;
	}
	
	// First time in this zone!
	setinstancevar("current_floor", 3);
	
	donpcevent instance_npcname("AdvancedCheckpoint") + "::OnSaveCheckpoint";
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, strcharinfo(0) + " reached Checkpoint 1!", bc_map | bc_cyan;
	
	end;
}
```

---

## 🎯 Detailed Progress System

```javascript
//═══════════════════════════════════════════════════════════
// DETAILED PROGRESS
// Saves not only where you are, but what you've done
//═══════════════════════════════════════════════════════════

function	script	SaveDungeonProgress	{
	// Function to save complete progress
	
	// Current floor
	#dungeon_floor = getarg(0);
	
	// Progress flags (bitwise)
	// Bit 0: Killed floor 3 boss
	// Bit 1: Activated switch 1
	// Bit 2: Activated switch 2
	// Bit 3: Activated switch 3
	// Bit 4: Got treasure 1
	// etc...
	
	.@flag = getarg(1);
	#dungeon_progress = #dungeon_progress | .@flag;
	
	// Coordinates
	getmapxy(.@map$, .@x, .@y, UNITTYPE_PC);
	#dungeon_x = .@x;
	#dungeon_y = .@y;
	
	// Timestamp
	#dungeon_save_time = gettimetick(2);
	
	dispbottom "Progress saved! Floor " + #dungeon_floor;
	
	return 1;
}

function	script	LoadDungeonProgress	{
	// Function to load progress
	
	.@floor = #dungeon_floor;
	.@progress = #dungeon_progress;
	.@x = #dungeon_x;
	.@y = #dungeon_y;
	
	if (.@floor <= 0) {
		// No save
		return 0;
	}
	
	// Check how long ago
	.@time_ago = gettimetick(2) - #dungeon_save_time;
	.@days = .@time_ago / 86400;
	.@hours = (.@time_ago % 86400) / 3600;
	
	dispbottom "Last save: " + .@days + " days and " + .@hours + " hours ago";
	
	// Load progress
	dispbottom "Floor: " + .@floor + " | Position: (" + .@x + ", " + .@y + ")";
	
	// Check flags
	if (.@progress & (1 << 0)) dispbottom "✓ Floor 3 boss defeated";
	if (.@progress & (1 << 1)) dispbottom "✓ Switch 1 activated";
	if (.@progress & (1 << 2)) dispbottom "✓ Switch 2 activated";
	if (.@progress & (1 << 3)) dispbottom "✓ Switch 3 activated";
	if (.@progress & (1 << 4)) dispbottom "✓ Treasure 1 collected";
	
	return 1;
}

// Usage example:
1@tower,100,100,4	script	Progress Manager	FAKE_NPC,{
end;

OnBossKilled:
	// Floor 3 boss died
	// Save progress with flag
	callfunc("SaveDungeonProgress", 3, (1 << 0));  // Bit 0 = Boss 3
	end;

OnSwitch1:
	// Switch 1 activated
	callfunc("SaveDungeonProgress", getinstancevar("current_floor"), (1 << 1));
	end;
}
```

---

## 📊 Checkpoint Strategies Table

| Type | Frequency | Where to Save | When to Use |
|------|-----------|---------------|-------------|
| **Manual** | Player decides | Crystals/NPCs | Short dungeons |
| **Automatic** | Each phase | Invisible zones | Long dungeons |
| **Temporary** | Per session | Instance variable | Inside instance |
| **Permanent** | Between days | Char variable (#) | Long campaign |
| **Mixed** | Both | Both | Recommended! |

---

## ⚠️ Best Practices

### 1. Always Notify Player

```javascript
// ✅ GOOD:
mapannounce .@map$, "Checkpoint saved!", bc_map | bc_green;
specialeffect2 EF_BLESSING;
dispbottom "You can exit safely now!";
```

### 2. Give Option to Restart

```javascript
// Menu on return
mes "You have a checkpoint on floor 5.";
next;
switch (select("Continue from checkpoint:Restart from zero")) {
	case 1:
		// Load
		break;
	case 2:
		// Clear and restart
		#dungeon_checkpoint = 0;
		break;
}
```

### 3. Clear Checkpoint on Completion

```javascript
OnDungeonComplete:
	// Clear checkpoint
	#dungeon_checkpoint = 0;
	#dungeon_floor = 0;
	
	announce "Dungeon complete! Checkpoint cleared.", bc_self;
	end;
```

### 4. Checkpoint Timeout

```javascript
// Checkpoint expires in 24h
.@save_time = #dungeon_save_time;
.@now = gettimetick(2);

if ((.@now - .@save_time) > 86400) {
	// More than 24h, checkpoint expired
	mes "Your checkpoint expired (24h).";
	mes "Starting from zero!";
	
	#dungeon_checkpoint = 0;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Checkpoint types (auto, manual, temp, permanent)  
✅ Basic checkpoint system  
✅ Progress restoration  
✅ Multiple checkpoints  
✅ Save specific coordinates  
✅ Detailed progress with flags  
✅ Auto-save zones  
✅ Checkpoint best practices  
✅ Timeout and expiration  

---

## 🔜 Next Lesson

In the next lesson: **Wave System** - progressive monster waves!

---

**[→ Next Lesson: Wave System](lesson-09-sistema-waves.md)**

[← Previous Lesson](lesson-07-instance-npcs.md) | [Back to Module](README.md)
