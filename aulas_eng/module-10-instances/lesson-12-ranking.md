# Lesson 12: Ranking and Clear Time System

## 🎯 Lesson Objective

Create ranking systems, global leaderboards, best times, and player competition.

**Estimated Duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 What Is a Ranking System?

**Ranking System** = Leaderboard that compares player performance.

### Why Use Rankings?

1. **Healthy competition** - Motivation to improve
2. **Recognition** - Show the best players
3. **Replay value** - Play again to improve
4. **Community** - Create discussion and engagement

---

## 💡 Types of Rankings

### 1. **Clear Time (Fastest Time)**
```
1st - Player A - 5m 32s
2nd - Player B - 6m 15s
3rd - Player C - 7m 02s
```

### 2. **Score (Total Points)**
```
1st - Player A - 9,850 points
2nd - Player B - 9,200 points
3rd - Player C - 8,750 points
```

### 3. **Floor Reached (Maximum Floor)**
```
1st - Player A - Floor 100
2nd - Player B - Floor 95
3rd - Player C - Floor 87
```

### 4. **Survival Time (Time Survived)**
```
1st - Player A - 45m 20s
2nd - Player B - 38m 15s
3rd - Player C - 32m 08s
```

---

## 🎨 Basic Ranking System (SQL)

```javascript
//═══════════════════════════════════════════════════════════
// RANKING SYSTEM - SQL-BASED
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// CREATE TABLE (Run in MySQL)
// ────────────────────────────────────
/*
CREATE TABLE IF NOT EXISTS `instance_ranking` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `instance_type` VARCHAR(50) NOT NULL,
  `clear_time` INT NOT NULL,
  `score` INT NOT NULL,
  `difficulty` TINYINT NOT NULL,
  `deaths` INT NOT NULL,
  `timestamp` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_instance` (`instance_type`),
  INDEX `idx_time` (`instance_type`, `clear_time`),
  INDEX `idx_score` (`instance_type`, `score` DESC)
) ENGINE=MyISAM;
*/

// ────────────────────────────────────
// SAVE RECORD
// ────────────────────────────────────

prontera,150,150,4	script	Ranking System	4_M_SAGE_C	{
	mes "[Ranking System]";
	mes "View rankings!";
	next;
	
	switch (select("View Top 10:My Best Record:Save Test")) {
		case 1: goto L_ViewTop;
		case 2: goto L_MyBest;
		case 3: goto L_SaveTest;
	}

L_ViewTop:
	mes "[Top 10 - Tower Challenge]";
	mes " ";
	
	// SQL query to get top 10
	.@query$ = "SELECT char_name, clear_time, score, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@scores, .@diffs);
	
	if (.@rows == 0) {
		mes "No records yet!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes ((.@i + 1) + "º - " + .@names$[.@i]);
		mes "    " + .@mins + "m " + .@secs + "s | Score: " + .@scores[.@i];
	}
	
	close;

L_MyBest:
	mes "[Your Best Record]";
	mes " ";
	
	// Query to get player's best
	.@query$ = "SELECT clear_time, score, difficulty, timestamp FROM instance_ranking WHERE instance_type = 'tower_challenge' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@query$, .@time, .@score, .@diff, .@ts) == 0) {
		mes "You don't have any records yet!";
		close;
	}
	
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	mes "Time: " + .@mins + "m " + .@secs + "s";
	mes "Score: " + .@score;
	mes "Difficulty: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
	
	// Check global ranking
	.@rank_query$ = "SELECT COUNT(*) FROM instance_ranking WHERE instance_type = 'tower_challenge' AND clear_time < " + .@time;
	query_sql(.@rank_query$, .@rank);
	.@rank++;  // +1 because it counts how many are BETTER
	
	mes " ";
	mes "Your ranking: #" + .@rank;
	
	close;

L_SaveTest:
	// Function to save record (called when completing dungeon)
	
	.@instance_type$ = "tower_challenge";
	.@clear_time = 320;  // 5m 20s (test)
	.@score = 8500;
	.@difficulty = 2;
	.@deaths = 1;
	
	// Insert into database
	.@insert$ = "INSERT INTO instance_ranking (char_id, char_name, instance_type, clear_time, score, difficulty, deaths, timestamp) VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', '" +
	            .@instance_type$ + "', " +
	            .@clear_time + ", " +
	            .@score + ", " +
	            .@difficulty + ", " +
	            .@deaths + ", " +
	            gettimetick(2) + ")";
	
	if (query_sql(.@insert$)) {
		mes "Record saved!";
	}
	else {
		mes "Error saving!";
	}
	
	close;
}

// ────────────────────────────────────
// FUNCTION: SAVE RECORD ON COMPLETION
// ────────────────────────────────────

