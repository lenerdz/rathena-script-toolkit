# Lesson 13: Fog of War Map System

## 🎯 Lesson Objective

Create a "fog of war" system where map areas are revealed as the player explores, encouraging exploration.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 What is Fog of War?

**Fog of War** is when parts of the map stay "dark" until you visit them.

### Analogy: Classic RPGs

```
Initial Map (all dark):
████████████████
████████████████
████[🧍]████████
████████████████

After exploring a bit:
████████████████
██░░░░░░░░██████
██░[🧍]░░░██████
██░░░░░░░░██████
```

- **█** = Unexplored area (dark)
- **░** = Explored area (revealed)
- **🧍** = Player

---

## 🎓 How to Implement in rAthena

Since rAthena doesn't have native fog of war, we simulate with:

1. **Discovery variables** (cell grid)
2. **Visual messages** when discovering new areas
3. **Progress map** showing % explored
4. **Rewards** for exploration

### Grid System

Divide map into sectors:

```
Prontera divided into 9 sectors (3x3):
┌─────┬─────┬─────┐
│ 0,0 │ 0,1 │ 0,2 │
├─────┼─────┼─────┤
│ 1,0 │ 1,1 │ 1,2 │
├─────┼─────┼─────┤
│ 2,0 │ 2,1 │ 2,2 │
└─────┴─────┴─────┘
```

Each sector can be **discovered** or **not discovered**.

---

## 💡 Basic System

```javascript
//═══════════════════════════════════════════════════════════
// FOG OF WAR SYSTEM
//═══════════════════════════════════════════════════════════

-	script	FogOfWar_System	-1,{
end;

OnInit:
	// Define map and sectors
	.map_name$ = "prontera";
	
	// Map size (approximate)
	.map_width = 300;
	.map_height = 300;
	
	// Divide into 5x5 grid (25 sectors)
	.grid_cols = 5;
	.grid_rows = 5;
	
	// Calculate sector size
	.sector_width = .map_width / .grid_cols;   // 60
	.sector_height = .map_height / .grid_rows; // 60
	
	debugmes "[FOG] System started - Grid " + .grid_cols + "x" + .grid_rows;
	end;

OnPCLoadMapEvent:
	// Check if on monitored map
	if (strcharinfo(3) != getvariableofnpc(.map_name$, "FogOfWar_System")) {
		end;
	}
	
	// Start periodic check
	addtimer 2000, "FogOfWar_System::OnCheckPosition";
	end;

OnCheckPosition:
	// Check if still on map
	if (strcharinfo(3) != getvariableofnpc(.map_name$, "FogOfWar_System")) {
		end;
	}
	
	// Get current position
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Calculate which sector is in
	.@sector_width = getvariableofnpc(.sector_width, "FogOfWar_System");
	.@sector_height = getvariableofnpc(.sector_height, "FogOfWar_System");
	
	.@sector_col = .@x / .@sector_width;
	.@sector_row = .@y / .@sector_height;
	
	// Create unique sector ID
	.@sector_id = (.@sector_row * 5) + .@sector_col;
	
	// Check if already discovered this sector
	.@bit = (1 << .@sector_id);
	
	if (!(#fog_prontera & .@bit)) {
		// New sector discovered!
		#fog_prontera |= .@bit;
		
		announce "════════════════════════════════", bc_self | bc_blue;
		announce "  🗺️ AREA DISCOVERED!", bc_self | bc_blue;
		announce "  Sector [" + .@sector_col + "," + .@sector_row + "]", bc_self | bc_blue;
		announce "════════════════════════════════", bc_self | bc_blue;
		
		// Discovery sound
		// soundeffect "discovery.wav", 0;
		
		// Calculate progress
		.@discovered = 0;
		for (.@i = 0; .@i < 25; .@i++) {
			if (#fog_prontera & (1 << .@i)) {
				.@discovered++;
			}
		}
		
		.@percentage = (.@discovered * 100) / 25;
		
		dispbottom "Exploration: " + .@percentage + "% (" + .@discovered + "/25 sectors)";
		
		// Exploration reward
		if (.@percentage == 100 && #fog_prontera_complete == 0) {
			#fog_prontera_complete = 1;
			
			announce "════════════════════════════════", bc_self | bc_yellow;
			announce "  🏆 MAP 100% EXPLORED!", bc_self | bc_yellow;
			announce "  Special Reward!", bc_self | bc_yellow;
			announce "════════════════════════════════", bc_self | bc_yellow;
			
			getexp 100000, 50000;
			Zeny += 50000;
			
			announce strcharinfo(0) + " explored 100% of Prontera!", bc_all | bc_blue;
		}
		
		debugmes "[FOG] " + strcharinfo(0) + " discovered sector " + .@sector_id + " (" + .@percentage + "%)";
	}
	
	// Continue checking
	addtimer 2000, "FogOfWar_System::OnCheckPosition";
	end;
}

// NPC to view progress
prontera,150,150,4	script	Map Explorer	4_M_SAGE_C	{
	mes "[Map Explorer]";
	mes "Exploration Viewer!";
	next;
	
	// Calculate progress
	.@discovered = 0;
	for (.@i = 0; .@i < 25; .@i++) {
		if (#fog_prontera & (1 << .@i)) {
			.@discovered++;
		}
	}
	
	.@percentage = (.@discovered * 100) / 25;
	
	mes "[Prontera Exploration]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Sectors discovered:";
	mes "^0000FF" + .@discovered + "/25^000000 (" + .@percentage + "%)";
	mes " ";
	
	// Progress bar
	.@filled = .@percentage / 10;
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
	
	// Show visual map
	mes "[Exploration Map]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Grid 5x5:";
	mes " ";
	
	for (.@row = 0; .@row < 5; .@row++) {
		.@line$ = "";
		
		for (.@col = 0; .@col < 5; .@col++) {
			.@sector_id = (.@row * 5) + .@col;
			
			if (#fog_prontera & (1 << .@sector_id)) {
				.@line$ += "^00FF00■^000000 ";  // Discovered (green)
			} else {
				.@line$ += "^808080■^000000 ";  // Not discovered (gray)
			}
		}
		
		mes .@line$;
	}
	
	next;
	
	// Options
	mes "[Map Explorer]";
	mes "Options:";
	next;
	
	switch(select("View Tips:Reset Progress (GM):Exit")) {
		case 1:
			mes "[Tips]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "• Walk through entire map";
			mes "• Explore corners and edges";
			mes "• Each visited area is saved";
			mes "• 100% = Special reward!";
			next;
			break;
			
		case 2:
			if (getgmlevel() < 90) {
				mes "Restricted access!";
				next;
				break;
			}
			
			#fog_prontera = 0;
			#fog_prontera_complete = 0;
			
			mes "Progress reset!";
			next;
			break;
			
		case 3:
			mes "Goodbye!";
			break;
	}
	
	close;
}
```

