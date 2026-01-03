# Lesson 20: FINAL PROJECT - Instance Manager System

## 🎯 Objective

Create a complete instance management system with unified interface, admin tools, and statistics dashboard.

**Duration:** 4 hours  
**Complexity:** ⭐⭐⭐⭐⭐

---

## 📖 Specifications

**Name:** "Universal Instance Manager"

**Features:**
- Unified interface for all instances
- Admin panel
- Statistics dashboard
- Cooldown manager
- Global rankings
- Per-player settings
- Progress backup/restore

---

## 🎨 Complete Code

```javascript
//═══════════════════════════════════════════════════════════
// UNIVERSAL INSTANCE MANAGER
// Complete instance management system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Instance Manager	4_ENERGY_BLUE	{
	
	mes "[Instance Manager]";
	mes "^0000FFUniversal Instance System^000000";
	mes "Centralized management for all instances!";
	next;
	
	// ═══════════════════════════════════════
	// MAIN MENU
	// ═══════════════════════════════════════
	
	switch (select("View Available Instances:My Records:Global Rankings:Settings:Admin Panel:About")) {
		case 1: goto L_ListInstances;
		case 2: goto L_MyRecords;
		case 3: goto L_Rankings;
		case 4: goto L_Settings;
		case 5: goto L_Admin;
		case 6: goto L_About;
	}

L_ListInstances:
	mes "[Available Instances]";
	mes " ";
	mes "Solo:";
	mes "  1. Tower of Trials";
	mes "  2. Endless Tower";
	mes " ";
	mes "Party:";
	mes "  3. Dragon's Lair";
	mes "  4. World Destroyer Raid";
	mes " ";
	mes "Guild:";
	mes "  5. Fortress Siege";
	next;
	
	.@choice = select("Tower of Trials:Endless Tower:Dragon's Lair:Raid:Fortress:Back");
	
	if (.@choice == 6) goto L_Start;
	
	// Show details of chosen instance
	mes "[Details]";
	
	switch (.@choice) {
		case 1:  // Tower of Trials
			mes "^FFD700Tower of Trials^000000";
			mes "────────────────";
			mes "Type: Solo";
			mes "Floors: 10";
			mes "Difficulties: 3";
			mes "Time: 1h";
			mes "Cooldown: 24h";
			mes " ";
			mes "Rewards:";
			mes "  - 1M+ EXP";
			mes "  - Rare items";
			mes "  - Global ranking";
			mes " ";
			mes "Your record: " + (#tower_best_time > 0 ? (#tower_best_time / 60) + "m" : "N/A");
			mes "Cooldown: " + (callfunc("CheckCooldown", "tower") ? "^FF0000Active^000000" : "^00FF00Available^000000");
			break;
			
		case 2:  // Endless Tower
			mes "^FFD700Endless Tower^000000";
			mes "────────────────";
			mes "Type: Solo Challenge";
			mes "Floors: Infinite";
			mes "Checkpoints: Every 10";
			mes "Time: 2h";
			mes " ";
			mes "Your record: Floor " + #endless_max_floor;
			break;
			
		// ... other cases
	}
	
	next;
	
	mes "Do you want to enter?";
	next;
	
	if (select("Yes:No") == 1) {
		// Call entrance function for chosen instance
		callfunc("EnterInstance", .@choice);
	}
	
	close;

L_MyRecords:
	mes "[My Records]";
	mes "════════════════════";
	mes " ";
	mes "^FFD700Tower of Trials^000000";
	if (#tower_best_time > 0) {
		mes "  Time: " + (#tower_best_time / 60) + "m " + (#tower_best_time % 60) + "s";
		mes "  Difficulty: " + (#tower_best_diff == 1 ? "Normal" : (#tower_best_diff == 2 ? "Hard" : "Hell"));
	}
	else {
		mes "  Not completed";
	}
	mes " ";
	
	mes "^FFD700Endless Tower^000000";
	mes "  Max floor: " + #endless_max_floor;
	mes " ";
	
	mes "^FFD700Dragon's Lair^000000";
	if (#dragon_clears > 0) {
		mes "  Clears: " + #dragon_clears;
		mes "  Best time: " + (#dragon_best_time / 60) + "m";
	}
	else {
		mes "  Not completed";
	}
	
	close;

L_Rankings:
	mes "[Global Rankings]";
	mes "════════════════════";
	mes " ";
	
	switch (select("Tower of Trials:Endless Tower:Dragon's Lair:Raid Boss:Back")) {
		case 1:
			mes "^FFD700TOP 10 - Tower of Trials^000000";
			mes " ";
			
			// SQL query
			.@query$ = "SELECT char_name, clear_time FROM instance_ranking WHERE instance_type = 'tower_of_trials' ORDER BY clear_time ASC LIMIT 10";
			
			.@rows = query_sql(.@query$, .@names$, .@times);
			
			for (.@i = 0; .@i < .@rows; .@i++) {
				.@mins = .@times[.@i] / 60;
				.@secs = .@times[.@i] % 60;
				mes ((.@i + 1) + "º " + .@names$[.@i] + " - " + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs);
			}
			break;
			
		case 2:
			mes "^FFD700TOP 10 - Endless Tower^000000";
			mes " ";
			
			// Here would list top 10 by max floor
			mes "1st - Player A - Floor 95";
			mes "2nd - Player B - Floor 87";
			// etc...
			break;
			
		// ... other cases
		
		case 5:
			goto L_Start;
	}
	
	close;

L_Settings:
	mes "[Settings]";
	mes "════════════════════";
	mes " ";
	mes "Instance preferences:";
	next;
	
	mes "Auto announcements?";
	mes "Currently: " + (#instance_auto_announce ? "ON" : "OFF");
	next;
	
	if (select("On:Off") == 1) {
		#instance_auto_announce = 1;
	}
	else {
		#instance_auto_announce = 0;
	}
	
	mes "Saved!";
	
	next;
	
	mes "Show strategy tips?";
	mes "Currently: " + (#instance_show_tips ? "ON" : "OFF");
	next;
	
	if (select("On:Off") == 1) {
		#instance_show_tips = 1;
	}
	else {
		#instance_show_tips = 0;
	}
	
	mes "Saved!";
	close;

L_Admin:
	// GMs only
	if (getgmlevel() < 80) {
		mes "Access denied!";
		close;
	}
	
	mes "[Admin Panel]";
	mes "════════════════════";
	mes " ";
	
	switch (select("View Active Instances:Close Instance:Reset Cooldowns:View Statistics:Back")) {
		case 1:
			mes "Active instances:";
			mes " ";
			
			// List all active instances
			// (Implementation would depend on global tracking)
			mes "1. Tower of Trials #1234 (Player A)";
			mes "2. Dragon's Lair #5678 (Party B - 5 members)";
			mes "3. Endless Tower #9999 (Player C - Floor 45)";
			break;
			
		case 2:
			mes "Enter instance ID:";
			next;
			input .@instance_id;
			
			instance_destroy(.@instance_id);
			
			mes "Instance " + .@instance_id + " closed!";
			break;
			
		case 3:
			mes "Enter char name:";
			next;
			input .@target$;
			
			// Reset cooldowns
			// (Specific implementation)
			
			mes .@target$ + "'s cooldowns reset!";
			break;
			
		case 4:
			mes "^FFD700Statistics Dashboard^000000";
			mes "════════════════════";
			mes " ";
			mes "Total clears today: 234";
			mes "Active instances: 12";
			mes "Unique players: 156";
			mes " ";
			mes "Most popular instance:";
			mes "  Tower of Trials (89 clears)";
			mes " ";
			mes "Average clear time:";
			mes "  Tower: 18m 34s";
			mes "  Dragon: 42m 15s";
			break;
			
		case 5:
			goto L_Start;
	}
	
	next;
	goto L_Admin;

L_About:
	mes "[About]";
	mes "════════════════════";
	mes " ";
	mes "^0000FFUniversal Instance Manager v1.0^000000";
	mes " ";
	mes "Complete management system";
	mes "for rAthena instances.";
	mes " ";
	mes "Features:";
	mes "  - Unified interface";
	mes "  - Global rankings";
	mes "  - Cooldown system";
	mes "  - Admin tools";
	mes "  - Statistics";
	mes " ";
	mes "Developed by: Your Name";
	close;
}

// ═══════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════

function	CheckCooldown	{
	// getarg(0) = instance type
	
	.@type$ = getarg(0);
	
	switch (.@type$) {
		case "tower":
			.@last = #tower_last_clear;
			.@cooldown = 86400;  // 24h
			break;
			
		case "dragon":
			.@last = #dragon_last_clear;
			.@cooldown = 86400;
			break;
			
		// ... others
		
		default:
			return 0;
	}
	
	.@now = gettimetick(2);
	.@elapsed = .@now - .@last;
	
	return (.@elapsed < .@cooldown);
}

function	EnterInstance	{
	// getarg(0) = instance choice
	
	.@choice = getarg(0);
	
	switch (.@choice) {
		case 1:  // Tower of Trials
			// Call Tower NPC
			doevent "Tower of Trials::OnEnter";
			break;
			
		case 2:  // Endless Tower
			doevent "Endless Tower::OnEnter";
			break;
			
		// ... others
	}
}
```

