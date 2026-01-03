# Lesson 03: Party Instances (Group Instances)

## 🎯 Lesson Objective

Learn to create instances for groups (parties), manage member entry and coordinate team actions.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Intermediate

---

## 📖 What Are Party Instances?

**Party Instance** is an instance shared by all members of a group (party).

### Fundamental Difference:

```
SOLO INSTANCE:
Player A → Dungeon #1234 (only him)
Player B → Dungeon #5678 (only him)
Each alone!

PARTY INSTANCE:
Party (5 players) → Dungeon #9999 (all together!)
They share the same dungeon!
```

### Why Party Instances?

1. **Cooperation:** Players work together
2. **Difficulty:** Stronger monsters
3. **Rewards:** Shared loot
4. **Social:** More fun as a group!

---

## 💡 Specific Commands

### 1. Create with Party ID

```javascript
// SOLO (no party)
.@id = instance_create("Name", 0);

// PARTY (with party)
.@party_id = getcharid(1);  // Get party ID
.@id = instance_create("Name", .@party_id);
```

**Difference:**
- `0` = Individual instance
- `party_id` = Party instance (all share)

### 2. Check Party

```javascript
instance_check_party(.@party_id, [amount], [min_level], [max_level])
```

**Returns:**
- `0` = Error (invalid party, insufficient members, etc)
- `1` = OK (valid party and meets requirements)

**Parameters:**
- `party_id` = Party ID
- `amount` = Minimum members (optional)
- `min_level` = Minimum level (optional)
- `max_level` = Maximum level (optional)

### 3. Enter with Party

```javascript
instance_enter("map");  // Only who talks to NPC
```

OR

```javascript
// Teleport ENTIRE party
.@map$ = instance_mapname("1@tower");
warpparty .@map$, x, y, .@party_id;
```

---

## 🎨 Complete Script: Party Dungeon