---

## 🎨 Multi-Map System

Expand to multiple maps:

```javascript
//═══════════════════════════════════════════════════════════
// FOG OF WAR - MULTIPLE MAPS
//═══════════════════════════════════════════════════════════

-	script	MultiFog_System	-1,{
end;

OnInit:
	// Define monitored maps
	setarray .maps$[0], "prontera", "geffen", "payon";
	setarray .grid_sizes[0], 25, 16, 16;  // 5x5, 4x4, 4x4
	
	debugmes "[MULTIFOG] System active - " + getarraysize(.maps$) + " maps";
	end;

OnPCLoadMapEvent:
	.@current_map$ = strcharinfo(3);
	
	// Check if on any monitored map
	for (.@i = 0; .@i < getarraysize(getvariableofnpc(.maps$, "MultiFog_System")); .@i++) {
		if (.@current_map$ == getvariableofnpc(.maps$[.@i], "MultiFog_System")) {
			// Save which map is on
			@current_fog_map = .@i;
			
			// Start checking
			addtimer 2000, "MultiFog_System::OnCheckPosition";
			end;
		}
	}
	
	end;

OnCheckPosition:
	// Check progress based on current map
	// (implementation similar to previous, but using @current_fog_map)
	
	end;
}

prontera,155,150,4	script	World Explorer	4_F_SISTER	{
	mes "[World Explorer]";
	mes "World Exploration!";
	next;
	
	mes "[Progress by Map]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Prontera (25 sectors)
	.@prt_count = 0;
	for (.@i = 0; .@i < 25; .@i++) {
		if (#fog_prontera & (1 << .@i)) .@prt_count++;
	}
	mes "Prontera: ^0000FF" + .@prt_count + "/25^000000 (" + ((.@prt_count * 100) / 25) + "%)";
	
	// Geffen (16 sectors)
	.@gef_count = 0;
	for (.@i = 0; .@i < 16; .@i++) {
		if (#fog_geffen & (1 << .@i)) .@gef_count++;
	}
	mes "Geffen: ^0000FF" + .@gef_count + "/16^000000 (" + ((.@gef_count * 100) / 16) + "%)";
	
	// Payon (16 sectors)
	.@pay_count = 0;
	for (.@i = 0; .@i < 16; .@i++) {
		if (#fog_payon & (1 << .@i)) .@pay_count++;
	}
	mes "Payon: ^0000FF" + .@pay_count + "/16^000000 (" + ((.@pay_count * 100) / 16) + "%)";
	
	mes " ";
	
	// Total
	.@total_discovered = .@prt_count + .@gef_count + .@pay_count;
	.@total_sectors = 25 + 16 + 16;  // 57
	.@total_percentage = (.@total_discovered * 100) / .@total_sectors;
	
	mes "^FFD700World Total: " + .@total_percentage + "%^000000";
	next;
	
	// Reward for 100% world
	if (.@total_percentage == 100 && #world_explorer_title == 0) {
		#world_explorer_title = 1;
		
		mes "[World Explorer]";
		mes "^FFD700═══════════════════════^000000";
		mes "^FFD700  TITLE UNLOCKED!^000000";
		mes "^FFD700═══════════════════════^000000";
		mes " ";
		mes "You are now a";
		mes "^FFD700⭐ WORLD EXPLORER ⭐^000000";
		mes " ";
		mes "Reward:";
		mes "• 500,000 EXP";
		mes "• 250,000 Zeny";
		mes "• Legendary Item";
		next;
		
		getexp 500000, 250000;
		Zeny += 250000;
		getitem 607, 5;  // 5x Yggdrasil Berry
		
		announce "════════════════════════════════", bc_all | bc_yellow;
		announce "  " + strcharinfo(0) + " is now a", bc_all | bc_yellow;
		announce "  ⭐ WORLD EXPLORER ⭐", bc_all | bc_yellow;
		announce "════════════════════════════════", bc_all | bc_yellow;
	}
	
	close;
}
```

