# Lesson 04: Guild vs Guild Systems (Advanced GvG)

## 🎯 Lesson Objective

Implement advanced Guild vs Guild systems, GvG arena, war rankings, and combat statistics between guilds.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 GvG vs WoE - Differences

### War of Emperium (WoE):
```
Objective: Conquer CASTLES
Schedule: Server programmed
Location: Specific castle maps
Reward: Castle + treasure
```

### Guild vs Guild (GvG):
```
Objective: BATTLE between guilds
Schedule: Whenever desired (arena)
Location: Custom arena
Reward: Points/ranking/items
```

### Analogy:

```
WOE = TERRITORIAL WAR
"Let's conquer this castle!"

GVG = TOURNAMENT/DUEL
"Let's fight and see who's better!"
```

---

## 💡 GvG Arena Concepts

### Complete System:

```
1. Guilds register
    ↓
2. Matchmaking system
    ↓
3. Teleported to arena
    ↓
4. Battle (time limit or death match)
    ↓
5. Winner determined
    ↓
6. Points/Rewards
    ↓
7. Update ranking
```

### Battle Modes:

```
DEATH MATCH:
- Kill all enemies
- Last guild alive wins

TIME LIMIT:
- X minutes of battle
- Most kills wins

CAPTURE THE FLAG:
- Get enemy flag
- Bring to your base

EMPERIUM BREAK:
- Break enemy emperium
- Similar to WoE but PvP
```

---

## 🎨 Complete GvG Arena System

### SQL Structure:

```sql
-- GvG matches table
CREATE TABLE IF NOT EXISTS `gvg_matches` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `guild1_id` INT NOT NULL,
  `guild1_name` VARCHAR(24) NOT NULL,
  `guild2_id` INT NOT NULL,
  `guild2_name` VARCHAR(24) NOT NULL,
  `winner_id` INT DEFAULT 0,
  `guild1_kills` INT DEFAULT 0,
  `guild2_kills` INT DEFAULT 0,
  `mode` VARCHAR(20) NOT NULL,
  `start_time` INT NOT NULL,
  `end_time` INT DEFAULT 0,
  `status` VARCHAR(20) DEFAULT 'waiting',
  INDEX `idx_guilds` (`guild1_id`, `guild2_id`),
  INDEX `idx_time` (`start_time`)
) ENGINE=MyISAM;

-- Guild ranking
CREATE TABLE IF NOT EXISTS `gvg_ranking` (
  `guild_id` INT PRIMARY KEY,
  `guild_name` VARCHAR(24) NOT NULL,
  `wins` INT DEFAULT 0,
  `losses` INT DEFAULT 0,
  `draws` INT DEFAULT 0,
  `total_kills` INT DEFAULT 0,
  `total_deaths` INT DEFAULT 0,
  `points` INT DEFAULT 0,
  `rating` INT DEFAULT 1000,
  INDEX `idx_points` (`points` DESC),
  INDEX `idx_rating` (`rating` DESC)
) ENGINE=MyISAM;

-- Player statistics
CREATE TABLE IF NOT EXISTS `gvg_player_stats` (
  `char_id` INT PRIMARY KEY,
  `char_name` VARCHAR(30) NOT NULL,
  `guild_id` INT NOT NULL,
  `kills` INT DEFAULT 0,
  `deaths` INT DEFAULT 0,
  `assists` INT DEFAULT 0,
  `mvp_count` INT DEFAULT 0,
  INDEX `idx_kills` (`kills` DESC)
) ENGINE=MyISAM;
```

### GvG Registration NPC:

