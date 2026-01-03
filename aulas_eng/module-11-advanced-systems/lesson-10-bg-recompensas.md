# Lesson 10: BG Rewards and Badge System

## 🎯 Objective
Implement complete reward system for Battleground: badges, items, EXP, rankings and exclusive shops.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Reward System - Why?

### Without Rewards:
```
Players fight in BG → Get nothing → "Why play?" ❌ → Empty BG
```

### With Rewards:
```
Players fight → Earn Badges → Trade for exclusive items → Motivation! ✅
```

---

## 💡 Types of Rewards

### 1. Badges (BG Currency)
```javascript
How to Earn:
- Win match: 10 badges
- Lose match: 3 badges
- Match MVP: +5 badges
- Kill: +1 badge
- Assist: +0.5 badge
- Capture objective: +2 badges
```

### 2. EXP and Job EXP
```javascript
Base EXP = (Level * 100) * (Performance)
Job EXP = Base EXP / 2

Performance:
- Won: 100%
- Lost: 50%
- MVP: +50%
```

### 3. Special Items
- Consumables, Exclusive equipment, Rare cards, Costumes, Titles

### 4. Rating/Ranking
- ELO system, Leaderboards, Rank titles, Seasonal rewards

---

## 🎨 SQL for Badges

```sql
CREATE TABLE IF NOT EXISTS `bg_badges` (
  `char_id` INT PRIMARY KEY,
  `char_name` VARCHAR(30) NOT NULL,
  `badges` INT DEFAULT 0,
  `total_earned` INT DEFAULT 0,
  `total_spent` INT DEFAULT 0,
  `last_update` INT NOT NULL,
  INDEX `idx_badges` (`badges` DESC)
) ENGINE=MyISAM;

CREATE TABLE IF NOT EXISTS `bg_badge_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `amount` INT NOT NULL,
  `type` VARCHAR(20) NOT NULL,
  `reason` VARCHAR(100) NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`)
) ENGINE=MyISAM;
```

---

## 🔧 Badge Functions

```javascript
// ADD BADGES
function	script	BG_AddBadges	{
	.@char_id = getarg(0);
	.@amount = getarg(1);
	.@reason$ = getarg(2, "Battleground");
	
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	
	if (query_sql(.@query$, .@current) == 0) {
		// First time, create record
		.@create$ = "INSERT INTO bg_badges (char_id, char_name, badges, total_earned, last_update) " +
		             "VALUES (" + .@char_id + ", '" + escape_sql(rid2name(.@char_id)) + "', " +
		             .@amount + ", " + .@amount + ", " + gettimetick(2) + ")";
		query_sql(.@create$);
		.@new_badges = .@amount;
	}
	else {
		.@new_badges = .@current + .@amount;
		.@update$ = "UPDATE bg_badges SET badges = " + .@new_badges + ", total_earned = total_earned + " + .@amount + ", last_update = " + gettimetick(2) + " WHERE char_id = " + .@char_id;
		query_sql(.@update$);
	}
	
	// Log
	.@log$ = "INSERT INTO bg_badge_log (char_id, amount, type, reason, timestamp) VALUES (" + .@char_id + ", " + .@amount + ", 'EARN', '" + escape_sql(.@reason$) + "', " + gettimetick(2) + ")";
	query_sql(.@log$);
	
	// Notify player
	if (isloggedin(.@char_id)) {
		attachrid(.@char_id);
		dispbottom "You earned " + .@amount + " Badges! (" + .@reason$ + ")";
		dispbottom "Total: " + .@new_badges + " Badges";
	}
	
	return .@new_badges;
}

// REMOVE BADGES (Spent)
function	script	BG_RemoveBadges	{
	.@char_id = getarg(0);
	.@amount = getarg(1);
	.@reason$ = getarg(2, "Purchase");
	
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	
	if (query_sql(.@query$, .@current) == 0) return -1;
	if (.@current < .@amount) return -2;
	
	.@new_badges = .@current - .@amount;
	.@update$ = "UPDATE bg_badges SET badges = " + .@new_badges + ", total_spent = total_spent + " + .@amount + ", last_update = " + gettimetick(2) + " WHERE char_id = " + .@char_id;
	query_sql(.@update$);
	
	.@log$ = "INSERT INTO bg_badge_log (char_id, amount, type, reason, timestamp) VALUES (" + .@char_id + ", -" + .@amount + ", 'SPEND', '" + escape_sql(.@reason$) + "', " + gettimetick(2) + ")";
	query_sql(.@log$);
	
	return .@new_badges;
}

// GET BADGES
function	script	BG_GetBadges	{
	.@char_id = getarg(0);
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	if (query_sql(.@query$, .@badges) == 0) return 0;
	return .@badges;
}
```

---

## 🏆 Reward Distribution System