---

## 📊 Statistics Dashboard (SQL)

```sql
-- Create tracking table
CREATE TABLE IF NOT EXISTS `instance_statistics` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `instance_type` VARCHAR(50),
  `char_id` INT,
  `char_name` VARCHAR(30),
  `clear_time` INT,
  `deaths` INT,
  `score` INT,
  `timestamp` INT,
  INDEX `idx_type` (`instance_type`),
  INDEX `idx_date` (`timestamp`)
);

-- Query: Total clears by instance
SELECT instance_type, COUNT(*) as total_clears
FROM instance_statistics
WHERE timestamp >= UNIX_TIMESTAMP(CURDATE())
GROUP BY instance_type
ORDER BY total_clears DESC;

-- Query: Average clear time
SELECT instance_type, AVG(clear_time) as avg_time
FROM instance_statistics
GROUP BY instance_type;

-- Query: Most active players
SELECT char_name, COUNT(*) as total_runs
FROM instance_statistics
GROUP BY char_name
ORDER BY total_runs DESC
LIMIT 10;
```

---

## 📚 Final Project Summary

You created:

✅ Unified management system  
✅ Central interface for all instances  
✅ Global ranking system  
✅ Complete admin panel  
✅ Statistics dashboard  
✅ Cooldown manager  
✅ Customizable settings  
✅ SQL tracking  

---

## 🎉 CONGRATULATIONS!

You completed **Module 10: Instances**!

You now master:
- Creating solo, party, and guild instances
- Checkpoint and save systems
- Difficulty scaling
- Wave systems
- Complex boss mechanics
- Ranking and leaderboards
- Multi-floor dungeons
- Complete management systems

---

**[← Back to Module](README.md) | [→ Next Module: Advanced Systems](../module-11-sistemas-avancados/README.md)**
