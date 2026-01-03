# Lesson 08: getmapxy - Position Detection and Proximity

## 🎯 Lesson Objective

Master the `getmapxy` command to detect player positions, create proximity systems, special zones, and location-based mechanics.

**Estimated duration:** 1 hour and 45 minutes  
**Level:** Advanced

---

## 📖 What is `getmapxy`?

**`getmapxy`** is like a GPS - it tells you **exactly** where someone is on the server!

### Real World Analogy:

```
Phone GPS:
📱 Latitude: -23.550520
📱 Longitude: -46.633308
📱 Location: São Paulo, Brazil
```

```
getmapxy in rAthena:
🗺️ Map: "prontera"
🗺️ X: 150
🗺️ Y: 150
```

### Why is this Useful?

Imagine these situations:

**1. Zone System:**
```
If player is at specific X,Y
    → Give special buff
```

**2. Proximity:**
```
If player is near NPC
    → Trigger automatic dialogue
```

**3. Area Restriction:**
```
If player entered forbidden area
    → Teleport out
```

All of this needs to know **where the player is**!

---

## 🎓 Complete Syntax

```javascript
getmapxy(.@map$, .@x, .@y, type, "name/ID");
```

### Detailed Parameters:

**1. `.@map$` (output)** = Variable that will receive map name
- MUST have `$` (string)
- Example: will receive "prontera", "geffen", etc.

**2. `.@x` (output)** = Variable that will receive X coordinate
- Integer number
- 0 to map width

**3. `.@y` (output)** = Variable that will receive Y coordinate
- Integer number
- 0 to map height

**4. `type` (input)** = WHOSE position you want:

| Type | Meaning | Use |
|------|---------|-----|
| `0` | Current player (default) | Position of who executed script |
| `1` | NPC | Position of specific NPC |
| `2` | Pet | Pet position |
| `3` | Mob | Monster position |
| `4` | Homunculus | Homunculus position |
| `5` | Mercenary | Mercenary position |
| `6` | Elemental | Elemental position |

**5. `"name/ID"` (input)** = Name or ID of entity (only if type != 0)

### Return:

