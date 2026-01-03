# Lesson 02: Create First Instance

## 🎯 Lesson Objective

Create your first functional instance from scratch, understanding each line of code and each command.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Practical Fundamentals

---

## 📖 Essential Commands

Before starting, know the 3 basic commands:

### 1. `instance_create()`

**What it does:** CREATES a new instance

```javascript
.@instance_id = instance_create("Instance Name", party_id);
```

**Returns:**
- `> 0` = Instance ID created (success!)
- `-1` = Failed to create (error!)
- `-2` = Party already has instance
- `-3` = Instance limit reached
- `-4` = Other error

**Parameters:**
- `"Name"` = Name that appears to player
- `party_id` = Party ID (or 0 for solo)

### 2. `instance_enter()`

**What it does:** ENTERS the created instance

```javascript
instance_enter("map", instance_id);
```

**Parameters:**
- `"map"` = Instance map name
- `instance_id` = ID returned by instance_create

### 3. `instance_destroy()`

**What it does:** DESTROYS the instance

```javascript
instance_destroy(instance_id);
```

**Important:** Always destroy when finished!

---

## 💡 Step by Step: First Instance

Let's create a simple dungeon where the player:
1. Talks to NPC
2. Creates instance
3. Enters dungeon
4. Kills boss
5. Instance is destroyed

### Prerequisites

**1. Instance Map:**
You need a configured map. For this example, we'll use `1@tower` (already exists in rAthena).

**2. Script File:**
Create: `npc/custom/my_first_instance.txt`

---

## 🎨 Complete Commented Script

```javascript
//═══════════════════════════════════════════════════════════
// MY FIRST INSTANCE
// Step by step tutorial
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════
// ENTRY NPC
// ═══════════════════════════════════════

prontera,150,150,4	script	First Instance NPC	4_M_SAGE_C	{
	
	// ────────────────────────────────────
	// STEP 1: INTRODUCTION
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Hello! I'll teach you about instances!";
	mes " ";
	mes "An instance is a PRIVATE dungeon";
	mes "just for you or your group.";
	next;
	
	// ────────────────────────────────────
	// STEP 2: CHECKS
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Checking requirements...";
	next;
	
	// Check if already in instance
	if (instance_id() > 0) {
		mes "[Instance Master]";
		mes "You're already in an instance!";
		mes " ";
		mes "Do you want to return to it?";
		next;
		
		if (select("Yes:No") == 1) {
			// Return to existing instance
			mes "Teleporting...";
			close2;
			
			// Enter instance
			// Note: we use instance_mapname to ensure correct name
			instance_enter("1@tower");
			end;
		}
		
		close;
	}
	
	// Check minimum level
	if (BaseLevel < 50) {
		mes "[Instance Master]";
		mes "Sorry, you need";
		mes "Base Level 50 or more!";
		mes " ";
		mes "Your level: " + BaseLevel;
		close;
	}
	
	// ────────────────────────────────────
	// STEP 3: CREATE INSTANCE
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "All good!";
	mes " ";
	mes "I'll create a private dungeon for you!";
	next;
	
	mes "[Instance Master]";
	mes "Creating instance...";
	
	// CREATE INSTANCE
	// Parameter 1: Name that appears
	// Parameter 2: 0 = solo (no party)
	.@instance_id = instance_create("My First Dungeon", 0);
	
	// ────────────────────────────────────
	// STEP 4: VERIFY CREATION
	// ────────────────────────────────────
	
	// Check if it worked
	if (.@instance_id < 0) {
		// Error creating!
		mes "^FF0000ERROR!^000000";
		mes " ";
		
		// Explain error
		switch (.@instance_id) {
			case -1:
				mes "General failure creating instance.";
				break;
			case -2:
				mes "You already have an active instance!";
				break;
			case -3:
				mes "Server instance limit reached.";
				mes "Try again later.";
				break;
			case -4:
				mes "Unknown error.";
				break;
		}
		
		close;
	}
	
	// Success!
	next;
	mes "[Instance Master]";
	mes "^00FF00Instance created successfully!^000000";
	mes " ";
	mes "Your dungeon ID: " + .@instance_id;
	next;
	
	// ────────────────────────────────────
	// STEP 5: ATTACH MAP TO INSTANCE
	// ────────────────────────────────────
	
	// We need to "attach" the map to the instance
	// This tells the server: "this map is part of this instance"
	
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		// Failed to attach map
		mes "[Instance Master]";
		mes "^FF0000Error preparing map!^000000";
		
		// Destroy failed instance
		instance_destroy(.@instance_id);
		close;
	}
	
	// ────────────────────────────────────
	// STEP 6: CONFIGURE INSTANCE
	// ────────────────────────────────────
	
	// Optional: Set time limit (in seconds)
	// instance_set_timeout(3600, 300, .@instance_id);
	// 3600 seconds = 1 hour (idle timeout)
	// 300 seconds = 5 minutes (warning before closing)
	
	mes "[Instance Master]";
	mes "Dungeon prepared!";
	mes " ";
	mes "Ready to enter?";
	next;
	
	if (select("Yes, let's go!:No, not yet") == 2) {
		mes "[Instance Master]";
		mes "Ok! When you want to enter,";
		mes "talk to me again.";
		mes " ";
		mes "Your dungeon will stay active";
		mes "for 1 hour.";
		close;
	}
	
	// ────────────────────────────────────
	// STEP 7: ENTER INSTANCE
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Teleporting...";
	mes "Good luck!";
	close2;
	
	// ENTER INSTANCE
	// This teleports the player inside
	instance_enter("1@tower");
	
	end;
}

// ═══════════════════════════════════════
// CONTROL INSIDE INSTANCE
// ═══════════════════════════════════════

1@tower,50,50,4	script	Instance Controller#1st	-1,{
end;

// ────────────────────────────────────
// WHEN PLAYER ENTERS
// ────────────────────────────────────
OnInstanceInit:
	// This label is called when instance is created
	
	// Notify player
	mapannounce instance_mapname("1@tower"), "Welcome to your private dungeon!", bc_map | bc_blue;
	
	// Spawn monsters
	// We use instance_mapname() to get correct instanced map name
	.@map$ = instance_mapname("1@tower");
	
	// Spawn example monsters
	monster .@map$, 0, 0, "Dungeon Poring", 1002, 10;
	
	// Spawn boss
	monster .@map$, 100, 100, "Final Boss", 1046, 1, instance_npcname("Instance Controller#1st") + "::OnBossKilled";
	
	end;

// ────────────────────────────────────
// WHEN BOSS DIES
// ────────────────────────────────────
OnBossKilled:
	// Announce
	mapannounce instance_mapname("1@tower"), "Boss defeated! Congratulations!", bc_map | bc_green;
	
	// Give reward
	getexp 100000, 50000;
	getitem 512, 100;
	
	// Wait 10 seconds
	sleep 10000;
	
	// Announce closing
	mapannounce instance_mapname("1@tower"), "The dungeon will close in 30 seconds!", bc_map | bc_yellow;
	
	sleep 30000;
	
	// Teleport player out
	.@map$ = instance_mapname("1@tower");
	mapwarp .@map$, "SavePoint", 0, 0;
	
	// Wait a bit
	sleep 2000;
	
	// DESTROY INSTANCE
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔍 Detailed Analysis

Let's understand each part:

### Part 1: Create Instance

```javascript
.@instance_id = instance_create("My First Dungeon", 0);
```

**What happens:**
1. System reserves memory
2. Creates data structure
3. Assigns unique ID (#1234)
4. Returns the ID

**Important:** Map doesn't exist yet! Only the instance "shell".

### Part 2: Attach Map

```javascript
instance_attachmap("1@tower", .@instance_id);
```

**What happens:**
1. System copies map "1@tower"
2. Creates instanced version: "1@tower#1234"
3. Links to instance
4. Returns instanced map name

**Now yes:** Map exists and is ready!

### Part 3: Enter

```javascript
instance_enter("1@tower");
```

**What happens:**
1. System finds player's instance
2. Gets correct instanced map
3. Teleports player
4. Calls "OnInstanceInit" if it exists

### Part 4: OnInstanceInit

```javascript
OnInstanceInit:
	// Code executed when instance is initialized
	// Perfect for spawning monsters!
