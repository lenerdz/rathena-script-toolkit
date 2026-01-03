# Lesson 13: Dynamic Rankings and Leaderboards

## 🎯 Objective
Create dynamic ranking systems, real-time leaderboards, seasonal rankings and position-based rewards.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Why Rankings?

**Motivation:** Rankings provide clear goals, visible progression, and competitive motivation. Players know where they stand and what to improve.

**Types:** 
- **Static** (never change): First to 99, First MVP
- **Dynamic** (always update): PvP kills, Zeny, Level
- **Seasonal** (reset): Monthly, Quarterly, Annual

---

## 💡 SQL for Rankings

```sql
-- RANKINGS TABLE
CREATE TABLE `rankings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30),
  `ranking_type` VARCHAR(30) NOT NULL,  -- PVP, MVP, ZENY, LEVEL
  `score` BIGINT NOT NULL DEFAULT 0,
  `rank` INT NOT NULL DEFAULT 0,
  `previous_rank` INT DEFAULT 0,
  `season` VARCHAR(20) DEFAULT 'current',
  `last_update` INT NOT NULL,
  UNIQUE KEY (`char_id`, `ranking_type`, `season`),
  INDEX (`ranking_type`), INDEX (`score` DESC), INDEX (`rank`), INDEX (`season`)
) ENGINE=MyISAM;

-- SEASONS TABLE
CREATE TABLE `ranking_seasons` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `season_name` VARCHAR(20) NOT NULL,
  `start_time` INT NOT NULL,
  `end_time` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  INDEX (`is_active`)
) ENGINE=MyISAM;

-- REWARDS TABLE
CREATE TABLE `ranking_rewards` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `ranking_type` VARCHAR(30),
  `min_rank` INT NOT NULL,
  `max_rank` INT NOT NULL,
  `reward_item_id` INT,
  `reward_amount` INT,
  `reward_zeny` INT DEFAULT 0,
  `reward_title` VARCHAR(50) DEFAULT '',
  INDEX (`ranking_type`)
) ENGINE=MyISAM;

-- Example rewards
INSERT INTO ranking_rewards VALUES
(1, 'PVP', 1, 1, 7539, 100, 10000000, 'PvP Emperor'),
(2, 'PVP', 2, 3, 7539, 50, 5000000, 'PvP Master'),
(3, 'PVP', 4, 10, 7539, 25, 2000000, 'PvP Expert');
```

---

## 🎨 Ranking Functions

```javascript
// UPDATE SCORE
function	script	Ranking_UpdateScore	{
	.@char_id = getarg(0);
	.@type$ = getarg(1);
	.@score = getarg(2);
	
	.@season$ = callfunc("Ranking_GetCurrentSeason");
	
	.@query$ = "SELECT score, rank FROM rankings WHERE char_id = " + .@char_id + " AND ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "'";
	
	if (query_sql(.@query$, .@old_score, .@old_rank) == 0) {
		// New record
		.@insert$ = "INSERT INTO rankings (char_id, char_name, ranking_type, score, season, last_update) " +
		             "VALUES (" + .@char_id + ", '" + escape_sql(rid2name(.@char_id)) + "', '" + escape_sql(.@type$) + "', " + .@score + ", '" + .@season$ + "', " + gettimetick(2) + ")";
		query_sql(.@insert$);
	}
	else {
		// Update existing
		.@update$ = "UPDATE rankings SET score = " + .@score + ", previous_rank = rank, last_update = " + gettimetick(2) + " WHERE char_id = " + .@char_id + " AND ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "'";
		query_sql(.@update$);
	}
	
	// Recalculate ranks
	callfunc "Ranking_RecalculateRanks", .@type$, .@season$;
	return 1;
}

// RECALCULATE RANKS
function	script	Ranking_RecalculateRanks	{
	.@type$ = getarg(0);
	.@season$ = getarg(1);
	
	.@query$ = "SET @rank = 0; UPDATE rankings SET rank = (@rank := @rank + 1) WHERE ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "' ORDER BY score DESC";
	query_sql(.@query$);
	return 1;
}

// GET PLAYER RANK
function	script	Ranking_GetRank	{
	.@char_id = getarg(0);
	.@type$ = getarg(1);
	.@season$ = getarg(2, "current");
	
	.@query$ = "SELECT rank, score FROM rankings WHERE char_id = " + .@char_id + " AND ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "'";
	
	if (query_sql(.@query$, .@rank, .@score) == 0) return 0;
	
	$@temp_rank = .@rank;
	$@temp_score = .@score;
	return .@rank;
}

// GET TOP N
function	script	Ranking_GetTop	{
	.@type$ = getarg(0);
	.@limit = getarg(1, 10);
	.@season$ = getarg(2, "current");
	
	.@query$ = "SELECT char_name, score, rank FROM rankings WHERE ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "' ORDER BY rank ASC LIMIT " + .@limit;
	
	.@rows = query_sql(.@query$, .@names$, .@scores, .@ranks);
	
	copyarray $@ranking_names$[0], .@names$[0], .@rows;
	copyarray $@ranking_scores[0], .@scores[0], .@rows;
	copyarray $@ranking_ranks[0], .@ranks[0], .@rows;
	
	return .@rows;
}