```javascript
//═══════════════════════════════════════════════════════════
// PARTY DUNGEON - 5 PLAYERS
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Party Dungeon NPC	4_M_KNIGHT_SILVER	{
	
	// ────────────────────────────────────
	// STEP 1: CHECK IF IN PARTY
	// ────────────────────────────────────
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0) {
		mes "[Party Master]";
		mes "You need to be in a";
		mes "^FF0000party^000000 to enter!";
		mes " ";
		mes "This dungeon is for groups!";
		close;
	}
	
	// ────────────────────────────────────
	// STEP 2: CHECK IF LEADER
	// ────────────────────────────────────
	
	// Only leader can create instance
	if (getpartyleader(.@party_id, 2) != getcharid(0)) {
		mes "[Party Master]";
		mes "Only the ^0000FFparty leader^000000";
		mes "can create the dungeon!";
		mes " ";
		mes "Leader: " + getpartyleader(.@party_id);
		close;
	}
	
	// ────────────────────────────────────
	// INTRODUCTION
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Hello, leader " + strcharinfo(0) + "!";
	mes " ";
	mes "This is a dungeon for";
	mes "^FF00005 players^000000 working together!";
	next;
	
	// ────────────────────────────────────
	// STEP 3: CHECK PARTY
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Checking your party...";
	
	// Check:
	// - Minimum 3 members
	// - Minimum level 75
	// - Maximum level 150
	if (!instance_check_party(.@party_id, 3, 75, 150)) {
		next;
		mes "[Party Master]";
		mes "^FF0000Requirements not met!^000000";
		mes " ";
		mes "Required:";
		mes "- Minimum 3 members";
		mes "- All level 75-150";
		mes "- All on same map";
		close;
	}
	
	next;
	mes "[Party Master]";
	mes "^00FF00Party verified!^000000";
	mes " ";
	
	// Count members
	.@members = getpartymember(.@party_id, 0);
	mes "Online members: " + .@members;
	next;
	
	// ────────────────────────────────────
	// STEP 4: CHECK IF ALREADY HAS INSTANCE
	// ────────────────────────────────────
	
	// Check if party already has active instance
	.@instance_id = instance_id();
	
	if (.@instance_id > 0) {
		mes "[Party Master]";
		mes "Your party already has an active dungeon!";
		mes " ";
		mes "Do you want to enter it?";
		next;
		
		if (select("Yes, enter:No") == 1) {
			mes "Teleporting...";
			close2;
			instance_enter("1@tower");
			end;
		}
		
		close;
	}
	
	// ────────────────────────────────────
	// STEP 5: CREATE PARTY INSTANCE
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Creating dungeon for your party...";
	
	// CREATE WITH PARTY ID
	.@instance_id = instance_create("Party Dungeon", .@party_id);
	
	if (.@instance_id < 0) {
		next;
		mes "[Party Master]";
		mes "^FF0000Error creating instance!^000000";
		
		switch (.@instance_id) {
			case -1: mes "General failure."; break;
			case -2: mes "Party already has instance!"; break;
			case -3: mes "Server limit reached."; break;
			case -4: mes "Unknown error."; break;
		}
		
		close;
	}
	
	// Attach map
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		mes "^FF0000Error preparing map!^000000";
		instance_destroy(.@instance_id);
		close;
	}
	
	// Configure timeout (1 hour)
	instance_set_timeout(3600, 300, .@instance_id);
	
	next;
	mes "[Party Master]";
	mes "^00FF00Dungeon created!^000000";
	mes " ";
	mes "All party members";
	mes "can enter by talking to me!";
	next;
	
	// ────────────────────────────────────
	// STEP 6: ANNOUNCE TO PARTY
	// ────────────────────────────────────
	
	// Notify all members
	announce "Party Dungeon created! Talk to NPC to enter!", bc_party | bc_blue;
	
	mes "[Party Master]";
	mes "Ready to enter?";
	next;
	
	if (select("Yes!:Not yet") == 2) {
		mes "[Party Master]";
		mes "Ok! When you want to enter,";
		mes "talk to me again.";
		close;
	}
	
	// ────────────────────────────────────
	// ENTER INSTANCE
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Good luck!";
	close2;
	
	instance_enter("1@tower");
	end;
}

// ═══════════════════════════════════════
// PARTY DUNGEON CONTROLLER
// ═══════════════════════════════════════

1@tower,50,50,4	script	Party Controller#prt	-1,{
end;

OnInstanceInit:
	// Get instanced map name
	.@map$ = instance_mapname("1@tower");
	
	// ────────────────────────────────────
	// INITIAL ANNOUNCEMENTS
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== Party Dungeon ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Work together to defeat the boss!", bc_map | bc_blue;
	sleep 2000;
	
	// ────────────────────────────────────
	// WAVE 1: BASIC MONSTERS
	// ────────────────────────────────────
	
	mapannounce .@map$, "WAVE 1: Basic monsters!", bc_map | bc_yellow;
	
	// Spawn 20 monsters
	monster .@map$, 0, 0, "Wild Poring", 1002, 20, 
	        instance_npcname("Party Controller#prt") + "::OnWave1Clear";
	
	// Store counter
	.wave1_count = 20;
	
	end;

// ────────────────────────────────────
// WAVE 1 COMPLETED
// ────────────────────────────────────
OnWave1Clear:
	.wave1_count--;
	
	// Still monsters?
	if (.wave1_count > 0) end;
	
	// Wave completed!
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "WAVE 1 completed! Next wave in 10 seconds...", bc_map | bc_green;
	
	sleep 10000;
	
	// ────────────────────────────────────
	// WAVE 2: MEDIUM MONSTERS
	// ────────────────────────────────────
	
	mapannounce .@map$, "WAVE 2: Stronger monsters!", bc_map | bc_yellow;
	
	monster .@map$, 0, 0, "Powerful Drops", 1113, 15,
	        instance_npcname("Party Controller#prt") + "::OnWave2Clear";
	
	.wave2_count = 15;
	end;

// ────────────────────────────────────
// WAVE 2 COMPLETED
// ────────────────────────────────────
OnWave2Clear:
	.wave2_count--;
	
	if (.wave2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "WAVE 2 completed! Boss will appear in 15 seconds!", bc_map | bc_green;
	
	sleep 15000;
	
	// ────────────────────────────────────
	// FINAL BOSS
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== BOSS APPEARED! ===", bc_map | bc_red;
	
	// Spawn boss
	monster .@map$, 100, 100, "Party Boss", 1046, 1,
	        instance_npcname("Party Controller#prt") + "::OnBossKilled";
	
	end;

// ────────────────────────────────────
// BOSS DEFEATED
// ────────────────────────────────────
OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	// Announce victory
	mapannounce .@map$, "=== BOSS DEFEATED! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Congratulations! You worked well together!", bc_map | bc_green;
	
	// ────────────────────────────────────
	// GIVE REWARDS TO EVERYONE
	// ────────────────────────────────────
	
	sleep 3000;
	mapannounce .@map$, "Distributing rewards...", bc_map | bc_yellow;
	
	// Give reward to EVERYONE on map
	setmapflagnosave .@map$;
	getmapxy(.@m$, .@x, .@y, UNITTYPE_PC);
	
	// Go through all players on map
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Each player receives:
		attachrid(getmapusers(.@map$, .@i));
		
		getexp 200000, 100000;
		getitem 512, 200;
		getitem 607, 10;
		
		dispbottom "Reward received!";
	}
	
	// ────────────────────────────────────
	// CLOSE DUNGEON
	// ────────────────────────────────────
	
	sleep 10000;
	mapannounce .@map$, "Dungeon will close in 30 seconds!", bc_map | bc_yellow;
	
	sleep 30000;
	
	// Teleport everyone
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	
	// Destroy instance
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔍 Important Concepts

### 1. Party ID vs Instance ID

```javascript
// Party ID = GROUP identifier
.@party_id = getcharid(1);  // Ex: 12345

