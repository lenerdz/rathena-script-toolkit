# Lesson 11: Waypoint System

## 🎯 Lesson Objective

Create a waypoint (travel points) system that players can unlock and use for fast travel.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 What are Waypoints?

**Waypoints** are travel points that the player discovers and can use later.

### Analogy: Fast Travel in Games

```
Game World
├── City A (🔓 Discovered)
├── City B (🔓 Discovered)
├── City C (🔒 Not discovered)
└── Dungeon X (🔒 Not discovered)

You can fast travel only to discovered locations!
```

### How it Works:

1. **Discover**: Player visits a location
2. **Unlock**: Waypoint is saved
3. **Use**: Can teleport back anytime

---

## 🎓 Basic Waypoint System

### Concept: Use Bitmask

We can use a numeric variable to store multiple waypoints:

```
Bit 0 (2^0 = 1)    = Waypoint 1
Bit 1 (2^1 = 2)    = Waypoint 2
Bit 2 (2^2 = 4)    = Waypoint 3
Bit 3 (2^3 = 8)    = Waypoint 4
...
```

**Operations:**
- **Unlock**: `#waypoints |= (1 << id)`
- **Check**: `#waypoints & (1 << id)`
- **Lock**: `#waypoints &= ~(1 << id)`

### Simple Example:

```javascript
//═══════════════════════════════════════════════════════════
// BASIC WAYPOINT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	Waypoint_System	-1,{
end;

OnInit:
	// Define waypoints
	setarray .waypoint_names$[0],
		"Prontera Center",
		"Geffen Plaza",
		"Payon Temple",
		"Alberta Port",
		"Morocc Desert";
	
	setarray .waypoint_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"alberta",
		"morocc";
	
	setarray .waypoint_x[0], 150, 120, 152, 117, 159;
	setarray .waypoint_y[0], 150, 100, 75, 56, 93;
	
	.waypoint_count = getarraysize(.waypoint_names$);
	
	debugmes "[WAYPOINT] System initialized - " + .waypoint_count + " waypoints";
	end;
}

// Waypoint Discoverer NPC
prontera,150,150,4	script	Waypoint Prontera	4_M_SAGE_C	{
	mes "[Waypoint]";
	mes "You discovered a waypoint!";
	next;
	
	.@wp_id = 0;  // Waypoint ID (Prontera = 0)
	.@wp_flag = (1 << .@wp_id);
	
	// Check if already has
	if (#waypoints & .@wp_flag) {
		mes "[Waypoint]";
		mes "You already discovered this location.";
		close;
	}
	
	// Unlock
	#waypoints |= .@wp_flag;
	
	mes "[Waypoint]";
	mes "^00FF00Waypoint Unlocked!^000000";
	mes " ";
	mes "Name: ^0000FFProntera Center^000000";
	mes " ";
	mes "Now you can travel";
	mes "quickly here!";
	close;
}

// Traveler NPC
prontera,155,150,4	script	Fast Travel	4_F_KAFRA6	{
	mes "[Fast Travel]";
	mes "Fast travel!";
	next;
	
	// Show available waypoints
	mes "[Available Waypoints]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@menu$ = "";
	.@count = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		// Check if unlocked
		if (#waypoints & .@flag) {
			.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
			.@menu$ += .@name$ + ":";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "^FF0000No waypoints unlocked!^000000";
		mes " ";
		mes "Explore the world and discover";
		mes "waypoints to travel!";
		close;
	}
	
	.@menu$ += "Cancel";
	
	mes "Total unlocked: ^00FF00" + .@count + "^000000";
	next;
	
	mes "[Fast Travel]";
	mes "Where do you want to go?";
	next;
	
	.@choice = select(.@menu$) - 1;
	
	// If cancelled
	if (.@choice >= .@count) {
		mes "Cancelled.";
		close;
	}
	
	// Find correct waypoint
	.@wp_index = 0;
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		if (#waypoints & .@flag) {
			if (.@wp_index == .@choice) {
				// This is the chosen one!
				.@dest_map$ = getvariableofnpc(.waypoint_maps$[.@i], "Waypoint_System");
				.@dest_x = getvariableofnpc(.waypoint_x[.@i], "Waypoint_System");
				.@dest_y = getvariableofnpc(.waypoint_y[.@i], "Waypoint_System");
				.@dest_name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
				
				mes "[Fast Travel]";
				mes "Traveling to:";
				mes "^0000FF" + .@dest_name$ + "^000000";
				close2;
				
				warp .@dest_map$, .@dest_x, .@dest_y;
				end;
			}
			.@wp_index++;
		}
	}
	
	close;
}
```

---

## 🎨 Advanced System with Auto-Discovery

Waypoints that unlock automatically when entering the map:

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-DISCOVERY OF WAYPOINTS
//═══════════════════════════════════════════════════════════