end;
```

**When is it called:**
- First time someone enters
- Only ONCE per instance
- Ideal for initial setup

### Part 5: Destroy

```javascript
instance_destroy(instance_id());
```

**What happens:**
1. Kicks all players
2. Clears monsters and NPCs
3. Frees memory
4. ID becomes invalid

**Important:** ALWAYS destroy when finished!

---

## ⚠️ Common Errors

### Error 1: Forgetting instance_attachmap

```javascript
// WRONG:
.@id = instance_create("Dungeon", 0);
instance_enter("1@tower");  // ❌ Won't work!

// CORRECT:
.@id = instance_create("Dungeon", 0);
instance_attachmap("1@tower", .@id);  // ✅ Attach first!
instance_enter("1@tower");
```

### Error 2: Not checking return

```javascript
// WRONG:
.@id = instance_create("Dungeon", 0);
instance_enter("1@tower");  // ❌ What if it failed?

// CORRECT:
.@id = instance_create("Dungeon", 0);
if (.@id < 0) {
	mes "Error creating!";
	close;
}
// ✅ Checked!
```

### Error 3: Not destroying instance

```javascript
// WRONG:
OnBossKilled:
	// Boss died, it's over...
	// ❌ Instance left in limbo!
	end;

// CORRECT:
OnBossKilled:
	mapwarp instance_mapname("1@tower"), "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());  // ✅ Destroyed!
	end;
```

---

## 🎯 Testing Your Instance

### Step 1: Add to Script

Add to `scripts_custom.conf`:
```
npc: npc/custom/my_first_instance.txt
```

### Step 2: Reload

```
@reloadscript
```

### Step 3: Test

1. Talk to "First Instance NPC" in Prontera (150,150)
2. Follow dialogue
3. Enter instance
4. Kill boss
5. Receive reward
6. Get teleported back

### Step 4: Test Again

Talk to NPC again - you can create ANOTHER instance!

---

## 📊 Complete Flow

```
Player talks to NPC
    ↓
Checks (level, etc)
    ↓
instance_create() → ID created
    ↓
instance_attachmap() → Map attached
    ↓
instance_enter() → Player enters
    ↓
OnInstanceInit → Monsters spawn
    ↓
Player plays/kills boss
    ↓
OnBossKilled → Rewards
    ↓
instance_destroy() → Cleans everything
    ↓
END
```

---

## 📚 Lesson Summary

You learned:

✅ Basic commands (create, enter, destroy)  
✅ Create instance step by step  
✅ Attach map to instance  
✅ Enter instance  
✅ OnInstanceInit for setup  
✅ Destroy instance correctly  
✅ Common errors and how to avoid  
✅ Test your first instance  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Party Instances** - instances for groups!

---

**[→ Next Lesson: Party Instances](lesson-03-party-instances.md)**

[← Previous Lesson](lesson-01-introducao-instancias.md) | [Back to Module](README.md)
