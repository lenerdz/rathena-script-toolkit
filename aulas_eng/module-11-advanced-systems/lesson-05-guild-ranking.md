# Lesson 05: Guild Ranking and Reputation System

## 🎯 Lesson Objective

Create complete guild ranking system, reputation points, guild levels and rank-based benefits.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 Ranking System - Concepts

### Why Ranking?

```
WITHOUT RANKING:
Guilds exist
    ↓
But no competition
    ↓
No motivation ❌

WITH RANKING:
"We're #1!"
    ↓
Healthy competition
    ↓
Guilds strive ✅
```

### Ranking Types:

```
1. POINTS RANKING:
   - Activities give points
   - More points = better position

2. ELO/RATING RANKING:
   - Similar to chess/LoL
   - Win/Loss affects rating

3. ACHIEVEMENT RANKING:
   - WoE castles
   - Bosses defeated
   - Dungeons completed

4. HYBRID RANKING:
   - Combines multiple factors
   - Most complete
```

---

## 💡 Points System

### How to Earn Points:

```javascript
ACTIVITIES                  POINTS
─────────────────────────  ──────
Win WoE                    +500
Conquer castle             +1000
Win GvG                    +300
Boss MVP (guild)           +100
Complete guild quest       +50
Member reaches lv 99       +20
Guild donation             +10
Daily login (active guild) +5
```

### How to Lose Points:

```javascript
Lose castle                -500
Lose GvG                   -100
Banned member              -50
Inactivity (7 days)        -10/day
```

---

## 🎨 Complete SQL Structure

```sql
-- RANKING TABLE
CREATE TABLE IF NOT EXISTS `guild_ranking` (
  `guild_id` INT PRIMARY KEY,
  `guild_name` VARCHAR(24) NOT NULL,
  `guild_level` INT DEFAULT 1,
  `points` INT DEFAULT 0,
  `rating` INT DEFAULT 1000,
  `rank` INT DEFAULT 0,
  `reputation` VARCHAR(20) DEFAULT 'Unknown',
  
  -- WoE statistics
  `woe_wins` INT DEFAULT 0,
  `woe_losses` INT DEFAULT 0,
  `castles_conquered` INT DEFAULT 0,
  
  -- GvG statistics
  `gvg_wins` INT DEFAULT 0,
  `gvg_losses` INT DEFAULT 0,
  
  -- General statistics
  `mvp_kills` INT DEFAULT 0,
  `quests_completed` INT DEFAULT 0,
  `total_members` INT DEFAULT 0,
  
  -- Timestamps
  `last_update` INT NOT NULL,
  `created_at` INT NOT NULL,
  
  INDEX `idx_points` (`points` DESC),
  INDEX `idx_rating` (`rating` DESC)
) ENGINE=MyISAM;

-- POINTS LOG TABLE
CREATE TABLE IF NOT EXISTS `guild_points_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `guild_id` INT NOT NULL,
  `points_change` INT NOT NULL,
  `reason` VARCHAR(100) NOT NULL,
  `previous_points` INT NOT NULL,
  `new_points` INT NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_guild` (`guild_id`)
) ENGINE=MyISAM;

-- REPUTATION TIERS TABLE
CREATE TABLE IF NOT EXISTS `guild_reputation_tiers` (
  `tier` INT PRIMARY KEY,
  `name` VARCHAR(30) NOT NULL,
  `min_points` INT NOT NULL,
  `max_points` INT NOT NULL,
  `bonus_desc` VARCHAR(100) NOT NULL
) ENGINE=MyISAM;

-- Insert reputation tiers
INSERT INTO `guild_reputation_tiers` VALUES
(1, 'Unknown', 0, 999, 'No bonus'),
(2, 'Known', 1000, 2499, '+5% EXP in party'),
(3, 'Recognized', 2500, 4999, '+10% EXP, +5% DROP'),
(4, 'Famous', 5000, 9999, '+15% EXP, +10% DROP'),
(5, 'Renowned', 10000, 19999, '+20% EXP, +15% DROP, special access'),
(6, 'Legendary', 20000, 999999, '+25% EXP, +20% DROP, all advantages');
```

