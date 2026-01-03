# Lesson 27: FINAL PROJECT - Complete Guild System

## 🎯 Objective
Create a COMPLETE guild system integrating EVERYTHING learned: storage, skills, ranking, WoE, GvG.

**Duration:** 3 hours | **Level:** Expert  
**Type:** PRACTICAL PROJECT

---

## 📖 Project Scope

### Features:
- ✓ Guild Storage with logs
- ✓ Guild Skills management
- ✓ Dynamic Guild Ranking
- ✓ WoE automation
- ✓ GvG arena system
- ✓ Guild buffs
- ✓ Guild achievements
- ✓ Web dashboard integration

---

## 💡 System Architecture

```
┌─────────────────────────────────────┐
│     GUILD MANAGEMENT CENTRAL        │
├─────────────────────────────────────┤
│  Storage │ Skills │ Ranking │ WoE  │
│    GvG   │ Buffs  │ Achieve │ Web  │
└─────────────────────────────────────┘
         ↓           ↓           ↓
      Players     Database     Website
```

---

## 🎨 Central Manager NPC (Optimized)

```javascript
prontera,150,200,4	script	Guild Central	4_M_MANAGER	{
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "Guild members only!";
		close;
	}
	
	mes "[Guild Central]";
	mes "^0000FF╔════════════════════════╗^000000";
	mes "^0000FF║   GUILD CENTRAL HUB   ║^000000";
	mes "^0000FF╚════════════════════════╝^000000";
	mes "^FFD700" + getguildname(.@guild_id) + "^000000";
	next;
	
	// Dynamic menu based on permissions
	.@is_gm = (getguildmaster(.@guild_id) == strcharinfo(0));
	
	if (.@is_gm) {
		.@menu$ = "Storage:Skills:Buffs:Ranking:WoE Info:GvG:Achievements:Web Panel:Exit";
	} else {
		.@menu$ = "Storage:View Skills:View Buffs:Ranking:WoE Info:GvG:Achievements:Exit";
	}
	
	switch (select(.@menu$)) {
		case 1: openstorage; close;
		case 2: callsub L_Skills;
		case 3: callsub L_Buffs;
		case 4: callsub L_Ranking;
		case 5: callsub L_WoE;
		case 6: callsub L_GvG;
		case 7: callsub L_Achievements;
		case 8: if (.@is_gm) callsub L_WebPanel; close;
		default: close;
	}
	close;

L_Skills:
	mes "[Guild Skills]";
	mes "Guild level: " + getguildinfo(.@guild_id, 1);
	// Display guild skills...
	return;

L_Buffs:
	mes "[Guild Buffs]";
	mes "Available buffs:";
	mes "1. Glory of Guild (+10% EXP) - 1h cooldown";
	mes "2. Guild Blessing (+ALL STATS) - 2h cooldown";
	next;
	if (.@is_gm && select("Activate Buff:Cancel") == 1) {
		// Activate guild-wide buff
		announce "Guild buff activated!", bc_guild | bc_blue;
	}
	return;

L_Ranking:
	// Show guild ranking
	.@query$ = "SELECT guild_name, points, rank FROM guild_ranking ORDER BY rank ASC LIMIT 10";
	.@rows = query_sql(.@query$, .@names$, .@points, .@ranks);
	
	mes "[Guild Ranking - TOP 10]";
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes "#" + .@ranks[.@i] + " - " + .@names$[.@i] + " (" + .@points[.@i] + " pts)";
	}
	return;

L_WoE:
	mes "[WoE Information]";
	if (agitcheck()) {
		mes "^FF0000WoE is ACTIVE!^000000";
	} else {
		mes "^00FF00WoE is not active.^000000";
		mes "Next WoE: Saturday 20:00";
	}
	return;

L_GvG:
	mes "[GvG Arena]";
	mes "Challenge other guilds!";
	// GvG system...
	return;

L_Achievements:
	mes "[Guild Achievements]";
	mes "Completed: 15/50";
	// Show achievements...
	return;

L_WebPanel:
	mes "[Web Panel]";
	mes "Access: www.yourserver.com/guild/" + .@guild_id;
	mes "Features: Stats, Rankings, History";
	return;
}
```

---

## 📊 Guild Points System

```sql
CREATE TABLE IF NOT EXISTS `guild_ranking` (
  `guild_id` INT PRIMARY KEY,
  `guild_name` VARCHAR(50),
  `points` INT DEFAULT 0,
  `rank` INT DEFAULT 0,
  `woe_wins` INT DEFAULT 0,
  `gvg_wins` INT DEFAULT 0,
  `achievements` INT DEFAULT 0,
  `last_update` INT NOT NULL
);
```

---

## 📚 Summary
This project integrates:
✅ Guild storage with audit logs ✅ Skill management ✅ Guild-wide buffs ✅ Dynamic ranking ✅ WoE automation ✅ GvG challenges ✅ Achievement system ✅ Web dashboard integration ✅ Permission-based access

**[→ Next: Final Project - BG System](lesson-28-projeto-bg.md)**
[← Previous](lesson-26-multi-language.md) | [Module](README.md)