// SEASON MANAGER
function	script	Ranking_GetCurrentSeason	{
	.@query$ = "SELECT season_name FROM ranking_seasons WHERE is_active = 1 LIMIT 1";
	if (query_sql(.@query$, .@season$) == 0) return "current";
	return .@season$;
}

function	script	Ranking_EndSeason	{
	query_sql("UPDATE ranking_seasons SET is_active = 0, end_time = " + gettimetick(2) + " WHERE is_active = 1");
	
	.@new_season$ = "Season_" + gettime(GETTIME_YEAR) + "_" + gettime(GETTIME_MONTH);
	.@insert$ = "INSERT INTO ranking_seasons (season_name, start_time, is_active) VALUES ('" + .@new_season$ + "', " + gettimetick(2) + ", 1)";
	query_sql(.@insert$);
	
	announce "NEW RANKING SEASON: " + .@new_season$, bc_all | bc_WoE;
	return 1;
}
```

---

## 🏆 Ranking Board NPC (Optimized)

```javascript
prontera,150,175,4	script	Ranking Board	4_BOARD2	{
	mes "[Ranking Board]";
	mes "Which ranking?";
	next;
	
	switch (select("PvP:MVP:Zeny:My Profile:Cancel")) {
		case 1: .@type$ = "PVP"; goto L_Show;
		case 2: .@type$ = "MVP"; goto L_Show;
		case 3: .@type$ = "ZENY"; goto L_Show;
		case 4: goto L_Profile;
		case 5: close;
	}

L_Show:
	.@rows = callfunc("Ranking_GetTop", .@type$, 10, "current");
	
	mes "[TOP 10]";
	if (.@rows == 0) {
		mes "No rankings yet!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		switch (.@i) {
			case 0: .@medal$ = "^FFD700🥇^000000"; break;
			case 1: .@medal$ = "^C0C0C0🥈^000000"; break;
			case 2: .@medal$ = "^CD7F32🥉^000000"; break;
			default: .@medal$ = "[" + ($@ranking_ranks[.@i]) + "]"; break;
		}
		mes .@medal$ + " " + $@ranking_names$[.@i] + " - " + $@ranking_scores[.@i];
	}
	
	next;
	
	.@my_rank = callfunc("Ranking_GetRank", getcharid(0), .@type$);
	if (.@my_rank > 0) {
		mes "Your rank: #" + .@my_rank;
		mes "Score: " + $@temp_score;
	}
	close;

L_Profile:
	.@query$ = "SELECT ranking_type, rank, score FROM rankings WHERE char_id = " + getcharid(0) + " AND season = 'current' ORDER BY rank ASC";
	.@rows = query_sql(.@query$, .@types$, .@ranks, .@scores);
	
	if (.@rows == 0) {
		mes "You're not ranked yet!";
		close;
	}
	
	mes "[Your Rankings]";
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes .@types$[.@i] + ": #" + .@ranks[.@i] + " (" + .@scores[.@i] + ")";
	}
	close;
}
```

---

## 🎁 Reward System (Optimized)

```javascript
function	script	Ranking_DistributeRewards	{
	.@type$ = getarg(0);
	.@season$ = getarg(1);
	
	.@query$ = "SELECT char_id, rank FROM rankings WHERE ranking_type = '" + escape_sql(.@type$) + "' AND season = '" + .@season$ + "' ORDER BY rank ASC";
	.@rows = query_sql(.@query$, .@char_ids, .@ranks);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@char_id = .@char_ids[.@i];
		.@rank = .@ranks[.@i];
		
		.@reward_query$ = "SELECT reward_item_id, reward_amount, reward_zeny FROM ranking_rewards WHERE ranking_type = '" + escape_sql(.@type$) + "' AND " + .@rank + " >= min_rank AND " + .@rank + " <= max_rank LIMIT 1";
		
		if (query_sql(.@reward_query$, .@item_id, .@item_amt, .@zeny) > 0) {
			if (isloggedin(.@char_id)) {
				attachrid(.@char_id);
				if (.@item_id > 0 && .@item_amt > 0) getitem .@item_id, .@item_amt;
				if (.@zeny > 0) Zeny += .@zeny;
				announce "Ranking reward received! Rank #" + .@rank, bc_self | bc_blue;
			}
		}
	}
	return .@rows;
}

// AUTO END SEASON (Monthly)
-	script	SeasonController	-1,{
end;
OnClock0000:
	if (gettime(GETTIME_DAYOFMONTH) == 1) {
		announce "ENDING SEASON...", bc_all | bc_WoE;
		callfunc "Ranking_DistributeRewards", "PVP", callfunc("Ranking_GetCurrentSeason");
		callfunc "Ranking_EndSeason";
	}
	end;
}
```

---

## 📚 Summary
✅ Complete ranking system ✅ Dynamic rankings (real-time) ✅ Seasonal rankings ✅ Update/recalculate functions ✅ Visual leaderboards ✅ Player profile ✅ Rank-based rewards ✅ Auto end-of-season distribution

**[→ Next: Web Integration](lesson-14-web-integration.md)**
[← Previous](lesson-12-custom-logs.md) | [Module](README.md)