---

## 🔧 Management Functions

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANKING - CONTROL FUNCTIONS
//═══════════════════════════════════════════════════════════

// ADD POINTS
function	script	GuildAddPoints	{
	.@guild_id = getarg(0);
	.@points = getarg(1);
	.@reason$ = getarg(2);
	
	// Get current points
	.@query$ = "SELECT points FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@current_points) == 0) {
		// Guild doesn't exist in ranking, create
		.@create$ = "INSERT INTO guild_ranking " +
		             "(guild_id, guild_name, points, last_update, created_at) " +
		             "VALUES (" +
		             .@guild_id + ", '" +
		             escape_sql(getguildname(.@guild_id)) + "', " +
		             .@points + ", " +
		             gettimetick(2) + ", " +
		             gettimetick(2) + ")";
		query_sql(.@create$);
		
		.@current_points = 0;
	}
	
	// Calculate new points
	.@new_points = .@current_points + .@points;
	
	// Don't allow negative points
	if (.@new_points < 0) .@new_points = 0;
	
	// Update
	.@update$ = "UPDATE guild_ranking " +
	             "SET points = " + .@new_points + ", " +
	             "last_update = " + gettimetick(2) + " " +
	             "WHERE guild_id = " + .@guild_id;
	query_sql(.@update$);
	
	// Log
	.@log$ = "INSERT INTO guild_points_log " +
	          "(guild_id, points_change, reason, previous_points, new_points, timestamp) " +
	          "VALUES (" +
	          .@guild_id + ", " +
	          .@points + ", '" +
	          escape_sql(.@reason$) + "', " +
	          .@current_points + ", " +
	          .@new_points + ", " +
	          gettimetick(2) + ")";
	query_sql(.@log$);
	
	// Update ranking (positions)
	callfunc "UpdateGuildRanks";
	
	// Update reputation
	callfunc "UpdateGuildReputation", .@guild_id;
	
	return .@new_points;
}

// UPDATE RANKS (Positions)
function	script	UpdateGuildRanks	{
	.@query$ = "SET @rank = 0; " +
	            "UPDATE guild_ranking " +
	            "SET rank = (@rank := @rank + 1) " +
	            "ORDER BY points DESC";
	
	query_sql(.@query$);
	
	return 1;
}

// UPDATE REPUTATION
function	script	UpdateGuildReputation	{
	.@guild_id = getarg(0);
	
	// Get points
	.@query$ = "SELECT points FROM guild_ranking WHERE guild_id = " + .@guild_id;
	query_sql(.@query$, .@points);
	
	// Determine reputation tier
	.@rep_query$ = "SELECT name FROM guild_reputation_tiers " +
	                "WHERE " + .@points + " >= min_points " +
	                "AND " + .@points + " <= max_points " +
	                "LIMIT 1";
	
	query_sql(.@rep_query$, .@reputation$);
	
	// Update
	.@update$ = "UPDATE guild_ranking " +
	             "SET reputation = '" + escape_sql(.@reputation$) + "' " +
	             "WHERE guild_id = " + .@guild_id;
	query_sql(.@update$);
	
	return 1;
}