// Instance ID = DUNGEON identifier
.@instance_id = instance_create("Name", .@party_id);  // Ex: 67890

// They are different!
// Party ID: permanent while party exists
// Instance ID: temporary, destroyed at end
```

### 2. Only Leader Creates

**Why?**
- Avoids multiple creations
- Leader decides when to start
- Organization

```javascript
// Check if leader
if (getpartyleader(.@party_id, 2) != getcharid(0)) {
	mes "Only leader can create!";
	close;
}
```

### 3. Members Can Enter Later

```javascript
// Leader creates
instance_create("Dungeon", party_id);

// Members enter whenever they want
// Just need to talk to NPC
instance_enter("1@tower");
```

**Advantage:** Flexibility!

### 4. Automatic Sharing

Once created with `party_id`:
- ALL members share
- See each other
- Same monsters
- Same progress

### 5. Rewards for Everyone

```javascript
// GIVE TO EVERYONE ON MAP
.@map$ = instance_mapname("1@tower");

// Go through players
.@count = getmapusers(.@map$);
for (.@i = 0; .@i < .@count; .@i++) {
	// Attach to player
	// (specific code varies)
	
	// Give reward
	getexp 100000, 50000;
	getitem 512, 100;
}
```

---

## ⚠️ Common Problems

### Problem 1: Member can't enter

**Cause:** Not in party that created instance

**Solution:**
```javascript
// Check if in right party
.@my_party = getcharid(1);
.@instance_party = instance_id();

if (.@my_party != .@instance_party) {
	mes "You're not in this dungeon's party!";
	close;
}
```

### Problem 2: Party dissolved

**What happens:**
- Party is dissolved
- Instance continues existing
- Members are "stuck"

**Solution:**
```javascript
// Check periodically
OnTimer60000:  // Every 1 minute
	.@party_id = instance_check_party_id();
	
	if (.@party_id == 0) {
		// Party no longer exists!
		mapannounce instance_mapname("1@tower"), 
		            "Party dissolved! Closing dungeon...", 
		            bc_map | bc_red;
		
		sleep 5000;
		mapwarp instance_mapname("1@tower"), "SavePoint", 0, 0;
		instance_destroy(instance_id());
	}
	
	end;
```

### Problem 3: Different progress levels

**Problem:**
- Player A kills boss
- Player B still fighting

**Solution:**
- Wait for ALL to complete
- OR: shared progress
- Checkpoint system

---

## 🎯 Practical Exercise

Modify the script to:

1. **Add Wave 3** with even stronger monsters
2. **Reward by time:**
   - Less than 10 min: Bonus 2x
   - 10-20 min: Bonus 1.5x
   - More than 20 min: Bonus 1x
3. **Add MVP Card** (1% chance) for leader

**Hint:** Use `gettimetick()` to measure time!

---

## 📚 Lesson Summary

You learned:

✅ Difference between solo and party instances  
✅ Create instance with party_id  
✅ Check party requirements  
✅ Only leader creates instance  
✅ Members can enter later  
✅ Progressive wave system  
✅ Give rewards to everyone  
✅ Manage dissolved party  

---

## 🔜 Next Lesson

In the next lesson: **Advanced Solo Instances** - individual progress systems!

---

**[→ Next Lesson: Advanced Solo Instances](lesson-04-solo-instances.md)**

[← Previous Lesson](lesson-02-primeira-instancia.md) | [Back to Module](README.md)
