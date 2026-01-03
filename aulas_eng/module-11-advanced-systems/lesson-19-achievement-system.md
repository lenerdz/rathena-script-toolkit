# Lesson 19: Achievement System

## 🎯 Objective
Implement complete achievement system with tracking, rewards and titles.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Achievement System

**Achievements** = Accomplishments that players unlock by completing objectives.

**Types:**
1. **EXPLORATION** (Maps visited)
2. **COMBAT** (Kills, MVPs)
3. **SOCIAL** (Friends, Guild)
4. **COLLECTION** (Items collected)
5. **PROGRESSION** (Levels, Jobs)

---

## 💡 Achievement Commands

```javascript
// Add achievement
achievementadd achievement_id;

// Remove
achievementremove achievement_id;

// Check if has
achievementexists(achievement_id)

// Complete
achievementcomplete achievement_id;

// Update progress
achievementupdate achievement_id, objective_id, progress;
```

---

## 🎨 Achievement Database

File: `db/achievement_db.txt`

```
// ID, GroupID, Name, Rewards, Score
1,1,"First Kill",501:10,10
2,1,"Hunter",0,20
3,2,"Explorer",0,30
```

---

## 🔧 Achievement Manager NPC (Optimized)

```javascript
prontera,150,190,4	script	Achievements	4_BOARD3	{
	mes "[Achievements]";
	mes "Achievement System!";
	next;
	
	mes "Categories:";
	next;
	
	switch (select("Combat:Exploration:Collection:Social:View All:Rewards")) {
		case 1: callsub L_ShowCategory, "Combat";
		case 2: callsub L_ShowCategory, "Exploration";
		case 3: callsub L_ShowCategory, "Collection";
		case 4: callsub L_ShowCategory, "Social";
		case 5: callsub L_ShowAll;
		case 6: callsub L_Rewards;
	}
	close;

L_ShowCategory:
	mes "[" + getarg(0) + " Achievements]";
	mes "Achievement list...";
	return;

L_ShowAll:
	mes "[All Achievements]";
	// Show all achievements with progress
	return;

L_Rewards:
	mes "[Rewards]";
	mes "Trade points for items!";
	return;
}
```

---

## 🏆 Points System

```sql
CREATE TABLE IF NOT EXISTS `achievement_points` (
  `char_id` INT PRIMARY KEY,
  `points` INT DEFAULT 0,
  `achievements_completed` INT DEFAULT 0
);
```

**How it works:**
- Complete achievement → Earn points
- Spend points in shop → Get exclusive items
- Ranking by points

---

## 📚 Summary
✅ Achievement system ✅ Achievement commands ✅ Categories (Combat, Exploration, Collection, Social) ✅ Point rewards ✅ Achievement database ✅ Tracking system ✅ Manager NPC

**[→ Next: Titles and Badges](lesson-20-titulos-badges.md)**
[← Previous](lesson-18-evolution.md) | [Module](README.md)