-	script	AutoDiscovery	-1,{
end;

OnPCLoadMapEvent:
	// Check if in a waypoint map
	.@current_map$ = strcharinfo(3);
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@wp_map$ = getvariableofnpc(.waypoint_maps$[.@i], "Waypoint_System");
		
		if (.@current_map$ == .@wp_map$) {
			.@flag = (1 << .@i);
			
			// If haven't discovered yet
			if (!(#waypoints & .@flag)) {
				// Unlock
				#waypoints |= .@flag;
				
				.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
				
				announce "═══════════════════════════════", bc_self | bc_blue;
				announce "  📍 Waypoint Discovered!", bc_self | bc_blue;
				announce "  " + .@name$, bc_self | bc_blue;
				announce "═══════════════════════════════", bc_self | bc_blue;
				
				// Discovery sound (if available)
				// soundeffect "discovery.wav", 0;
				
				debugmes "[WAYPOINT] " + strcharinfo(0) + " discovered: " + .@name$;
			}
			
			break;
		}
	}
	
	end;
}
```

---

## 💡 Waypoints with Cost and Cooldown

```javascript
prontera,160,150,4	script	Premium Fast Travel	4_M_BARBER	{
	mes "[Premium Fast Travel]";
	mes "Premium fast travel!";
	next;
	
	// 5 minute cooldown
	.@cooldown = 300;
	
	if (@last_fast_travel > 0) {
		.@elapsed = gettimetick(2) - @last_fast_travel;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Cooldown: " + (.@remaining / 60) + "m " + (.@remaining % 60) + "s";
			close;
		}
	}
	
	// Show waypoints with cost
	mes "[Waypoints]";
	mes " ";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		if (#waypoints & .@flag) {
			.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
			.@cost = 1000 * (.@i + 1);  // Cost grows
			
			.@menu$ += .@name$ + " (" + .@cost + "z):";
		}
	}
	
	.@menu$ += "Cancel";
	
	next;
	
	.@choice = select(.@menu$) - 1;
	
	// Process choice...
	// (similar to previous, but charges Zeny)
	
	close;
}
```

---

## 🏆 System with Visual Progress

```javascript
prontera,165,150,4	script	Waypoint Progress	4_F_SISTER	{
	mes "[Explorer]";
	mes "Exploration Progress!";
	next;
	
	// Count unlocked waypoints
	.@total = getvariableofnpc(.waypoint_count, "Waypoint_System");
	.@unlocked = 0;
	
	for (.@i = 0; .@i < .@total; .@i++) {
		if (#waypoints & (1 << .@i)) {
			.@unlocked++;
		}
	}
	
	.@percentage = (.@unlocked * 100) / .@total;
	
	mes "[Exploration]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Discovered: ^0000FF" + .@unlocked + "/" + .@total + "^000000";
	mes "Progress: ^00FF00" + .@percentage + "%^000000";
	mes " ";
	
	// Visual bar
	.@filled = .@percentage / 10;  // 0-10
	.@empty = 10 - .@filled;
	
	.@bar$ = "[";
	for (.@i = 0; .@i < .@filled; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@empty; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "]";
	
	mes .@bar$;
	next;
	
	// List all (unlocked and not)
	mes "[Complete List]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	
	for (.@i = 0; .@i < .@total; .@i++) {
		.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
		
		if (#waypoints & (1 << .@i)) {
			mes "✓ ^00FF00" + .@name$ + "^000000";
		} else {
			mes "✗ ^808080" + .@name$ + "^000000";
		}
	}
	
	next;
	
	// Reward for completing
	if (.@unlocked == .@total && #exploration_reward == 0) {
		mes "[Explorer]";
		mes "^FFD700CONGRATULATIONS!^000000";
		mes " ";
		mes "You discovered ALL";
		mes "waypoints!";
		mes " ";
		mes "Reward:";
		mes "• 100,000 EXP";
		mes "• 50,000 Zeny";
		next;
		
		getexp 100000, 50000;
		Zeny += 50000;
		#exploration_reward = 1;
		
		announce strcharinfo(0) + " discovered all waypoints!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 🎯 Waypoint Reset (Admin)

```javascript
prontera,170,150,4	script	Waypoint Admin	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Restricted access!";
		close;
	}
	
	mes "[Waypoint Admin]";
	mes "Manage waypoints!";
	next;
	
	switch(select("Reset Mine:Unlock All:Cancel")) {
		case 1:
			#waypoints = 0;
			mes "Waypoints reset!";
			break;
			
		case 2:
			.@total = getvariableofnpc(.waypoint_count, "Waypoint_System");
			
			for (.@i = 0; .@i < .@total; .@i++) {
				#waypoints |= (1 << .@i);
			}
			
			mes "All waypoints unlocked!";
			break;
			
		case 3:
			mes "Cancelled.";
			break;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ What waypoints are  
✅ Bitmask system for storage  
✅ Unlock waypoints manually  
✅ Auto-discovery by map  
✅ Waypoints with cost and cooldown  
✅ Visual progress system  
✅ Rewards for complete exploration  
✅ Administration tools  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Quest-Based Navigation**, creating teleports unlocked by story progress!

---

**[→ Next Lesson: Quest-Based Navigation](lesson-12-navegacao-quest.md)**

[← Previous Lesson](lesson-10-cooldown.md) | [Back to Module](README.md)
