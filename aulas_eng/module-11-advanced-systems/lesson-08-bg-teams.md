# Lesson 08: BG Teams and Balancing

## 🎯 Objective
Implement automatic team formation, level/class balancing and fair matchmaking.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Why Balancing Is Important?

### Without Balancing:
```
Team A: 10 players level 99
Team B: 10 players level 50
    ↓
Obvious result: Team A massacres
    ↓
Team B doesn't have fun ❌
```

### With Balancing:
```
System distributes:
- Similar levels on both teams
- Varied classes (not just Wizard)
- Similar rating/skill
    ↓
Balanced matches ✅
```

---

## 💡 Balancing Methods

### 1. Level Balancing
```javascript
// Simple system: level average
Team A: 95, 90, 88, 92, 91 = Average 91
Team B: 90, 93, 89, 94, 87 = Average 90.6
```

### 2. Class Balancing
```javascript
Each team:
- 2 Tanks (Lord Knight, Paladin)
- 3 DPS (Assassin Cross, Sniper)
- 2 Supports (High Priest, Professor)
- 3 Hybrid
= Balanced composition!
```

### 3. Rating Balancing (ELO/MMR)
```javascript
Player has rating (1000-3000)
Matchmaking groups similar ratings
Team A: Total ~15000
Team B: Total ~15200
```

---

## 🎨 Automatic Matchmaking System

### SQL for Queue:
```sql
CREATE TABLE IF NOT EXISTS `bg_queue` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `account_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `level` INT NOT NULL,
  `job` INT NOT NULL,
  `rating` INT DEFAULT 1000,
  `queue_time` INT NOT NULL,
  `bg_mode` VARCHAR(20) NOT NULL,
  INDEX `idx_mode` (`bg_mode`)
) ENGINE=MyISAM;

CREATE TABLE IF NOT EXISTS `bg_rating` (
  `char_id` INT PRIMARY KEY,
  `rating` INT DEFAULT 1000,
  `wins` INT DEFAULT 0,
  `losses` INT DEFAULT 0,
  `total_games` INT DEFAULT 0
) ENGINE=MyISAM;
```

### Queue NPC (Optimized):
```javascript
prontera,160,180,5	script	BG Queue	4_M_KNIGHT_GOLD	{
	mes "[BG Queue]";
	mes "Battleground Matchmaking";
	next;
	
	// Check if already in queue
	.@query$ = "SELECT id FROM bg_queue WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@in_queue) > 0) {
		mes "You're ALREADY in queue!";
		next;
		if (select("Leave Queue:Keep Waiting") == 1) {
			.@delete$ = "DELETE FROM bg_queue WHERE char_id = " + getcharid(0);
			query_sql(.@delete$);
			mes "You left the queue.";
			close;
		}
		close;
	}
	
	// Enter queue
	mes "Choose mode:";
	next;
	
	switch (select("Conquest (5v5):Deathmatch (10v10):CTF (7v7):Cancel")) {
		case 1: .@mode$ = "CONQUEST"; .@team_size = 5; break;
		case 2: .@mode$ = "DEATHMATCH"; .@team_size = 10; break;
		case 3: .@mode$ = "CTF"; .@team_size = 7; break;
		case 4: close;
	}
	
	// Get player rating
	.@rating_query$ = "SELECT rating FROM bg_rating WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@rating_query$, .@rating) == 0) {
		.@rating = 1000;
		.@insert_rating$ = "INSERT INTO bg_rating (char_id, rating) VALUES (" + getcharid(0) + ", 1000)";
		query_sql(.@insert_rating$);
	}
	
	mes "Your rating: ^FFD700" + .@rating + "^000000";
	next;
	
	if (select("Enter Queue:Cancel") == 2) close;
	
	// Add to queue
	.@insert$ = "INSERT INTO bg_queue " +
	             "(account_id, char_id, char_name, level, job, rating, queue_time, bg_mode) " +
	             "VALUES (" +
	             getcharid(3) + ", " + getcharid(0) + ", '" +
	             escape_sql(strcharinfo(0)) + "', " +
	             BaseLevel + ", " + Class + ", " + .@rating + ", " +
	             gettimetick(2) + ", '" + .@mode$ + "')";
	
	query_sql(.@insert$);
	
	mes "^00FF00You entered the queue!^000000";
	mes "Wait for matchmaking.";
	
	donpcevent "BG_Matchmaker::OnCheck";
	close;
}

