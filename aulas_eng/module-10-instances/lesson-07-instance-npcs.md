# Lesson 07: Instance NPCs and Maps

## 🎯 Lesson Objective

Understand how NPCs work inside instances, how to reference them correctly and manage communication between instanced NPCs.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Intermediate-Advanced

---

## 📖 The Problem: NPCs in Instances

### Normal Situation (Shared Map):

```
Map: prontera

NPC: "VendorNPC"
    ↓
1 single NPC
    ↓
All players interact with the SAME one
```

### Situation with Instances:

```
Instance #1234: prontera#1234
    NPC: "VendorNPC#1234" (copy)
    
Instance #5678: prontera#5678
    NPC: "VendorNPC#5678" (another copy)
    
Each instance has its OWN NPC COPY!
```

**Problem:** How to call the correct NPC?

---

## 💡 Essential Commands

### 1. `instance_npcname()`

**Gets the NPC name inside current instance**

```javascript
instance_npcname("BaseName");
```

**What it does:**
- Gets NPC base name
- Adds instance suffix (#123)
- Returns complete instanced name

**Example:**

```javascript
// You want to call "Controller"
// But in instance it's "Controller#1234"

// ❌ WRONG:
donpcevent "Controller::OnStart";  // Won't find!

// ✅ CORRECT:
.@npc$ = instance_npcname("Controller");
donpcevent .@npc$ + "::OnStart";  // Finds! "Controller#1234::OnStart"
```

### 2. `instance_mapname()`

**Gets the instanced map name**

```javascript
instance_mapname("BaseMap");
```

**What it does:**
- Gets base map name
- Adds instance suffix
- Returns complete instanced name

**Example:**

```javascript
// Base map: "1@tower"
// Instanced: "1@tower#1234"

// ❌ WRONG:
mapannounce "1@tower", "Hello!", bc_map;  // Goes to wrong map!

// ✅ CORRECT:
.@map$ = instance_mapname("1@tower");
mapannounce .@map$, "Hello!", bc_map;  // "1@tower#1234"
```

---

## 🎨 Typical NPC Structure in Instances

### Recommended Pattern:

```javascript
//═══════════════════════════════════════════════════════════
// NPC OUTSIDE INSTANCE (Entry NPC)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dungeon Entrance	4_M_KNIGHT_SILVER	{
	// This NPC is NOT instanced
	// It CREATES instances
	
	mes "[Entrance]";
	mes "Want to create a dungeon?";
	next;
	
	// Create instance
	.@id = instance_create("My Dungeon", 0);
	instance_attachmap("1@tower", .@id);
	
	// Enter
	instance_enter("1@tower");
	end;
}

//═══════════════════════════════════════════════════════════
// NPCs INSIDE INSTANCE (Controllers, Guards, etc)
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// INVISIBLE NPC (Controller)
// ────────────────────────────────────

1@tower,1,1,0	script	DungeonController	FAKE_NPC,{
	// Hidden NPC that manages dungeon
	// FAKE_NPC = sprite -1 (invisible)
	
end;

OnInstanceInit:
	// Executed when instance is created
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Welcome to dungeon!", bc_map;
	
	// Spawn monsters
	monster .@map$, 0, 0, "Poring", 1002, 10,
	        instance_npcname("DungeonController") + "::OnMonsterKilled";
	
	.monster_count = 10;
	end;

OnMonsterKilled:
	.monster_count--;
	
	if (.monster_count <= 0) {
		// All dead!
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "All monsters defeated!", bc_map;
		
		// Spawn boss
		donpcevent instance_npcname("DungeonController") + "::OnSpawnBoss";
	}
	end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss appeared!", bc_map;
	
	monster .@map$, 100, 100, "Boss", 1046, 1,
	        instance_npcname("DungeonController") + "::OnBossKilled";
	end;

OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss defeated! Congratulations!", bc_map;
	
	// Give reward
	// (reward code)
	
	// Close in 30 seconds
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	end;
}

// ────────────────────────────────────
// VISIBLE NPC (Guard, Vendor, etc)
// ────────────────────────────────────

1@tower,50,50,4	script	Tower Guard	4_M_ROGUE	{
	// Visible NPC inside dungeon
	
	mes "[Guard]";
	mes "This is your private dungeon!";
	mes " ";
	mes "Only you (or your group) is here.";
	next;
	
	mes "[Guard]";
	mes "What do you want?";
	next;
	
	switch (select("Heal HP/SP:View Progress:Exit:Cancel")) {
		case 1:
			percentheal 100, 100;
			mes "Recovered!";
			close;
			
		case 2:
			.@kills = getinstancevar("monster_kills");
			mes "Monsters killed: " + .@kills;
			close;
			
		case 3:
			mes "Exiting...";
			close2;
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			close;
	}
}

// ────────────────────────────────────
// PORTAL/EXIT NPC
// ────────────────────────────────────

1@tower,100,100,0	script	Exit Portal	WARPNPC,2,2,{
	// Portal to exit instance
	
	mes "[Portal]";
	mes "Want to exit dungeon?";
	next;
	
	if (select("Yes:No") == 1) {
		warp "SavePoint", 0, 0;
	}
	close;
}
```

---

## 🔍 Communication Between Instanced NPCs

### Scenario: NPC A needs to talk to NPC B

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE: SWITCH SYSTEM
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// SWITCH 1
// ────────────────────────────────────

1@tower,50,50,4	script	Switch1	CLEAR_NPC,{
	mes "You activated Switch 1!";
	close2;
	
	// Notify controller
	donpcevent instance_npcname("SwitchController") + "::OnSwitch1";
	end;
}

// ────────────────────────────────────
// SWITCH 2
// ────────────────────────────────────

1@tower,60,60,4	script	Switch2	CLEAR_NPC,{
	mes "You activated Switch 2!";
	close2;
	
	// Notify controller
	donpcevent instance_npcname("SwitchController") + "::OnSwitch2";
	end;
}

// ────────────────────────────────────
// SWITCH 3
// ────────────────────────────────────

1@tower,70,70,4	script	Switch3	CLEAR_NPC,{
	mes "You activated Switch 3!";
	close2;
	
	// Notify controller
	donpcevent instance_npcname("SwitchController") + "::OnSwitch3";
	end;
}

// ────────────────────────────────────
// CONTROLLER (Manages switches)
// ────────────────────────────────────

1@tower,1,1,0	script	SwitchController	FAKE_NPC,{
end;

OnInstanceInit:
	// Initialize counter
	setinstancevar("switches_activated", 0);
	end;

OnSwitch1:
	// Switch 1 activated!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 1 activated! (" + .@count + "/3)", bc_map;
	
	// Check if all activated
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnSwitch2:
	// Switch 2 activated!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 2 activated! (" + .@count + "/3)", bc_map;
	
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnSwitch3:
	// Switch 3 activated!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 3 activated! (" + .@count + "/3)", bc_map;
	
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnAllActivated:
	// ALL SWITCHES ACTIVATED!
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== ALL SWITCHES ACTIVATED! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Secret door unlocked!", bc_map | bc_blue;
	
	// Open door (remove blocked warp, etc)
	donpcevent instance_npcname("SecretDoor") + "::OnUnlock";
	
	end;
}

// ────────────────────────────────────
// SECRET DOOR
// ────────────────────────────────────

1@tower,80,80,4	script	SecretDoor	HIDDEN_NPC,{
	// Door blocked initially
	
	if (getinstancevar("switches_activated") < 3) {
		mes "[Locked Door]";
		mes "You need to activate all switches!";
		close;
	}
	
	// Door unlocked!
	mes "[Door]";
	mes "The door is open!";
	mes "Want to enter?";
	next;
	
	if (select("Yes:No") == 1) {
		warp instance_mapname("1@tower"), 150, 150;
	}
	close;

OnUnlock:
	// Door was unlocked!
	// Change sprite or visual effect
	npctalk "The door has been unlocked!";
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not using instance_npcname()

```javascript
// ❌ WRONG:
OnMonsterKilled:
	donpcevent "Controller::OnBossSpawn";
	// Will call NPC from ORIGINAL map, not instance!
	end;

// ✅ CORRECT:
OnMonsterKilled:
	donpcevent instance_npcname("Controller") + "::OnBossSpawn";
	// Calls NPC from correct instance!
	end;
```

### Error 2: Not using instance_mapname()

```javascript
// ❌ WRONG:
OnBossKilled:
	mapannounce "1@tower", "Boss died!", bc_map;
	// Goes to original map, not instance!
	end;

// ✅ CORRECT:
OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Boss died!", bc_map;
	// Goes to correct instance!
	end;
```

### Error 3: Using NPC vars instead of Instance Vars

```javascript
// ❌ PROBLEMATIC:
OnMonsterKilled:
	.kills++;  // NPC variable
	// PROBLEM: Each instance has ITS OWN NPC
	// But .kills variable is shared between ALL!
	end;

// ✅ CORRECT:
OnMonsterKilled:
	.@kills = getinstancevar("kills");
	.@kills++;
	setinstancevar("kills", .@kills);
	// Variable isolated PER INSTANCE!
	end;
```

### Error 4: Forgetting to get instance_id()

```javascript
// ❌ WRONG (in some situations):
OnSomeEvent:
	// If this event was called from OUTSIDE instance...
	.@map$ = instance_mapname("1@tower");
	// Will fail! Doesn't know which instance to use!
	end;

// ✅ CORRECT:
OnSomeEvent:
	// Ensure we're in instance context
	.@instance = instance_id();
	
	if (.@instance <= 0) {
		// Not in instance!
		end;
	}
	
	.@map$ = instance_mapname("1@tower");
	// Now works!
	end;
```

---

## 📊 NPC Types in Instances

| Type | Sprite | Location | Function | Example |
|------|--------|----------|----------|---------|
| **Controller** | FAKE_NPC | (1,1) hidden | Manage logic | Spawn monsters, events |
| **Guard/Helper** | Visible | Entrance/Center | Help player | Heal, information |
| **Quest NPC** | Visible | Objectives | Give/Complete quests | Rescue NPC |
| **Portal** | WARPNPC | Exit | Teleport | Exit dungeon |
| **Switch/Button** | CLEAR_NPC | Puzzles | Activate mechanics | Open doors |
| **Boss** | N/A (monster) | Arena | Combat | Boss fight |

---

## 📚 Lesson Summary

You learned:

✅ How NPCs work in instances (copies)  
✅ instance_npcname() to reference NPCs  
✅ instance_mapname() to reference maps  
✅ Communication between instanced NPCs  
✅ NPC types (Controller, Guard, Portal, Switch)  
✅ Common errors and how to avoid  
✅ NPC structure patterns  
✅ Complete system with multiple NPCs  

---

## 🔜 Next Lesson

In the next lesson: **Checkpoints and Progress** - save advanced progress!

---

**[→ Next Lesson: Checkpoints and Progress](lesson-08-checkpoints.md)**

[← Previous Lesson](lesson-06-timers-limitacoes.md) | [Back to Module](README.md)
