# Lesson 22: Achievement Rewards and Shop

## 🎯 Objective
Create reward system for achievements and exclusive achievement point shop.

**Duration:** 1.5 hours | **Level:** Advanced

---

## 📖 Reward System

**Achievement Points** = Virtual currency earned by completing achievements.

**How it works:**
```
Complete Achievement → Earn Points → Spend in Shop → Get Exclusive Items
```

---

## 💡 SQL Structure

```sql
CREATE TABLE IF NOT EXISTS `achievement_shop` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `item_id` INT NOT NULL,
  `points_cost` INT NOT NULL,
  `stock` INT DEFAULT -1  -- -1 = unlimited
);

INSERT INTO achievement_shop VALUES
(1, 7227, 100, -1),   -- TCG Card: 100 pts
(2, 674, 500, 10),    -- Enriched Elunium: 500 pts (limited 10)
(3, 1545, 2000, 5);   -- Ice Pick: 2000 pts (limited 5)
```

---

## 🎨 Achievement Shop NPC

```javascript
prontera,170,190,4	script	Achievement Shop	4_F_KAFRA2	{
	mes "[Achievement Shop]";
	mes "Trade your Achievement Points!";
	next;
	
	// Get player points
	.@query$ = "SELECT points FROM achievement_points WHERE char_id = " + getcharid(0);
	if (query_sql(.@query$, .@points) == 0) .@points = 0;
	
	mes "Your Points: ^FFD700" + .@points + "^000000";
	next;
	
	mes "Available items:";
	mes "1. TCG Card - 100 pts";
	mes "2. Enriched Elunium - 500 pts";
	mes "3. Ice Pick - 2000 pts";
	next;
	
	.@choice = select("TCG Card:Enriched:Ice Pick:Exit");
	if (.@choice == 4) close;
	
	// Define item and cost
	switch (.@choice) {
		case 1: .@item = 7227; .@cost = 100; break;
		case 2: .@item = 674; .@cost = 500; break;
		case 3: .@item = 1545; .@cost = 2000; break;
	}
	
	// Check points
	if (.@points < .@cost) {
		mes "^FF0000Insufficient points!^000000";
		close;
	}
	
	// Check inventory
	if (checkweight(.@item, 1) == 0) {
		mes "Inventory full!";
		close;
	}
	
	// Purchase
	.@update$ = "UPDATE achievement_points SET points = points - " + .@cost + " WHERE char_id = " + getcharid(0);
	query_sql(.@update$);
	
	getitem .@item, 1;
	
	mes "^00FF00Purchase completed!^000000";
	mes "Remaining: ^FFD700" + (.@points - .@cost) + " pts^000000";
	close;
}
```

---

## 🎁 Point Earning System

```javascript
function	script	GiveAchievementPoints	{
	.@char_id = getarg(0);
	.@points = getarg(1);
	.@reason$ = getarg(2, "Achievement");
	
	// Check if exists
	.@check$ = "SELECT points FROM achievement_points WHERE char_id = " + .@char_id;
	
	if (query_sql(.@check$, .@current) == 0) {
		// Create record
		.@insert$ = "INSERT INTO achievement_points (char_id, points, achievements_completed) VALUES (" + .@char_id + ", " + .@points + ", 1)";
		query_sql(.@insert$);
	}
	else {
		// Update
		.@update$ = "UPDATE achievement_points SET points = points + " + .@points + ", achievements_completed = achievements_completed + 1 WHERE char_id = " + .@char_id;
		query_sql(.@update$);
	}
	
	// Notify player
	if (isloggedin(.@char_id)) {
		attachrid(.@char_id);
		announce "You earned " + .@points + " Achievement Points! (" + .@reason$ + ")", bc_self | bc_blue;
	}
	
	return 1;
}

// Usage example:
// callfunc "GiveAchievementPoints", getcharid(0), 50, "First MVP Kill";
```

---

## 🏆 Achievement Completion Rewards

```javascript
-	script	AchievementRewards	-1,{
end;

// When player completes achievement
OnAchievementComplete:
	// Reward based on achievement difficulty
	.@achievement_id = getarg(0);
	
	switch (.@achievement_id) {
		case 1:  // First Kill (Easy)
			callfunc "GiveAchievementPoints", getcharid(0), 10, "First Kill";
			break;
		case 10: // 100 MVPs (Hard)
			callfunc "GiveAchievementPoints", getcharid(0), 500, "100 MVPs";
			break;
		case 50: // Legendary (Very Hard)
			callfunc "GiveAchievementPoints", getcharid(0), 2000, "Legendary";
			getitem 7227, 10;  // Bonus items
			break;
	}
	
	end;
}
```

---

## 📚 Summary
✅ Achievement point system ✅ SQL structure for shop ✅ Achievement shop NPC ✅ Point earning mechanics ✅ Purchase system ✅ Stock management ✅ Automatic rewards ✅ Integration with achievement completion

**Congratulations! You completed the Achievement Systems block!** 🎉

**[→ Next: Custom Commands](lesson-23-custom-commands.md)**
[← Previous](lesson-21-progression.md) | [Module](README.md)