// MATCHMAKER
-	script	BG_Matchmaker	-1,{
end;

OnInit:
	initnpctimer;
	end;

OnTimer5000:
	donpcevent "BG_Matchmaker::OnCheck";
	end;

OnCheck:
	callfunc "CheckMode", "CONQUEST", 5;
	callfunc "CheckMode", "DEATHMATCH", 10;
	callfunc "CheckMode", "CTF", 7;
	end;
}

// MATCHMAKING FUNCTION
function	script	CheckMode	{
	.@mode$ = getarg(0);
	.@team_size = getarg(1);
	.@needed = .@team_size * 2;
	
	// Count players in queue for this mode
	.@query$ = "SELECT COUNT(*) FROM bg_queue WHERE bg_mode = '" + .@mode$ + "'";
	query_sql(.@query$, .@count);
	
	if (.@count < .@needed) return 0;
	
	// Get players ordered by rating
	.@get_players$ = "SELECT char_id, char_name, level, job, rating " +
	                  "FROM bg_queue " +
	                  "WHERE bg_mode = '" + .@mode$ + "' " +
	                  "ORDER BY rating DESC, queue_time ASC " +
	                  "LIMIT " + .@needed;
	
	.@rows = query_sql(.@get_players$, .@char_ids, .@names$, .@levels, .@jobs, .@ratings);
	
	if (.@rows < .@needed) return 0;
	
	// Distribute alternately (simple balancing)
	cleararray .@team_a_ids[0], 0, 128;
	cleararray .@team_b_ids[0], 0, 128;
	
	.@team_a_count = 0;
	.@team_b_count = 0;
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@i % 2 == 0) {
			.@team_a_ids[.@team_a_count] = .@char_ids[.@i];
			.@team_a_count++;
		}
		else {
			.@team_b_ids[.@team_b_count] = .@char_ids[.@i];
			.@team_b_count++;
		}
	}
	
	// Remove from queue
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@remove$ = "DELETE FROM bg_queue WHERE char_id = " + .@char_ids[.@i];
		query_sql(.@remove$);
	}
	
	// Notify players
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (isloggedin(.@char_ids[.@i])) {
			attachrid(.@char_ids[.@i]);
			announce "Match found! Teleporting in 5 seconds...", bc_self | bc_blue;
		}
	}
	
	sleep 5000;
	
	// Start match based on mode
	// (implementation depends on mode)
	
	return 1;
}

// RATING SYSTEM (ELO)
function	script	UpdateBGRating	{
	.@char_id = getarg(0);
	.@won = getarg(1);
	
	// Get current rating
	.@query$ = "SELECT rating, total_games FROM bg_rating WHERE char_id = " + .@char_id;
	query_sql(.@query$, .@rating, .@games);
	
	// K factor
	if (.@games < 20) {
		.@k = 32;  // Newcomers
	}
	else {
		.@k = 16;  // Veterans
	}
	
	// Calculate change
	if (.@won) {
		.@new_rating = .@rating + .@k;
		.@update$ = "UPDATE bg_rating SET rating = " + .@new_rating + ", wins = wins + 1, total_games = total_games + 1 WHERE char_id = " + .@char_id;
	}
	else {
		.@new_rating = .@rating - .@k;
		if (.@new_rating < 100) .@new_rating = 100;
		.@update$ = "UPDATE bg_rating SET rating = " + .@new_rating + ", losses = losses + 1, total_games = total_games + 1 WHERE char_id = " + .@char_id;
	}
	
	query_sql(.@update$);
	
	// Notify player
	if (isloggedin(.@char_id)) {
		attachrid(.@char_id);
		if (.@won) {
			dispbottom "Rating: " + .@rating + " → " + .@new_rating + " (+" + .@k + ")";
		}
		else {
			dispbottom "Rating: " + .@rating + " → " + .@new_rating + " (-" + .@k + ")";
		}
	}
	
	return .@new_rating;
}
```

---

## 📚 Summary
✅ Balancing importance ✅ Level/class/rating methods ✅ SQL queue system ✅ Automatic matchmaking ✅ Alternating distribution algorithm ✅ ELO rating system ✅ Post-match rating update

**[→ Next: BG Objectives](lesson-09-bg-objetivos.md)**
[← Previous](lesson-07-bg-basico.md) | [Module](README.md)