---

## 💎 System with Secret Areas

```javascript
prontera,160,150,4	script	Secret Finder	4_M_BARBER	{
	mes "[Secret Finder]";
	mes "Secret Area Hunter!";
	next;
	
	// Define secret areas (specific sectors)
	setarray .@secret_sectors[0], 0, 4, 20, 24;  // Map corners
	
	mes "[Secret Areas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "4 secret areas in Prontera!";
	mes "Explore the map corners.";
	mes " ";
	
	.@found = 0;
	for (.@i = 0; .@i < 4; .@i++) {
		.@sector = .@secret_sectors[.@i];
		
		if (#fog_prontera & (1 << .@sector)) {
			mes "✓ ^00FF00Sector " + .@sector + " discovered^000000";
			.@found++;
		} else {
			mes "✗ ^808080Sector " + .@sector + " not found^000000";
		}
	}
	
	mes " ";
	mes "Progress: ^0000FF" + .@found + "/4^000000";
	next;
	
	// Reward for finding all
	if (.@found == 4 && #secret_finder_reward == 0) {
		#secret_finder_reward = 1;
		
		mes "[Secret Finder]";
		mes "^00FF00ALL SECRET AREAS^000000";
		mes "^00FF00HAVE BEEN DISCOVERED!^000000";
		mes " ";
		mes "Reward:";
		mes "• 200,000 EXP";
		mes "• Title: Secret Explorer";
		next;
		
		getexp 200000, 100000;
		announce strcharinfo(0) + " found all secret areas!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Fog of War concept  
✅ Grid system to divide map  
✅ Automatic sector discovery  
✅ Visual progress with map  
✅ Multi-map system  
✅ Special secret areas  
✅ Exploration rewards  
✅ Titles and achievements  

---

## 🔜 Next Lesson

In the next lesson we'll create a **Complete Fast Travel System**, integrating waypoints, quests and fog of war!

---

**[→ Next Lesson: Complete Fast Travel System](lesson-14-fast-travel.md)**

[← Previous Lesson](lesson-12-navegacao-quest.md) | [Back to Module](README.md)
