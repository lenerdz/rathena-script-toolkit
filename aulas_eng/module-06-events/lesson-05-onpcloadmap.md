# Lesson 05: OnPCLoadMapEvent - Map Change Events

## 🎯 Lesson Objective

Master the OnPCLoadMapEvent event to create personalized experiences by location, exploration systems, access restrictions, and progressive world discovery.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-04 complete

---

## 📖 Why Does This Matter?

Each map on your server can have a **unique identity**! OnPCLoadMapEvent allows you to create:

**Server without map personalization:**
- ❌ All maps feel the same
- ❌ No feedback when exploring
- ❌ Player doesn't know where they are
- ❌ Exploration without reward

**Server with personalized maps:**
- ✅ Unique welcome messages
- ✅ Contextual information
- ✅ Intelligent access restrictions
- ✅ Exploration rewards
- ✅ Each area has personality!

### Real World Analogy

```
MALL WITHOUT SIGNS:          WELL-SIGNED MALL:
┌───────────────────┐        ┌─────────────────────────┐
│ You enter         │        │ "Welcome to the Mall!"  │
│ No signs          │   VS   │ "You are on Floor 3"    │
│ No directions     │        │ "Food Court → "         │
│ Disoriented       │        │ Interactive map         │
└───────────────────┘        │ Oriented and confident  │
                             └─────────────────────────┘
```

**OnPCLoadMapEvent** = Intelligent signage for your server!

---

## 💡 What is OnPCLoadMapEvent?

OnPCLoadMapEvent is a **special label** executed automatically when a player **enters a different map**.

### When is it Triggered?

```
MAP CHANGE FLOW
======================

┌────────────────────────────┐
│ Player in prontera         │
└──────────┬─────────────────┘
           ↓ (uses warp/teleport)
┌────────────────────────────┐
│ Map transition             │
│ (loading screen)           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Player enters geffen       │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCLoadMapEvent!       │ ← Critical moment
│ Executes ALL scripts       │
│ that have this label       │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Player has control         │
│ Can see complete map       │
└────────────────────────────┘
```

**Important:** Triggers ONLY when changing maps, not when moving within the same map!

---

## 🗺️ Detecting Current Map

```javascript
OnPCLoadMapEvent:
    // Get current map name
    .@map$ = strcharinfo(3);
    
    // Get coordinates
    .@x = 0;
    .@y = 0;
    getmapxy(.@map$, .@x, .@y, 0);
    
    dispbottom "You are in: " + .@map$;
    dispbottom "Position: (" + .@x + "," + .@y + ")";
    
    end;
```

### Useful Functions