```javascript
function	script	BG_DistributeRewards	{
	.@winner = getarg(0);
	.@loser = getarg(1);
	.@mode$ = getarg(2, "CONQUEST");
	
	// BASE REWARDS
	.@win_badges = 10;
	.@lose_badges = 3;
	.@win_exp = 50000;
	.@lose_exp = 15000;
	
	// Adjust by mode
	switch (.@mode$) {
		case "CTF":
			.@win_badges = 12;
			.@win_exp = 60000;
			break;
		case "DOMINATION":
			.@win_badges = 15;
			.@win_exp = 70000;
			break;
	}
	
	// CALCULATE MVP
	.@mvp_id = callfunc("BG_CalculateMVP", .@winner);
	
	// GIVE REWARDS TO WINNING TEAM
	// (Iterate through team members)
	
	// Winner
	.@badges = .@win_badges;
	.@exp = .@win_exp;
	
	// MVP bonus
	if (getcharid(0) == .@mvp_id) {
		.@badges += 5;
		.@exp += 25000;
		announce strcharinfo(0) + " was MVP!", bc_map | bc_blue;
	}
	
	callfunc "BG_AddBadges", getcharid(0), .@badges, "Victory in " + .@mode$;
	getexp .@exp, .@exp / 2;
	callfunc "UpdateBGRating", getcharid(0), 1;
	
	dispbottom "═══════════════════════";
	dispbottom "VICTORY!";
	dispbottom "Badges: +" + .@badges;
	dispbottom "EXP: +" + .@exp;
	dispbottom "═══════════════════════";
	
	// Loser
	callfunc "BG_AddBadges", getcharid(0), .@lose_badges, "Participation in " + .@mode$;
	getexp .@lose_exp, .@lose_exp / 2;
	callfunc "UpdateBGRating", getcharid(0), 0;
	
	return 1;
}
```

---

## 🛒 Badge Shop

```javascript
prontera,165,180,4	script	Badge Shop	4_F_KAFRA3	{
	mes "[Badge Shop]";
	mes "Battleground Badge Shop";
	mes " ";
	
	.@badges = callfunc("BG_GetBadges", getcharid(0));
	mes "Your Badges: ^FFD700" + .@badges + "^000000";
	next;
	
	mes "What would you like to buy?";
	next;
	
	switch (select("Consumables:Equipment:Cards:Costumes:History:Exit")) {
		case 1: goto L_Consumables;
		case 2: goto L_Equipment;
		case 3: goto L_Cards;
		case 4: goto L_Costumes;
		case 5: goto L_History;
		case 6: close;
	}

L_Consumables:
	mes "[Badge Shop]";
	mes "^00FF00Consumables^000000";
	mes " ";
	mes "1. White Potion (50x) - 5 Badges";
	mes "2. Blue Potion (50x) - 5 Badges";
	mes "3. Yggdrasil Berry - 50 Badges";
	mes "4. Speed Potion (10x) - 20 Badges";
	next;
	
	.@choice = select("White Potion:Blue Potion:Yggdrasil:Speed Potion:Back");
	
	if (.@choice == 5) goto L_Start;
	
	switch (.@choice) {
		case 1: .@item = 504; .@amount = 50; .@cost = 5; .@name$ = "White Potion"; break;
		case 2: .@item = 505; .@amount = 50; .@cost = 5; .@name$ = "Blue Potion"; break;
		case 3: .@item = 607; .@amount = 1; .@cost = 50; .@name$ = "Yggdrasil"; break;
		case 4: .@item = 645; .@amount = 10; .@cost = 20; .@name$ = "Speed Potion"; break;
	}
	
	mes "Buy: ^0000FF" + .@amount + "x " + .@name$ + "^000000";
	mes "Cost: ^FF0000" + .@cost + " Badges^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) close;
	
	if (.@badges < .@cost) {
		mes "^FF0000Insufficient Badges!^000000";
		close;
	}
	
	if (checkweight(.@item, .@amount) == 0) {
		mes "Inventory full!";
		close;
	}
	
	.@result = callfunc("BG_RemoveBadges", getcharid(0), .@cost, "Purchase: " + .@name$);
	
	if (.@result < 0) {
		mes "Error processing purchase!";
		close;
	}
	
	getitem .@item, .@amount;
	
	mes "^00FF00Purchase completed!^000000";
	mes "Remaining badges: ^FFD700" + .@result + "^000000";
	close;

L_History:
	mes "[Badge Shop]";
	mes "Badge History";
	mes " ";
	
	.@query$ = "SELECT amount, type, reason, FROM_UNIXTIME(timestamp) FROM bg_badge_log WHERE char_id = " + getcharid(0) + " ORDER BY timestamp DESC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@amounts, .@types$, .@reasons$, .@times$);
	
	if (.@rows == 0) {
		mes "No history!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@types$[.@i] == "EARN") {
			.@color$ = "^00FF00+";
		}
		else {
			.@color$ = "^FF0000-";
		}
		
		mes .@color$ + .@amounts[.@i] + "^000000 - " + .@reasons$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;
}
```

---

## 📚 Summary
✅ Complete Badge system ✅ Add/remove badge functions ✅ Auto reward distribution ✅ MVP calculation ✅ EXP system ✅ Exclusive Badge shop ✅ Transaction history ✅ Rating integration

**Congratulations! You completed the Battleground Systems block!** 🎉

**[→ Next: Advanced SQL Queries](lesson-11-sql-queries.md)**
[← Previous](lesson-09-bg-objetivos.md) | [Module](README.md)