// GET GUILD RANK
function	script	GetGuildRank	{
	.@guild_id = getarg(0);
	
	.@query$ = "SELECT rank, points, reputation " +
	            "FROM guild_ranking " +
	            "WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rank, .@points, .@rep$) == 0) {
		return 0;  // Not ranked
	}
	
	// Return rank (also set temp variables)
	$@guild_rank = .@rank;
	$@guild_points = .@points;
	$@guild_reputation$ = .@rep$;
	
	return .@rank;
}
```

---

## 🎯 Ranking NPC (Optimized)

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANKING NPC
//═══════════════════════════════════════════════════════════

prontera,185,190,4	script	Guild Ranking	4_F_KAFRA6	{
	
	mes "[Guild Ranking]";
	mes "^0000FFGuild Ranking System^000000";
	mes "════════════════════";
	next;
	
	mes "[Guild Ranking]";
	mes "What would you like to see?";
	next;
	
	switch (select("Top 10 Guilds:My Guild:How to Earn Points:Reputation:History:Cancel")) {
		case 1: goto L_Top10;
		case 2: goto L_MyGuild;
		case 3: goto L_HowToEarn;
		case 4: goto L_Reputation;
		case 5: goto L_History;
		case 6: close;
	}

L_Top10:
	mes "[Guild Ranking]";
	mes "^FFD700═════ TOP 10 GUILDS ═════^000000";
	mes " ";
	
	// Query top 10
	.@query$ = "SELECT guild_name, points, reputation, woe_wins, gvg_wins " +
	            "FROM guild_ranking " +
	            "ORDER BY points DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@points, .@reps$, .@woe, .@gvg);
	
	if (.@rows == 0) {
		mes "No guilds ranked yet!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Medal for top 3
		switch (.@i) {
			case 0: .@medal$ = "^FFD700🥇^000000"; break;
			case 1: .@medal$ = "^C0C0C0🥈^000000"; break;
			case 2: .@medal$ = "^CD7F32🥉^000000"; break;
			default: .@medal$ = "  [" + (.@i + 1) + "]"; break;
		}
		
		mes .@medal$ + " ^0000FF" + .@names$[.@i] + "^000000";
		mes "     Points: ^00FF00" + .@points[.@i] + "^000000 | " + .@reps$[.@i];
		mes "     WoE: " + .@woe[.@i] + " | GvG: " + .@gvg[.@i];
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_MyGuild:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "You're not in a guild!";
		close;
	}
	
	// Get guild data
	.@query$ = "SELECT rank, points, reputation, " +
	            "woe_wins, woe_losses, gvg_wins, gvg_losses, " +
	            "mvp_kills, quests_completed " +
	            "FROM guild_ranking " +
	            "WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rank, .@points, .@rep$,
	               .@woe_w, .@woe_l, .@gvg_w, .@gvg_l,
	               .@mvps, .@quests) == 0) {
		mes "Your guild is not in ranking yet!";
		mes "Complete activities to start earning points!";
		close;
	}
	
	mes "[Guild Ranking]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	mes "Rank: ^FFD700#" + .@rank + "^000000";
	mes "Points: ^00FF00" + .@points + "^000000";
	mes "Reputation: ^FF00FF" + .@rep$ + "^000000";
	next;
	
	mes "[Guild Ranking]";
	mes "^0000FFStatistics^000000";
	mes " ";
	mes "^FF0000WoE:^000000";
	mes "  Wins: " + .@woe_w;
	mes "  Losses: " + .@woe_l;
	mes " ";
	mes "^0000FFGvG:^000000";
	mes "  Wins: " + .@gvg_w;
	mes "  Losses: " + .@gvg_l;
	mes " ";
	mes "MVPs: " + .@mvps;
	mes "Quests: " + .@quests;
	
	close;

L_HowToEarn:
	mes "[Guild Ranking]";
	mes "^00FF00How to Earn Points^000000";
	mes "════════════════════";
	mes " ";
	mes "^FFD700Guild Activities:^000000";
	mes " ";
	mes "• Win WoE: ^00FF00+500^000000";
	mes "• Conquer castle: ^00FF00+1000^000000";
	mes "• Win GvG: ^00FF00+300^000000";
	mes "• Boss MVP (guild): ^00FF00+100^000000";
	mes "• Complete quest: ^00FF00+50^000000";
	mes "• Member lv 99: ^00FF00+20^000000";
	mes "• Donation: ^00FF00+10^000000";
	mes "• Daily active login: ^00FF00+5^000000";
	next;
	
	mes "[Guild Ranking]";
	mes "^FF0000Point Loss:^000000";
	mes " ";
	mes "• Lose castle: ^FF0000-500^000000";
	mes "• Lose GvG: ^FF0000-100^000000";
	mes "• Banned member: ^FF0000-50^000000";
	mes "• Inactivity (7d): ^FF0000-10/day^000000";
	
	close;

L_Reputation:
	mes "[Guild Ranking]";
	mes "^FF00FFReputation Tiers^000000";
	mes "════════════════════";
	mes " ";
	
	// Get tiers
	.@query$ = "SELECT name, min_points, max_points, bonus_desc " +
	            "FROM guild_reputation_tiers " +
	            "ORDER BY tier";
	
	query_sql(.@query$, .@names$, .@mins, .@maxs, .@bonus$);
	
	for (.@i = 0; .@i < getarraysize(.@names$); .@i++) {
		mes "^FFD700" + .@names$[.@i] + "^000000";
		mes "  " + .@mins[.@i] + " - " + .@maxs[.@i] + " points";
		mes "  Bonus: " + .@bonus$[.@i];
		if (.@i < getarraysize(.@names$) - 1) mes " ";
	}
	
	close;

L_History:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "Guild members only!";
		close;
	}
	
	mes "[Guild Ranking]";
	mes "^0000FFPoint History^000000";
	mes "════════════════════";
	mes " ";
	mes "Last 10 changes:";
	mes " ";
	
	// Query recent changes
	.@query$ = "SELECT points_change, reason, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_points_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@changes, .@reasons$, .@times$);
	
	if (.@rows == 0) {
		mes "No history yet!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@changes[.@i] > 0) {
			.@color$ = "^00FF00+";
		}
		else {
			.@color$ = "^FF0000";
		}
		
		mes .@color$ + .@changes[.@i] + "^000000 - " + .@reasons$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;
}
```