function	script	SaveInstanceRanking	{
	// Parameters:
	// getarg(0) = instance_type$
	// getarg(1) = clear_time
	// getarg(2) = score
	// getarg(3) = difficulty
	// getarg(4) = deaths
	
	.@type$ = getarg(0);
	.@time = getarg(1);
	.@score = getarg(2);
	.@diff = getarg(3);
	.@deaths = getarg(4);
	
	// Check if it's better than previous record
	.@check$ = "SELECT clear_time FROM instance_ranking WHERE instance_type = '" + .@type$ + "' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@check$, .@best_time) > 0) {
		if (.@time >= .@best_time) {
			// Not better, don't save
			dispbottom "Didn't beat your previous record (" + (.@best_time / 60) + "m " + (.@best_time % 60) + "s)";
			return 0;
		}
	}
	
	// Save new record
	.@insert$ = "INSERT INTO instance_ranking (char_id, char_name, instance_type, clear_time, score, difficulty, deaths, timestamp) VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', '" +
	            .@type$ + "', " +
	            .@time + ", " +
	            .@score + ", " +
	            .@diff + ", " +
	            .@deaths + ", " +
	            gettimetick(2) + ")";
	
	if (query_sql(.@insert$)) {
		dispbottom "NEW PERSONAL RECORD!";
		
		// Check if entered top 10
		.@rank_query$ = "SELECT COUNT(*) FROM instance_ranking WHERE instance_type = '" + .@type$ + "' AND clear_time < " + .@time;
		query_sql(.@rank_query$, .@rank);
		.@rank++;
		
		if (.@rank <= 10) {
			announce strcharinfo(0) + " entered the TOP 10 for " + .@type$ + "! (Rank #" + .@rank + ")", bc_all | bc_blue;
		}
		
		return 1;
	}
	
	return 0;
}
```

---

## 🔥 Ranking System Without SQL (Arrays)

For servers without SQL, using persistent arrays:

```javascript
//═══════════════════════════════════════════════════════════
// RANKING SYSTEM - ARRAY-BASED (Without SQL)
//═══════════════════════════════════════════════════════════

-	script	ArrayRanking	-1,{
end;

OnInit:
	// Initialize arrays
	setarray $ranking_names$[0], "";
	setarray $ranking_times[0], 0;
	setarray $ranking_scores[0], 0;
	
	// Load from storage (if exists)
	// ...
	
	end;

// ────────────────────────────────────
// ADD TO RANKING
// ────────────────────────────────────

function	script	AddToRanking	{
	// getarg(0) = char_name$
	// getarg(1) = clear_time
	// getarg(2) = score
	
	.@name$ = getarg(0);
	.@time = getarg(1);
	.@score = getarg(2);
	
	// Find correct position (sorted by time)
	.@size = getarraysize($ranking_times);
	.@insert_pos = .@size;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@time < $ranking_times[.@i]) {
			.@insert_pos = .@i;
			break;
		}
	}
	
	// Check if already in top 100
	if (.@insert_pos >= 100) {
		return 0;  // Doesn't enter ranking
	}
	
	// Shift arrays to make space
	for (.@i = min(99, .@size); .@i > .@insert_pos; .@i--) {
		$ranking_names$[.@i] = $ranking_names$[.@i - 1];
		$ranking_times[.@i] = $ranking_times[.@i - 1];
		$ranking_scores[.@i] = $ranking_scores[.@i - 1];
	}
	
	// Insert
	$ranking_names$[.@insert_pos] = .@name$;
	$ranking_times[.@insert_pos] = .@time;
	$ranking_scores[.@insert_pos] = .@score;
	
	// Limit to 100
	if (getarraysize($ranking_times) > 100) {
		deletearray $ranking_names$[100], getarraysize($ranking_names$) - 100;
		deletearray $ranking_times[100], getarraysize($ranking_times) - 100;
		deletearray $ranking_scores[100], getarraysize($ranking_scores) - 100;
	}
	
	return .@insert_pos + 1;  // Return ranking
}

// ────────────────────────────────────
// VIEW RANKING
// ────────────────────────────────────

prontera,155,150,4	script	Ranking Board	4_BOARD1	{
	mes "[Ranking Board]";
	mes "=== TOP 10 ===";
	mes " ";
	
	.@size = min(10, getarraysize($ranking_times));
	
	if (.@size == 0) {
		mes "No records yet!";
		close;
	}
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@mins = $ranking_times[.@i] / 60;
		.@secs = $ranking_times[.@i] % 60;
		
		mes ((.@i + 1) + "º " + $ranking_names$[.@i]);
		mes "    ^0000FF" + .@mins + "m " + .@secs + "s^000000 | ^FF0000" + $ranking_scores[.@i] + " pts^000000";
		
		if (.@i < .@size - 1) mes " ";
	}
	
	close;
}
```

---

## 🏆 Ranking Reward System

```javascript
//═══════════════════════════════════════════════════════════
// MONTHLY RANKING REWARDS
//═══════════════════════════════════════════════════════════

