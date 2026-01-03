# Lesson 20: Titles and Badges

## 🎯 Objective
Create custom title and visual badge systems for players.

**Duration:** 1.5 hours | **Level:** Advanced

---

## 📖 Title System

**Titles** = Special names displayed with player name.

**Visual Example:**
```
[Emperor] PlayerName
[Legendary Hunter] PlayerName
[Guild Master] PlayerName
```

---

## 💡 SQL Implementation

```sql
CREATE TABLE IF NOT EXISTS `player_titles` (
  `char_id` INT NOT NULL,
  `title_id` INT NOT NULL,
  `unlocked_at` INT NOT NULL,
  PRIMARY KEY (`char_id`, `title_id`)
);

CREATE TABLE IF NOT EXISTS `active_title` (
  `char_id` INT PRIMARY KEY,
  `title_id` INT NOT NULL
);
```

---

## 🎨 Title Manager NPC (Optimized)

```javascript
prontera,155,190,4	script	Title Manager	4_F_KAFRA1	{
	mes "[Title Manager]";
	mes "Manage your titles!";
	next;
	
	// Get unlocked titles
	.@query$ = "SELECT title_id FROM player_titles WHERE char_id = " + getcharid(0);
	.@rows = query_sql(.@query$, .@titles);
	
	if (.@rows == 0) {
		mes "You don't have any titles yet!";
		close;
	}
	
	mes "Choose a title:";
	// List titles with menu...
	// 1. [Emperor] - +5 ALL STATS
	// 2. [Hunter] - +10% EXP
	// 3. [Rich] - +5% Zeny Drop
	
	close;
}
```

---

## 🏅 Badge System

**Badges** = Visual icons displayed on player profile.

**Types:**
- **Achievement Badges** (Complete 100 quests)
- **Rank Badges** (Top 10 PvP)
- **Event Badges** (Participated in event)
- **Donation Badges** (VIP status)

**Implementation:**
```sql
CREATE TABLE IF NOT EXISTS `player_badges` (
  `char_id` INT NOT NULL,
  `badge_id` INT NOT NULL,
  `earned_at` INT NOT NULL,
  PRIMARY KEY (`char_id`, `badge_id`)
);
```

---

## 📚 Summary
✅ Title system ✅ SQL structure for titles ✅ Title manager NPC ✅ Badge system ✅ Visual customization ✅ Title/badge unlocking mechanics ✅ Display system

**[→ Next: Progression Tracking](lesson-21-progression.md)**
[← Previous](lesson-19-achievement-system.md) | [Module](README.md)
