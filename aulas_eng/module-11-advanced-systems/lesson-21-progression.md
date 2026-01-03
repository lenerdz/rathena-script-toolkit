# Lesson 21: Progression Tracking

## 🎯 Objective
Implement player progression tracking system: quests, kills, milestones.

**Duration:** 1.5 hours | **Level:** Advanced

---

## 📖 Progression System

**Tracking** = Monitor player progress across different areas.

**Metrics:**
- Quests completed
- Monsters killed
- MVPs defeated
- Maps explored
- Items collected
- Zeny earned/spent
- Playtime

---

## 💡 SQL Structure

```sql
CREATE TABLE IF NOT EXISTS `player_progression` (
  `char_id` INT PRIMARY KEY,
  `quests_completed` INT DEFAULT 0,
  `monsters_killed` INT DEFAULT 0,
  `mvps_killed` INT DEFAULT 0,
  `maps_explored` INT DEFAULT 0,
  `total_zeny_earned` BIGINT DEFAULT 0,
  `total_playtime` INT DEFAULT 0,
  `last_update` INT NOT NULL
);
```

---

## 🎨 Tracking Events

```javascript
-	script	ProgressionTracker	-1,{
end;

OnPCLoginEvent:
	@session_start = gettimetick(2);
	end;

OnPCLogoutEvent:
	.@playtime = gettimetick(2) - @session_start;
	.@query$ = "UPDATE player_progression SET total_playtime = total_playtime + " + .@playtime + " WHERE char_id = " + getcharid(0);
	query_sql(.@query$);
	end;

OnNPCKillEvent:
	.@query$ = "UPDATE player_progression SET monsters_killed = monsters_killed + 1 WHERE char_id = " + getcharid(0);
	query_sql(.@query$);
	
	// Check if MVP
	if (getmonsterinfo(killedrid, MOB_MVPEXP) > 0) {
		.@mvp$ = "UPDATE player_progression SET mvps_killed = mvps_killed + 1 WHERE char_id = " + getcharid(0);
		query_sql(.@mvp$);
	}
	end;
}
```

---

## 📊 Progression Dashboard

```javascript
prontera,165,190,4	script	Progression	4_BOARD1	{
	mes "[Progression]";
	mes "Your server progress!";
	next;
	
	.@query$ = "SELECT * FROM player_progression WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@quests, .@kills, .@mvps, .@maps, .@zeny, .@time) > 0) {
		mes "^0000FFYour Statistics:^000000";
		mes "━━━━━━━━━━━━━━━";
		mes "Quests: ^00FF00" + .@quests + "^000000";
		mes "Kills: ^00FF00" + .@kills + "^000000";
		mes "MVPs: ^FFD700" + .@mvps + "^000000";
		mes "Maps: ^00FF00" + .@maps + "^000000";
		mes "Zeny earned: ^FFD700" + .@zeny + "z^000000";
		mes "Playtime: ^0000FF" + (.@time / 3600) + "h^000000";
	}
	else {
		mes "No progression data yet!";
	}
	
	close;
}
```

---

## 🎁 Milestone Rewards

```javascript
function	script	CheckMilestones	{
	.@query$ = "SELECT monsters_killed, mvps_killed FROM player_progression WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@kills, .@mvps) > 0) {
		// Check milestones
		if (.@kills == 1000 && !#milestone_1000kills) {
			announce "Milestone: 1000 Kills!", bc_self | bc_blue;
			getitem 7227, 5;  // TCG Cards
			#milestone_1000kills = 1;
		}
		
		if (.@mvps == 50 && !#milestone_50mvps) {
			announce "Milestone: 50 MVPs defeated!", bc_self | bc_blue;
			getitem 674, 1;  // Enriched Elunium
			#milestone_50mvps = 1;
		}
	}
	
	return 1;
}
```

---

## 📚 Summary
✅ Progression tracking system ✅ SQL structure ✅ Auto-tracking events (login, logout, kills) ✅ Dashboard NPC ✅ Milestone system ✅ Automatic rewards ✅ Statistics display

**[→ Next: Achievement Rewards](lesson-22-achievement-rewards.md)**
[← Previous](lesson-20-titulos-badges.md) | [Module](README.md)