-	script	MonthlyRankingReward	-1,{
end;

// Execute on 1st of each month at 00:00
OnClock0000:
	// Check if it's day 1
	if (gettime(DT_DAYOFMONTH) != 1) end;
	
	announce "═══ MONTHLY RANKING REWARDS ═══", bc_all | bc_blue;
	sleep 2000;
	announce "The top 10 of last month will receive rewards!", bc_all | bc_blue;
	
	// Query top 10 from last month
	.@last_month_start = gettimetick(2) - (30 * 86400);
	
	.@query$ = "SELECT char_id, char_name, clear_time FROM instance_ranking WHERE instance_type = 'tower_challenge' AND timestamp >= " + .@last_month_start + " ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@char_ids, .@names$, .@times);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@rank = .@i + 1;
		
		// Determine reward by rank
		switch (.@rank) {
			case 1:  // 1st place
				.@zeny = 10000000;
				.@item_id = 7227;  // TCG Card
				.@item_amt = 100;
				break;
			case 2:  // 2nd place
				.@zeny = 5000000;
				.@item_id = 7227;
				.@item_amt = 75;
				break;
			case 3:  // 3rd place
				.@zeny = 3000000;
				.@item_id = 7227;
				.@item_amt = 50;
				break;
			default:  // 4th-10th
				.@zeny = 1000000;
				.@item_id = 7227;
				.@item_amt = 25;
				break;
		}
		
		// Send via mail (if available) or other method
		announce "Rank #" + .@rank + ": " + .@names$[.@i] + " - " + .@zeny + " Zeny", bc_all | bc_green;
		
		// TODO: Implement reward delivery
		// (via mail, cashpoints, etc)
	}
	
	end;
}
```

---

## 📊 Visual In-Game Leaderboard

```javascript
//═══════════════════════════════════════════════════════════
// VISUAL LEADERBOARD (NPC with Display)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Leaderboard Display	4_BOARD2,{
	mes "[Tower Challenge Leaderboard]";
	mes "════════════════════";
	mes " ";
	
	switch (select("View Top 10 (Time):View Top 10 (Score):View By Difficulty:My Ranking")) {
		case 1: goto L_TopTime;
		case 2: goto L_TopScore;
		case 3: goto L_ByDifficulty;
		case 4: goto L_MyRank;
	}

L_TopTime:
	mes "[Top 10 - Best Time]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, clear_time, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@diffs);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		.@diff_str$ = (.@diffs[.@i] == 1 ? "N" : (.@diffs[.@i] == 2 ? "H" : "Hell"));
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    ^0000FF" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + "^000000 [" + .@diff_str$ + "]";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_TopScore:
	mes "[Top 10 - Highest Score]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, score, clear_time FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY score DESC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@scores, .@times);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    ^00FF00" + .@scores[.@i] + " pts^000000 (" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + ")";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_ByDifficulty:
	mes "[Rankings by Difficulty]";
	next;
	
	.@diff_choice = select("Normal:Hard:Hell");
	
	mes "[Top 10 - " + (.@diff_choice == 1 ? "Normal" : (.@diff_choice == 2 ? "Hard" : "Hell")) + "]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, clear_time, score FROM instance_ranking WHERE instance_type = 'tower_challenge' AND difficulty = " + .@diff_choice + " ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@scores);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    " + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + " | " + .@scores[.@i] + " pts";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_MyRank:
	mes "[Your Ranking]";
	mes "════════════════════";
	mes " ";
	
	// Get player's best
	.@query$ = "SELECT clear_time, score, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@query$, .@time, .@score, .@diff) == 0) {
		mes "You haven't completed yet!";
		close;
	}
	
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	mes "Your best:";
	mes "Time: ^0000FF" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + "^000000";
	mes "Score: ^00FF00" + .@score + "^000000";
	mes "Diff: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
	mes " ";
	
	// Calculate global ranking
	.@rank_query$ = "SELECT COUNT(*) + 1 FROM instance_ranking WHERE instance_type = 'tower_challenge' AND clear_time < " + .@time;
	query_sql(.@rank_query$, .@rank);
	
	mes "Global Ranking: ^FF0000#" + .@rank + "^000000";
	
	// Ranking by difficulty
	.@diff_rank_query$ = "SELECT COUNT(*) + 1 FROM instance_ranking WHERE instance_type = 'tower_challenge' AND difficulty = " + .@diff + " AND clear_time < " + .@time;
	query_sql(.@diff_rank_query$, .@diff_rank);
	
	mes "Ranking (" + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell")) + "): ^FF0000#" + .@diff_rank + "^000000";
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Ranking system with SQL  
✅ Ranking system with arrays  
✅ Auto-save records  
✅ Leaderboards by time/score/difficulty  
✅ Monthly ranking rewards  
✅ Visual in-game display  
✅ Compare your ranking  

---

## 🔜 Next Lesson

In the next lesson: **Difficulty Scaling** - dynamically adjust difficulty!

---

**[→ Next Lesson: Difficulty Scaling](lesson-13-difficulty-scaling.md)**

[← Previous Lesson](lesson-11-recompensas.md) | [Back to Module](README.md)