---

## 🎁 Rank Benefits System

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANK BENEFITS
// Automatic benefits based on reputation
//═══════════════════════════════════════════════════════════

-	script	GuildRankBenefits	-1,{
end;

OnPCLoginEvent:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) end;
	
	// Get guild reputation
	.@query$ = "SELECT reputation FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rep$) == 0) end;
	
	// Apply benefits based on reputation
	switch (.@rep$) {
		case "Known":
			// +5% EXP
			@guild_exp_bonus = 5;
			break;
		case "Recognized":
			// +10% EXP, +5% DROP
			@guild_exp_bonus = 10;
			@guild_drop_bonus = 5;
			break;
		case "Famous":
			// +15% EXP, +10% DROP
			@guild_exp_bonus = 15;
			@guild_drop_bonus = 10;
			break;
		case "Renowned":
			// +20% EXP, +15% DROP
			@guild_exp_bonus = 20;
			@guild_drop_bonus = 15;
			break;
		case "Legendary":
			// +25% EXP, +20% DROP
			@guild_exp_bonus = 25;
			@guild_drop_bonus = 20;
			break;
	}
	
	if (@guild_exp_bonus > 0) {
		dispbottom "Guild Benefit: +" + @guild_exp_bonus + "% EXP";
	}
	
	if (@guild_drop_bonus > 0) {
		dispbottom "Guild Benefit: +" + @guild_drop_bonus + "% DROP";
	}
	
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Complete guild ranking system  
✅ Points for activities  
✅ Reputation tiers  
✅ Management functions (add points, update ranks)  
✅ Ranking NPC with top 10  
✅ Point history  
✅ Automatic rank benefits  
✅ Complete logging system  

---

**[→ Next Lesson: Guild Manager](lesson-06-guild-manager.md)**

[← Previous Lesson](lesson-04-gvg-systems.md) | [Back to Module](README.md)