```javascript
//═══════════════════════════════════════════════════════════
// GVG ARENA REGISTRATION
//═══════════════════════════════════════════════════════════

prontera,180,190,4	script	GvG Arena	4_M_KNIGHT_GOLD	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[GvG Arena]";
		mes "Guild members only!";
		close;
	}
	
	// Check if Guild Master
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "[GvG Arena]";
		mes "Only Guild Master can";
		mes "register guild for GvG!";
		close;
	}
	
	mes "[GvG Arena]";
	mes "^0000FFGuild vs Guild Arena^000000";
	mes "════════════════════";
	mes " ";
	mes "Guild: ^FFD700" + getguildname(.@guild_id) + "^000000";
	next;
	
	mes "[GvG Arena]";
	mes "What would you like to do?";
	next;
	
	switch (select("Challenge Guild:View Matchmaking:View Ranking:My Statistics:Cancel")) {
		case 1: goto L_Challenge;
		case 2: goto L_Matchmaking;
		case 3: goto L_Ranking;
		case 4: goto L_MyStats;
		case 5: close;
	}

L_Challenge:
	mes "[GvG Arena]";
	mes "Choose battle mode:";
	next;
	
	switch (select("Death Match (5v5):Time Limit (10 min):Capture Flag:Back")) {
		case 1: .@mode$ = "DEATHMATCH"; .@mode_name$ = "Death Match 5v5"; break;
		case 2: .@mode$ = "TIMELIMIT"; .@mode_name$ = "Time Limit 10min"; break;
		case 3: .@mode$ = "CTF"; .@mode_name$ = "Capture the Flag"; break;
		case 4: goto L_Start;
	}
	
	mes "[GvG Arena]";
	mes "Mode: ^0000FF" + .@mode_name$ + "^000000";
	mes " ";
	mes "Enter the name of the guild";
	mes "you wish to challenge:";
	next;
	
	input .@enemy_guild$;
	
	// Check if guild exists
	.@enemy_id = getguildid(.@enemy_guild$);
	
	if (.@enemy_id == 0) {
		mes "[GvG Arena]";
		mes "^FF0000Guild not found!^000000";
		close;
	}
	
	if (.@enemy_id == .@guild_id) {
		mes "[GvG Arena]";
		mes "You can't challenge";
		mes "your own guild!";
		close;
	}
	
	mes "[GvG Arena]";
	mes "Challenge ^FF0000" + .@enemy_guild$ + "^000000?";
	mes " ";
	mes "Mode: " + .@mode_name$;
	mes " ";
	mes "A messenger will be sent";
	mes "to their Guild Master.";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "Cancelled.";
		close;
	}
	
	// Create challenge in SQL
	.@query$ = "INSERT INTO gvg_matches " +
	            "(guild1_id, guild1_name, guild2_id, guild2_name, mode, start_time, status) " +
	            "VALUES (" +
	            .@guild_id + ", '" +
	            escape_sql(getguildname(.@guild_id)) + "', " +
	            .@enemy_id + ", '" +
	            escape_sql(.@enemy_guild$) + "', '" +
	            .@mode$ + "', " +
	            gettimetick(2) + ", " +
	            "'pending')";
	
	query_sql(.@query$);
	
	mes "[GvG Arena]";
	mes "^00FF00Challenge sent!^000000";
	mes " ";
	mes "Wait for enemy Guild Master's response.";
	
	// Notify enemy guild
	announce "Guild " + getguildname(.@guild_id) + " challenged " + .@enemy_guild$ + " to GvG!", bc_guild | bc_blue, 0, .@enemy_id;
	
	close;

L_Matchmaking:
	mes "[GvG Arena]";
	mes "^00FF00Pending Challenges^000000";
	mes "════════════════════";
	mes " ";
	
	// Search challenges for this guild
	.@query$ = "SELECT id, guild1_name, mode " +
	            "FROM gvg_matches " +
	            "WHERE guild2_id = " + .@guild_id + " " +
	            "AND status = 'pending' " +
	            "ORDER BY start_time DESC";
	
	.@rows = query_sql(.@query$, .@ids, .@names$, .@modes$);
	
	if (.@rows == 0) {
		mes "No pending challenges!";
		close;
	}
	
	mes "Choose a challenge:";
	mes " ";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes (.@i + 1) + ". ^0000FF" + .@names$[.@i] + "^000000";
		mes "   Mode: " + .@modes$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "Choose (0 = cancel):";
	next;
	
	input .@choice, 0, .@rows;
	
	if (.@choice == 0 || .@choice > .@rows) {
		mes "Cancelled.";
		close;
	}
	
	.@match_id = .@ids[.@choice - 1];
	.@enemy_name$ = .@names$[.@choice - 1];
	.@mode$ = .@modes$[.@choice - 1];
	
	mes "[GvG Arena]";
	mes "Challenge from: ^FF0000" + .@enemy_name$ + "^000000";
	mes "Mode: " + .@mode$;
	next;
	
	mes "Accept this challenge?";
	next;
	
	switch (select("Accept:Refuse")) {
		case 1:  // Accept
			// Update status
			.@update$ = "UPDATE gvg_matches SET status = 'accepted' WHERE id = " + .@match_id;
			query_sql(.@update$);
			
			mes "[GvG Arena]";
			mes "^00FF00Challenge accepted!^000000";
			mes " ";
			mes "Prepare your guild!";
			mes "Battle will start soon.";
			
			// Notify both guilds
			announce "GvG Match accepted! " + .@enemy_name$ + " vs " + getguildname(.@guild_id) + "!", bc_all | bc_blue;
			
			close;
			
		case 2:  // Refuse
			// Delete match
			.@delete$ = "DELETE FROM gvg_matches WHERE id = " + .@match_id;
			query_sql(.@delete$);
			
			mes "[GvG Arena]";
			mes "Challenge refused.";
			close;
	}

L_Ranking:
	mes "[GvG Arena]";
	mes "^FFD700Top 10 Guilds^000000";
	mes "════════════════════";
	mes " ";
	
	// Query top 10
	.@query$ = "SELECT guild_name, wins, losses, points, rating " +
	            "FROM gvg_ranking " +
	            "ORDER BY points DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@wins, .@losses, .@points, .@ratings);
	
	if (.@rows == 0) {
		mes "Empty ranking!";
		mes "Be the first guild to fight!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Medal for top 3
		if (.@i == 0) .@medal$ = "^FFD700[1st]^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0[2nd]^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32[3rd]^000000";
		else .@medal$ = "[" + (.@i + 1) + "º]";
		
		mes .@medal$ + " " + .@names$[.@i];
		mes "    W:" + .@wins[.@i] + " L:" + .@losses[.@i] + " | " + .@points[.@i] + " pts";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_MyStats:
	mes "[GvG Arena]";
	mes "Your Statistics";
	mes "════════════════════";
	mes " ";
	
	// Get player stats
	.@query$ = "SELECT kills, deaths, assists, mvp_count " +
	            "FROM gvg_player_stats " +
	            "WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@kills, .@deaths, .@assists, .@mvps) == 0) {
		mes "You haven't participated";
		mes "in any GvG yet!";
		close;
	}
	
	mes "^0000FF" + strcharinfo(0) + "^000000";
	mes " ";
	mes "Kills: ^00FF00" + .@kills + "^000000";
	mes "Deaths: ^FF0000" + .@deaths + "^000000";
	mes "Assists: ^FFD700" + .@assists + "^000000";
	mes "MVPs: ^FF0000" + .@mvps + "^000000";
	mes " ";
	
	// Calculate K/D ratio
	if (.@deaths > 0) {
		.@kd = (.@kills * 100) / .@deaths;
		mes "K/D Ratio: " + (.@kd / 100) + "." + (.@kd % 100);
	}
	else {
		mes "K/D Ratio: Perfect!";
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Differences between WoE and GvG  
✅ GvG battle modes  
✅ Matchmaking system  
✅ SQL tables for matches and ranking  
✅ Registration and challenge NPC  
✅ Accept/refuse system  
✅ Guild rankings  
✅ Player statistics  
✅ Automatic GvG arena  

---

**[→ Next Lesson: Guild Ranking](lesson-05-guild-ranking.md)**

[← Previous Lesson](lesson-03-guild-emblem-woe.md) | [Back to Module](README.md)
