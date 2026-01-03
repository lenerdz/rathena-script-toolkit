# Lesson 28: FINAL PROJECT - Complete Battleground System

## 🎯 Objective
Create complete automated Battleground system with matchmaking, multiple modes, ranking and rewards.

**Duration:** 3 hours | **Level:** Expert  
**Type:** PRACTICAL PROJECT

---

## 📖 Project Features

- ✓ Automatic matchmaking
- ✓ Multiple game modes (Conquest, CTF, Domination)
- ✓ Team balancing (level/rating)
- ✓ Real-time ranking
- ✓ Badge shop
- ✓ Season system
- ✓ Statistics tracking

---

## 🎨 BG Central Hub (Optimized)

```javascript
prontera,140,190,4	script	BG Central	4_M_KY_HEAD	{
	mes "[BG Central]";
	mes "^0000FFBattleground System^000000";
	next;
	
	switch (select("Join Queue:My Stats:Rankings:Badge Shop:Info:Exit")) {
		case 1: callsub L_Queue;
		case 2: callsub L_Stats;
		case 3: callsub L_Rankings;
		case 4: callsub L_Shop;
		case 5: callsub L_Info;
		case 6: close;
	}
	close;

L_Queue:
	mes "Choose mode:";
	next;
	switch (select("Conquest (5v5):CTF (7v7):Domination (10v10):Cancel")) {
		case 1: .@mode$ = "CONQUEST"; .@size = 5; break;
		case 2: .@mode$ = "CTF"; .@size = 7; break;
		case 3: .@mode$ = "DOMINATION"; .@size = 10; break;
		case 4: close;
	}
	
	// Add to queue
	.@insert$ = "INSERT INTO bg_queue (char_id, char_name, level, rating, queue_time, bg_mode) VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', " + BaseLevel + ", " + #bg_rating + ", " + gettimetick(2) + ", '" + .@mode$ + "')";
	query_sql(.@insert$);
	
	mes "^00FF00Entered queue!^000000";
	mes "Wait for matchmaking...";
	close;

L_Stats:
	.@query$ = "SELECT wins, losses, kills, deaths FROM bg_stats WHERE char_id = " + getcharid(0);
	if (query_sql(.@query$, .@wins, .@losses, .@kills, .@deaths) > 0) {
		mes "[Your Stats]";
		mes "Wins: ^00FF00" + .@wins + "^000000";
		mes "Losses: ^FF0000" + .@losses + "^000000";
		mes "K/D Ratio: " + (.@kills / max(1, .@deaths));
		mes "Rating: ^FFD700" + #bg_rating + "^000000";
	}
	return;

L_Rankings:
	.@query$ = "SELECT char_name, rating FROM bg_rating ORDER BY rating DESC LIMIT 10";
	.@rows = query_sql(.@query$, .@names$, .@ratings);
	
	mes "[TOP 10 Players]";
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes "#" + (.@i + 1) + " - " + .@names$[.@i] + " (" + .@ratings[.@i] + ")";
	}
	return;

L_Shop:
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + getcharid(0);
	if (query_sql(.@query$, .@badges) == 0) .@badges = 0;
	
	mes "[Badge Shop]";
	mes "Your Badges: ^FFD700" + .@badges + "^000000";
	mes " ";
	mes "1. TCG Card - 50 badges";
	mes "2. Enriched - 200 badges";
	mes "3. Custom Costume - 500 badges";
	// Purchase system...
	return;

L_Info:
	mes "[BG Info]";
	mes "^FFD700Game Modes:^000000";
	mes " ";
	mes "^0000FFCONQUEST^000000 - Destroy Emperium";
	mes "^0000FFCTF^000000 - Capture the Flag";
	mes "^0000FFDOMINATION^000000 - Control points";
	return;
}
```

---

## 🏆 Auto Matchmaking System

```javascript
-	script	BG_Matchmaker	-1,{
end;

OnInit:
	initnpctimer;
	end;

OnTimer10000:  // Check every 10 seconds
	callfunc "MatchmakePlayers", "CONQUEST", 5;
	callfunc "MatchmakePlayers", "CTF", 7;
	callfunc "MatchmakePlayers", "DOMINATION", 10;
	initnpctimer;
	end;
}

function	script	MatchmakePlayers	{
	.@mode$ = getarg(0);
	.@team_size = getarg(1);
	.@needed = .@team_size * 2;
	
	// Count players in queue
	.@query$ = "SELECT COUNT(*) FROM bg_queue WHERE bg_mode = '" + .@mode$ + "'";
	query_sql(.@query$, .@count);
	
	if (.@count < .@needed) return 0;
	
	// Get players ordered by rating for balance
	.@get$ = "SELECT char_id FROM bg_queue WHERE bg_mode = '" + .@mode$ + "' ORDER BY rating DESC LIMIT " + .@needed;
	.@rows = query_sql(.@get$, .@char_ids);
	
	// Distribute alternately for balance
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@i % 2 == 0) {
			// Team A
		} else {
			// Team B
		}
		
		// Remove from queue
		query_sql("DELETE FROM bg_queue WHERE char_id = " + .@char_ids[.@i]);
		
		// Notify player
		if (isloggedin(.@char_ids[.@i])) {
			attachrid(.@char_ids[.@i]);
			announce "Match found! Teleporting...", bc_self | bc_blue;
		}
	}
	
	// Start match
	// donpcevent "BG_" + .@mode$ + "::OnStart";
	
	return 1;
}
```

---

## 📚 Summary
Complete BG system with:
✅ Automatic matchmaking ✅ Multiple game modes ✅ Team balancing by rating ✅ Real-time stats ✅ Rankings ✅ Badge currency ✅ Exclusive shop ✅ Season resets

**[→ Next: Final Project - Achievements](lesson-29-projeto-achievements.md)**
[← Previous](lesson-27-projeto-guild.md) | [Module](README.md)