```javascript
// Map name
strcharinfo(3)  // Ex: "prontera"

// Coordinates
getmapxy(.@map$, .@x, .@y, 0)

// Players on map
getmapusers("prontera")  // Returns quantity

// Check map flags
getmapflag("prontera", mf_pvp)      // PvP?
getmapflag("prontera", mf_gvg)      // GvG?
getmapflag("prontera", mf_noteleport)  // Can teleport?
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Welcome Message

**Objective:** Greet player when entering main cities.

```javascript
-	script	CityWelcome	-1,{
end;

OnPCLoadMapEvent:
	// Wait for loading
	sleep2 800;
	
	// Get current map
	.@map$ = strcharinfo(3);
	
	// Specific messages per city
	switch (.@map$) {
	case "prontera":
		announce "Welcome to Prontera!", bc_self | bc_blue;
		dispbottom "Capital of the Rune-Midgarts Kingdom";
		break;
		
	case "geffen":
		announce "Magic City of Geffen!", bc_self | bc_blue;
		dispbottom "Magic Tower to the north";
		break;
		
	case "payon":
		announce "Welcome to Payon!", bc_self | bc_blue;
		dispbottom "Oriental mountain village";
		break;
		
	case "alberta":
		announce "Port of Alberta!", bc_self | bc_blue;
		dispbottom "Embark to Izlude to the south";
		break;
		
	case "morocc":
		announce "Desert of Morocc!", bc_self | bc_blue;
		dispbottom "Beware of sandstorms";
		break;
	}
	
	// Log
	debugmes "[MAP] " + strcharinfo(0) + " entered " + .@map$;
	
	end;
}
```

**Test:** Visit different cities and see the messages!

---

### Example 2: Intermediate - Exploration System

**Objective:** Reward players for discovering new maps.

```javascript
-	script	ExplorationSystem	-1,{
end;

OnPCLoadMapEvent:
	// ═══════════════════════════════════════
	// WAIT FOR LOADING
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// MAP INFORMATION
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	getmapxy(.@map$, .@x, .@y, 0);
	
	// ═══════════════════════════════════════
	// DISCOVERY SYSTEM
	// ═══════════════════════════════════════
	
	// Create unique key for map
	.@map_key$ = "visited_" + .@map$;
	
	// Check if already visited this map
	if (getd("#" + .@map_key$) == 0) {
		// FIRST VISIT!
		setd "#" + .@map_key$, 1;
		#total_maps_discovered++;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  📍 NEW MAP DISCOVERED!", bc_self | bc_green;
		announce "  " + .@map$, bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Visual effect
		specialeffect2 EF_ENHANCE;
		
		sleep2 1000;
		
		// Discovery reward
		.@reward_exp = 2000 + (BaseLevel * 100);
		getexp .@reward_exp, .@reward_exp / 2;
		
		dispbottom "Exploration Reward:";
		dispbottom "• " + .@reward_exp + " Base EXP";
		dispbottom "• Maps discovered: " + #total_maps_discovered;
		
		// Log
		debugmes "[EXPLORATION] " + strcharinfo(0) + " discovered " + .@map$;
		debugmes "[EXPLORATION] Total discovered: " + #total_maps_discovered;
	}
	
	// ═══════════════════════════════════════
	// VISIT COUNTER
	// ═══════════════════════════════════════
	
	.@visit_key$ = "visits_" + .@map$;
	setd "#" + .@visit_key$, getd("#" + .@visit_key$) + 1;
	
	// ═══════════════════════════════════════
	// EXPLORATION ACHIEVEMENTS
	// ═══════════════════════════════════════
	
	if (#total_maps_discovered == 5 && !#achievement_explorer_5) {
		#achievement_explorer_5 = 1;
		
		announce "★ ACHIEVEMENT: Novice Explorer!", bc_self | bc_blue;
		announce "Discovered 5 maps!", bc_self | bc_blue;
		
		getexp 10000, 5000;
		getitem 512, 20;  // 20x Red Potion
	}
	
	if (#total_maps_discovered == 20 && !#achievement_explorer_20) {
		#achievement_explorer_20 = 1;
		
		announce "★★ ACHIEVEMENT: Experienced Explorer!", bc_self | bc_blue;
		announce "Discovered 20 maps!", bc_self | bc_blue;
		
		getexp 50000, 25000;
		getitem 674, 5;  // 5x Mithril Coin
	}
	
	if (#total_maps_discovered == 50 && !#achievement_explorer_50) {
		#achievement_explorer_50 = 1;
		
		announce "★★★ ACHIEVEMENT: Master Explorer!", bc_self | bc_blue;
		announce "Discovered 50 maps!", bc_self | bc_blue;
		
		getexp 200000, 100000;
		getitem 674, 20;
	}
	
	// ═══════════════════════════════════════
	// MAP INFORMATION
	// ═══════════════════════════════════════
	
	sleep2 500;
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Map: ^0000FF" + .@map$ + "^000000";
	dispbottom "Players: ^00FF00" + getmapusers(.@map$) + "^000000";
	
	// Check special flags
	if (getmapflag(.@map$, mf_pvp)) {
		dispbottom "⚔️ ^FF0000PVP AREA ACTIVE^000000";
	}
	
	if (getmapflag(.@map$, mf_gvg)) {
		dispbottom "⚔️ ^FF0000GVG AREA ACTIVE^000000";
	}
	
	if (getmapflag(.@map$, mf_noteleport)) {
		dispbottom "⚠️ Teleport disabled";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	end;
}
```

**Features:**
- Map discovery system
- Rewards for first visit
- Visit counter per map
- Progressive achievements
- Contextual information

---

### Example 3: Advanced - Restrictions and Events per Map

**Objective:** Complete system with restrictions, auto-buff, and events.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED MAP LOAD SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AdvancedMapSystem	-1,{
end;

OnPCLoadMapEvent:
	// ═══════════════════════════════════════
	// WAIT FOR LOADING
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// COLLECT INFORMATION
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	.@level = BaseLevel;
	.@job = Class;
	getmapxy(.@map$, .@x, .@y, 0);
	
	// ═══════════════════════════════════════
	// LEVEL RESTRICTIONS PER DUNGEON
	// ═══════════════════════════════════════
	
	.@min_level = 0;
	.@warp_back_map$ = "";
	.@warp_back_x = 0;
	.@warp_back_y = 0;
	
	// Dungeons with restriction
	switch (.@map$) {
	// Geffen Dungeon
	case "gef_dun01":
		.@min_level = 20;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	case "gef_dun02":
		.@min_level = 40;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	case "gef_dun03":
		.@min_level = 60;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	// Payon Dungeon
	case "pay_dun00":
		.@min_level = 15;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun01":
		.@min_level = 30;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun02":
		.@min_level = 50;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun03":
		.@min_level = 70;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
	}
	
	// Check and apply restriction
	if (.@min_level > 0 && .@level < .@min_level) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		announce "  ⚠️ ACCESS DENIED!", bc_self | bc_red;
		announce "  Minimum level: " + .@min_level, bc_self | bc_red;
		announce "  Your level: " + .@level, bc_self | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		
		sleep2 2000;
		
		// Warp back
		warp .@warp_back_map$, .@warp_back_x, .@warp_back_y;
		
		debugmes "[MAP RESTRICT] " + strcharinfo(0) + " denied in " + .@map$ + " (Lv " + .@level + " < " + .@min_level + ")";
		
		end;
	}
	
	// ═══════════════════════════════════════
	// AUTO-BUFF BY AREA TYPE
	// ═══════════════════════════════════════
	
	// Cities (safe zone)
	if (.@map$ == "prontera" || .@map$ == "geffen" || 
	    .@map$ == "payon" || .@map$ == "alberta" ||
	    .@map$ == "izlude" || .@map$ == "morocc" ||
	    .@map$ == "comodo" || .@map$ == "umbala") {
		
		if (#auto_city_buff) {
			// City buffs
			sc_start SC_BLESSING, 120000, 10;
			sc_start SC_INCREASEAGI, 120000, 10;
			
			dispbottom "Auto-Buff for city applied!";
		}
		
		// Remove combat buffs
		sc_end SC_CONCENTRATION;
		sc_end SC_OVERTHRUST;
	}
	
	// Dungeons (danger zone)
	if (strnpcinfo(3, .@map$, "_dun") >= 0) {  // If name contains "_dun"
		if (#auto_dungeon_buff) {
			// Dungeon buffs
			sc_start SC_CONCENTRATION, 180000, 5;
			
			dispbottom "Auto-Buff for dungeon applied!";
		}
	}
	
	// ═══════════════════════════════════════
	// ACTIVE EVENTS ON MAP
	// ═══════════════════════════════════════
	
	if ($event_active && $event_map$ == .@map$) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  🎉 EVENT ACTIVE!", bc_self | bc_yellow;
		announce "  " + $event_name$, bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		dispbottom "Use @joinevent to participate!";
	}
	
	// ═══════════════════════════════════════
	// BOSS SPAWNS ON MAP
	// ═══════════════════════════════════════
	
	if ($boss_active && $boss_map$ == .@map$) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		announce "  ☠️ BOSS ACTIVE ON MAP!", bc_self | bc_red;
		announce "  " + $boss_name$, bc_self | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		
		// Alert effect
		specialeffect2 EF_SUI_EXPLOSION;
	}
	
	// ═══════════════════════════════════════
	// QUEST SYSTEM BY LOCATION
	// ═══════════════════════════════════════
	
	// Check if reached quest destination
	if (@quest_destination$ == .@map$) {
		announce "🎯 You reached the quest destination!", bc_self | bc_green;
		
		// Mark arrival
		@quest_reached_destination = 1;
		
		// Give arrival reward
		getexp 5000, 2500;
		
		dispbottom "Continue the quest by talking to local NPCs!";
	}
	
	// ═══════════════════════════════════════
	// TRACKING AND STATISTICS
	// ═══════════════════════════════════════
	
	// Save last map
	#previous_map$ = #current_map$;
	#current_map$ = .@map$;
	#last_map_change_time = gettimetick(2);
	
	// Increment map counter
	.@visit_key$ = "map_visits_" + .@map$;
	setd "#" + .@visit_key$, getd("#" + .@visit_key$) + 1;
	
	// ═══════════════════════════════════════
	// SPECIAL WARNINGS PER MAP
	// ═══════════════════════════════════════
	
	switch (.@map$) {
	case "pvp_y_1-1":
	case "pvp_y_1-2":
	case "pvp_y_1-3":
		announce "⚔️ YOU ENTERED PVP AREA!", bc_self | bc_red;
		announce "Deaths here have penalty!", bc_self | bc_red;
		break;
		
	case "guild_vs1":
	case "guild_vs2":
	case "guild_vs3":
		announce "⚔️ GVG ARENA!", bc_self | bc_red;
		announce "War between Guilds!", bc_self | bc_red;
		break;
	}
	
	// ═══════════════════════════════════════
	// ANTI-EXPLOIT PROTECTION
	// ═══════════════════════════════════════
	
	// Detect very fast map changes (possible bot/exploit)
	if (#last_map_change_time > 0) {
		.@time_diff = gettimetick(2) - #last_map_change_time;
		
		if (.@time_diff < 2) {  // Less than 2 seconds
			@fast_map_changes++;
			
			if (@fast_map_changes >= 10) {
				// Possible exploit
				announce "⚠️ Very fast map changes detected!", bc_self | bc_yellow;
				
				debugmes "[SECURITY] Possible exploit from " + strcharinfo(0) + ": " + @fast_map_changes + " fast changes";
				
				@fast_map_changes = 0;
			}
		} else {
			// Reset counter
			@fast_map_changes = 0;
		}
	}
	
	// ═══════════════════════════════════════
	// FINAL INFORMATION
	// ═══════════════════════════════════════
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Map: ^0000FF" + .@map$ + "^000000";
	dispbottom "Players: ^00FF00" + getmapusers(.@map$) + "^000000";
	
	if (.@min_level > 0) {
		dispbottom "Recommended Level: ^FFD700" + .@min_level + "+^000000";
	}
	
	.@visits = getd("#" + .@visit_key$);
	if (.@visits > 1) {
		dispbottom "Visits: " + .@visits + "x";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// ═══════════════════════════════════════
	// DETAILED LOG
	// ═══════════════════════════════════════
	
	debugmes "[MAP LOAD] Player: " + strcharinfo(0);
	debugmes "[MAP LOAD] Map: " + .@map$ + " (" + .@x + "," + .@y + ")";
	debugmes "[MAP LOAD] From: " + #previous_map$;
	debugmes "[MAP LOAD] Players in map: " + getmapusers(.@map$);
	
	end;
}

// ═══════════════════════════════════════
// EXPLORATION STATISTICS NPC
// ═══════════════════════════════════════

prontera,165,150,4	script	Explorer Stats	4_F_SISTER	{
	mes "[Exploration Statistics]";
	mes "View your progress?";
	next;
	
	mes "[Your Progress]";
	mes " ";
	mes "^FFD700Exploration:^000000";
	mes "• Maps Discovered: ^00FF00" + #total_maps_discovered + "^000000";
	mes " ";
	
	// List some visited maps
	mes "^FFD700Top Visited Maps:^000000";
	
	.@count = 0;
	.@maps$[0] = "prontera";
	.@maps$[1] = "geffen";
	.@maps$[2] = "payon";
	.@maps$[3] = "alberta";
	.@maps$[4] = "morocc";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@visits = getd("#map_visits_" + .@maps$[.@i]);
		if (.@visits > 0) {
			mes "• " + .@maps$[.@i] + ": " + .@visits + "x";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "^999999No maps visited yet^000000";
	}
	
	next;
	
	mes "[Achievements]";
	mes " ";
	
	if (#achievement_explorer_5) {
		mes "^00FF00✓^000000 Novice Explorer (5 maps)";
	} else {
		mes "^999999✗ Novice Explorer (5 maps)^000000";
	}
	
	if (#achievement_explorer_20) {
		mes "^00FF00✓^000000 Experienced Explorer (20 maps)";
	} else {
		mes "^999999✗ Experienced Explorer (20 maps)^000000";
	}
	
	if (#achievement_explorer_50) {
		mes "^00FF00✓^000000 Master Explorer (50 maps)";
	} else {
		mes "^999999✗ Master Explorer (50 maps)^000000";
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Map Restriction)

```javascript
if (.@min_level > 0 && .@level < .@min_level) {
```
**→** Checks if there's restriction AND if player doesn't meet it  
**→** `&&` = AND operator (both conditions must be true)

```javascript
	announce "  Minimum level: " + .@min_level, bc_self | bc_red;
	announce "  Your level: " + .@level, bc_self | bc_red;
```
**→** Clear feedback: shows requirement and current status  
**→** Player knows exactly what they need

```javascript
	sleep2 2000;
	warp .@warp_back_map$, .@warp_back_x, .@warp_back_y;
```
**→** 2s delay for player to read message  
**→** Then teleports back to city

```javascript
	end;
```
**→** **CRITICAL:** Exits script immediately  
**→** Prevents processing rest of code (buff, information, etc.)

---

## 🎯 Real Use Cases

### When to Use OnPCLoadMapEvent?

✅ **Welcome Messages**
```javascript
// Personalize each area
```

✅ **Access Restrictions**
```javascript
// Minimum level, specific class
```

✅ **Exploration System**
```javascript
// Reward discovery
```

✅ **Auto-Buff by Location**
```javascript
// City = social buff
// Dungeon = combat buff
```

✅ **Danger Warnings**
```javascript
// PvP, GvG, active boss
```

### When NOT to Use?

❌ **Very Heavy Code**
```javascript
// OnPCLoadMapEvent triggers often
// Avoid giant loops
```

❌ **For Actions Within Map**
```javascript
// Use area triggers
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Using sleep2

```javascript
// ✗ PROBLEM:
OnPCLoadMapEvent:
	dispbottom "Welcome!";
	// Message may not appear (client loading)
```

```javascript
// ✓ CORRECT:
OnPCLoadMapEvent:
	sleep2 800;  // Wait for loading
	dispbottom "Welcome!";
```

---

### Error 2: Infinite Warp Loop

```javascript
// ✗ DANGER:
OnPCLoadMapEvent:
	if (BaseLevel < 50) {
		warp "prontera", 150, 150;
		// If prontera ALSO has restriction = loop!
	}
```

```javascript
// ✓ SAFE:
OnPCLoadMapEvent:
	.@map$ = strcharinfo(3);
	
	// Only dungeons have restriction
	if (.@map$ == "pay_dun03" && BaseLevel < 50) {
		warp "payon", 152, 75;  // Safe city
	}
```

---

### Error 3: Forgetting to Save Previous Map

```javascript
// ✗ PROBLEM:
OnPCLoadMapEvent:
	.@map$ = strcharinfo(3);
	// How to know where they came from?
```

```javascript
// ✓ BETTER:
OnPCLoadMapEvent:
	#previous_map$ = #current_map$;  // Save previous
	#current_map$ = strcharinfo(3);  // Update current
	
	// Now can use #previous_map$!
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Unique Map Counter

**Objective:** Count how many different maps the player visited

**Requirements:**
- Array of visited maps
- Check if map is already in array
- Add if new
- Show total

---

### Challenge 2: Intermediate - Map Toll

**Objective:** Charge Zeny to enter certain maps

**Requirements:**
- List of premium maps
- Cost of 10,000 Zeny
- Check if player has Zeny
- Warp back if they don't
- Deduct Zeny if they do

---

### Challenge 3: Advanced - Map of the Day

**Objective:** One random map per day gives bonus

**Requirements:**
- Choose random map daily (OnClock0000)
- On entering map of the day: +50% EXP for 1 hour
- Announce which is the map of the day
- NPC that shows map of the day
- Special reward if completing quest there

---

## 📚 Lesson Summary

You learned:

✅ **OnPCLoadMapEvent** = triggers when changing maps  
✅ `strcharinfo(3)` = current map name  
✅ `getmapxy()` = coordinates on map  
✅ `getmapusers()` = players on map  
✅ `getmapflag()` = check map flags  
✅ Exploration and discovery system  
✅ Access restrictions by level  
✅ Contextual auto-buff by location  
✅ Detect active events on map  
✅ Tracking of visited maps  

### Verification Checklist

- [ ] Can I create basic OnPCLoadMapEvent?
- [ ] Do I understand how to get current map?
- [ ] Can I create level restrictions?
- [ ] Can I implement exploration system?
- [ ] Can I apply auto-buff by map type?
- [ ] Do I understand how to avoid warp loops?
- [ ] Can I use getmapflag()?

---

## 🔗 Next Steps

**Next Lesson:** [OnNPCKillEvent - Monster Kill Events](lesson-06-onnpckill.md)

In the next lesson you will learn:
- OnNPCKillEvent when killing monster
- Kill tracking by type
- Bounty system (rewards)
- Kill streaks and combos
- Integration with hunting quests

**Get ready to:** Create rewarding hunting systems!

---

**[→ Next Lesson: OnNPCKillEvent](lesson-06-onnpckill.md)**

[← Previous Lesson: OnPCDieEvent](lesson-04-onpcdie.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