- `0` = Success! (position obtained)
- `-1` = Failure (entity doesn't exist or offline)

---

## 💡 Basic Examples Explained

### Example 1: Current Player Position

```javascript
prontera,150,150,4	script	Where Am I?	4_M_SAGE_C	{
	mes "[GPS]";
	mes "I'll find out where you are!";
	next;
	
	// Get player position
	.@result = getmapxy(.@map$, .@x, .@y, 0);
	
	// Check if successful
	if (.@result == -1) {
		mes "[GPS]";
		mes "Error getting position!";
		close;
	}
	
	mes "[GPS]";
	mes "You are at:";
	mes " ";
	mes "Map: ^0000FF" + .@map$ + "^000000";
	mes "Coordinate X: ^00FF00" + .@x + "^000000";
	mes "Coordinate Y: ^00FF00" + .@y + "^000000";
	mes " ";
	mes "Complete position:";
	mes "^FF8000" + .@map$ + " (" + .@x + ", " + .@y + ")^000000";
	close;
}
```

**Step-by-step analysis:**

1. **Line `getmapxy(.@map$, .@x, .@y, 0);`**
   - Type `0` = current player
   - Doesn't need 5th parameter
   - Fills the 3 variables with position

2. **Check `if (.@result == -1)`**
   - Always good to verify!
   - -1 = error (unlikely for type 0, but good habit)

3. **Display**
   - Shows each piece of information clearly
   - Uses colors to highlight

### Example 2: NPC Position

```javascript
prontera,155,150,4	script	NPC Tracker	4_M_BARBER	{
	mes "[NPC Tracker]";
	mes "I'll locate an NPC!";
	next;
	
	mes "[NPC Tracker]";
	mes "Enter NPC name:";
	mes "(Ex: Warper, Healer)";
	next;
	
	input .@npc_name$;
	
	// Get NPC position
	// Type 1 = NPC
	.@result = getmapxy(.@map$, .@x, .@y, 1, .@npc_name$);
	
	if (.@result == -1) {
		mes "[NPC Tracker]";
		mes "^FF0000NPC not found!^000000";
		mes " ";
		mes "Check if:";
		mes "• Name is correct";
		mes "• NPC exists on server";
		close;
	}
	
	mes "[NPC Tracker]";
	mes "^00FF00NPC Located!^000000";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Name: ^0000FF" + .@npc_name$ + "^000000";
	mes "Map: " + .@map$;
	mes "Position: (" + .@x + ", " + .@y + ")";
	next;
	
	mes "[NPC Tracker]";
	mes "Want to go there?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Teleporting...";
		close2;
		warp .@map$, .@x, .@y;
		end;
	}
	
	close;
}
```

**Important new feature:**
- Type `1` = NPC
- 5th parameter = NPC name
- Useful for creating NPC "radars"!

---

## 🔍 Distance System

Now that we know how to get positions, we can calculate **distance** between two points!

### Distance Formula:

```
Distance = √[(x2 - x1)² + (y2 - y1)²]
```

In rAthena, we use the `distance()` command:

```javascript
distance(x1, y1, x2, y2);  // Returns distance in cells
```

### Practical Example: Proximity Detector

```javascript
//═══════════════════════════════════════════════════════════
// PROXIMITY DETECTOR
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Proximity Sensor	4_F_SISTER	{
	
	mes "[Proximity Sensor]";
	mes "I'll measure the distance";
	mes "between you and this NPC!";
	next;
	
	// NPC position (this NPC)
	.@npc_x = 150;
	.@npc_y = 150;
	
	// Player position
	getmapxy(.@player_map$, .@player_x, .@player_y, 0);
	
	// Calculate distance
	.@dist = distance(.@player_x, .@player_y, .@npc_x, .@npc_y);
	
	mes "[Proximity Sensor]";
	mes "Complete Analysis:";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Your position: (" + .@player_x + ", " + .@player_y + ")";
	mes "NPC position: (" + .@npc_x + ", " + .@npc_y + ")";
	mes " ";
	mes "Distance: ^FF0000" + .@dist + " cells^000000";
	next;
	
	// Give feedback based on distance
	mes "[Proximity Sensor]";
	
	if (.@dist <= 3) {
		mes "You are ^00FF00VERY CLOSE^000000!";
		mes " ";
		mes "⚠️ Careful not to collide!";
	} else if (.@dist <= 10) {
		mes "You are ^0000FFNEAR^000000.";
		mes " ";
		mes "Comfortable distance.";
	} else if (.@dist <= 20) {
		mes "You are ^FF8000DISTANT^000000.";
		mes " ";
		mes "Need to get closer.";
	} else {
		mes "You are ^FF0000VERY FAR^000000!";
		mes " ";
		mes "Get closer to interact!";
	}
	
	close;
}
```

**Practical uses:**
- Activate skills when player approaches
- Danger alerts
- Exploration rewards
- "Area of influence" system

---

## 🎨 Zone System

Let's create a system that detects when player enters specific areas:

```javascript
//═══════════════════════════════════════════════════════════
// ZONE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	ZoneSystem	-1,{
end;

OnInit:
	// Define zones
	// Zone 1: Safe Area (Prontera center)
	.zone1_map$ = "prontera";
	.zone1_x1 = 140;
	.zone1_y1 = 140;
	.zone1_x2 = 160;
	.zone1_y2 = 160;
	.zone1_name$ = "Safe Area";
	
	// Zone 2: Buff Area (north Prontera)
	.zone2_map$ = "prontera";
	.zone2_x1 = 100;
	.zone2_y1 = 200;
	.zone2_x2 = 200;
	.zone2_y2 = 250;
	.zone2_name$ = "Buff Area";
	
	// Zone 3: Danger Area (south Prontera)
	.zone3_map$ = "prontera";
	.zone3_x1 = 50;
	.zone3_y1 = 50;
	.zone3_x2 = 100;
	.zone3_y2 = 100;
	.zone3_name$ = "Danger Area";
	
	debugmes "[ZONE SYSTEM] Started - 3 zones configured";
	end;

OnPCLoadMapEvent:
	// Timer to check zone
	addtimer 1000, "ZoneSystem::OnCheckZone";
	end;

OnCheckZone:
	// Get player position
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Check Zone 1 (Safe Area)
	if (.@map$ == getvariableofnpc(.zone1_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone1_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone1_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone1_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone1_y2, "ZoneSystem")) {
			
			// Entered safe zone
			if (@current_zone != 1) {
				@current_zone = 1;
				
				announce "You entered Safe Area!", bc_self | bc_green;
				
				// Give protection effect
				sc_start SC_KYRIE, 60000, 1;  // Kyrie for 1 min
			}
			
			// Continue checking
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Check Zone 2 (Buff Area)
	if (.@map$ == getvariableofnpc(.zone2_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone2_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone2_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone2_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone2_y2, "ZoneSystem")) {
			
			// Entered buff zone
			if (@current_zone != 2) {
				@current_zone = 2;
				
				announce "You entered Buff Area!", bc_self | bc_blue;
				
				// Give buffs
				sc_start SC_BLESSING, 300000, 10;
				sc_start SC_INCREASEAGI, 300000, 10;
			}
			
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Check Zone 3 (Danger Area)
	if (.@map$ == getvariableofnpc(.zone3_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone3_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone3_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone3_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone3_y2, "ZoneSystem")) {
			
			// Entered danger zone
			if (@current_zone != 3) {
				@current_zone = 3;
				
				announce "⚠️ DANGER ZONE! You are at risk!", bc_self | bc_red;
			}
			
			// Damage per second
			percentheal -5, -5;  // Lose 5% HP and SP
			
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Not in any special zone
	if (@current_zone != 0) {
		@current_zone = 0;
		announce "You left the special zone.", bc_self | bc_blue;
	}
	
	// Continue checking
	addtimer 2000, "ZoneSystem::OnCheckZone";  // Check every 2s if not in zone
	end;
}

// NPC to view zones
prontera,150,150,4	script	Zone Viewer	4_M_SAGE_C	{
	mes "[Zone Viewer]";
	mes "Zone Visualizer!";
	next;
	
	mes "[Available Zones]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Zone 1: Safe Area^000000";
	mes "• Map: prontera";
	mes "• Area: (140,140) to (160,160)";
	mes "• Effect: Kyrie Protection";
	mes " ";
	mes "^0000FFZone 2: Buff Area^000000";
	mes "• Map: prontera";
	mes "• Area: (100,200) to (200,250)";
	mes "• Effect: Temporary buffs";
	mes " ";
	mes "^FF0000Zone 3: Danger Area^000000";
	mes "• Map: prontera";
	mes "• Area: (50,50) to (100,100)";
	mes "• Effect: Damage per second";
	next;
	
	// View current zone
	mes "[Your Current Zone]";
	
	switch (@current_zone) {
		case 0:
			mes "You are not in any special zone.";
			break;
		case 1:
			mes "You are in ^00FF00Safe Area^000000!";
			break;
		case 2:
			mes "You are in ^0000FFBuff Area^000000!";
			break;
		case 3:
			mes "You are in ^FF0000Danger Area^000000!";
			break;
	}
	
	close;
}
```

**How it works:**

1. **OnInit**: Defines coordinates of each zone
2. **OnPCLoadMapEvent**: Starts checking when player loads map
3. **OnCheckZone**: Periodically checks if in any zone
4. **@current_zone**: Stores which zone player is in (prevents message spam)
5. **Effects**: Each zone has unique behavior

---

## 🎯 Advanced System: Auto-Teleport by Zone

Let's create a system that automatically teleports players when entering certain areas:

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-WARP BY ZONE
//═══════════════════════════════════════════════════════════

-	script	AutoWarpZone	-1,{
end;

OnInit:
	// Forbidden zone: (0,0) to (50,50) in Prontera
	.forbidden_map$ = "prontera";
	.forbidden_x1 = 0;
	.forbidden_y1 = 0;
	.forbidden_x2 = 50;
	.forbidden_y2 = 50;
	
	// Teleport destination
	.warp_dest_map$ = "prontera";
	.warp_dest_x = 150;
	.warp_dest_y = 150;
	
	debugmes "[AUTO WARP] System active";
	end;

OnPCLoadMapEvent:
	// Check every second
	addtimer 1000, "AutoWarpZone::OnCheckPosition";
	end;

OnCheckPosition:
	// Get position
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Check if in forbidden zone
	if (.@map$ == getvariableofnpc(.forbidden_map$, "AutoWarpZone")) {
		.@x1 = getvariableofnpc(.forbidden_x1, "AutoWarpZone");
		.@y1 = getvariableofnpc(.forbidden_y1, "AutoWarpZone");
		.@x2 = getvariableofnpc(.forbidden_x2, "AutoWarpZone");
		.@y2 = getvariableofnpc(.forbidden_y2, "AutoWarpZone");
		
		if (.@x >= .@x1 && .@x <= .@x2 &&
		    .@y >= .@y1 && .@y <= .@y2) {
			
			// In forbidden zone!
			announce "⚠️ Restricted Area! Teleporting...", bc_self | bc_red;
			
			sleep 1000;
			
			// Teleport out
			.@dest_map$ = getvariableofnpc(.warp_dest_map$, "AutoWarpZone");
			.@dest_x = getvariableofnpc(.warp_dest_x, "AutoWarpZone");
			.@dest_y = getvariableofnpc(.warp_dest_y, "AutoWarpZone");
			
			warp .@dest_map$, .@dest_x, .@dest_y;
			
			end;
		}
	}
	
	// Continue checking
	addtimer 1000, "AutoWarpZone::OnCheckPosition";
	end;
}
```

**Uses:**
- VIP areas (teleports non-VIPs out)
- Quest zones (need to complete quest to enter)
- Level areas (only those with level X can stay)

---

## 💡 Helper Function: Check if in Area

To make it easier, create a reusable function:

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: IS IN AREA?
//═══════════════════════════════════════════════════════════

function	script	isInArea	{
	// getarg(0) = map
	// getarg(1) = x1
	// getarg(2) = y1
	// getarg(3) = x2
	// getarg(4) = y2
	
	// Get player position
	getmapxy(.@player_map$, .@player_x, .@player_y, 0);
	
	// Check map
	if (.@player_map$ != getarg(0))
		return 0;  // Not on map
	
	// Check coordinates
	if (.@player_x >= getarg(1) &&
	    .@player_x <= getarg(3) &&
	    .@player_y >= getarg(2) &&
	    .@player_y <= getarg(4))
		return 1;  // In area!
	
	return 0;  // Not in area
}

// Usage:
prontera,150,150,4	script	Area Checker	4_M_SAGE_C	{
	// Check if in central area
	if (callfunc("isInArea", "prontera", 140, 140, 160, 160)) {
		mes "You are in the central area!";
	} else {
		mes "You are NOT in the central area.";
	}
	close;
}
```

---

## ⚠️ Performance Considerations

### Problem: Constant Checking

```javascript
// BAD - Checks every 100ms
addtimer 100, "Script::OnCheck";  // ❌ Too frequent!
```

**Impact:**
- CPU overload
- Server lag
- Unnecessary consumption

### Solution: Optimize Interval

```javascript
// GOOD - Checks every 1-2 seconds
addtimer 1000, "Script::OnCheck";  // ✅ Balanced

// IDEAL - Adjust based on need
if (@in_critical_zone) {
	addtimer 500, "Script::OnCheck";  // Frequent if important
} else {
	addtimer 2000, "Script::OnCheck";  // Slow if not important
}
```

---

## 📚 Lesson Summary

You learned:

✅ `getmapxy` command to get positions  
✅ Entity types (player, NPC, mob, etc)  
✅ Calculate distance with `distance()`  
✅ Proximity detection system  
✅ Create zones with special effects  
✅ Auto-teleport by area  
✅ Reusable helper functions  
✅ Performance optimization  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Navigation with Checks**, creating systems that verify conditions before allowing teleport!

---

**[→ Next Lesson: Navigation with Checks](lesson-09-navegacao-verificacoes.md)**

[← Previous Lesson](lesson-07-mapflags.md) | [Back to Module](README.md)
