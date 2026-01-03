# Lesson 11: Boss Ranking - Leaderboards and Competitive Systems

## 🎯 Lesson Objective

Master ranking and leaderboard systems for bosses, creating healthy competition and recognition for top players.

**Estimated duration:** 1h 30min  
**Level:** Advanced  
**Prerequisite:** Lessons 01-10 completed

---

## 📖 Why Does This Matter?

**Leaderboards** = **Competition** and **Motivation**!

**Without ranking:**
- ❌ No competition
- ❌ No recognition
- ❌ Kills forgotten
- ❌ **No meta-game!**

**With ranking:**
- ✅ Healthy competition
- ✅ Public recognition
- ✅ Constant motivation
- ✅ Bragging rights
- ✅ **Epic meta-game!**

### Real-World Analogy

```
WITHOUT RANKING:           WITH RANKING:
┌──────────────────┐       ┌───────────────────────┐
│ Won race         │       │ 🥇 1st place - John   │
│ ...so what?      │  VS   │ 🥈 2nd place - Mary   │
│                  │       │ 🥉 3rd place - Peter  │
│ Nobody remembers │       │ → HALL OF FAME!       │
└──────────────────┘       └───────────────────────┘
```

**Leaderboard** = Recognition and status!

---

## 💡 Ranking Types

```
CATEGORIES:
═══════════

1. TOTAL KILLS
   • Who killed most bosses

2. FASTEST KILL
   • Fastest time

3. DAMAGE RANKING
   • Highest DPS

4. FIRST BLOOD
   • First to kill

5. BOSS-SPECIFIC
   • Top killer of each boss

6. PARTY RANKING
   • Top parties
```

---

## 🎓 Complete Example: Boss Ranking System

```javascript
//═══════════════════════════════════════════════════════════
// BOSS RANKING SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	BossRankingSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// LEADERBOARD DATA (Top 10)
	// ═══════════════════════════════════════
	
	setarray .top_killers$[0], "", "", "", "", "", "", "", "", "", "";
	setarray .top_kills[0], 0, 0, 0, 0, 0, 0, 0, 0, 0, 0;
	
	// Boss-specific tracking
	.total_boss_kills = 0;
	
	debugmes "[RANKING] System initialized";
	
	end;

OnBossKilled:
	// ═══════════════════════════════════════
	// RECEIVE BOSS DATA
	// ═══════════════════════════════════════
	
	.@killer$ = getarg(0);  // Killer name
	.@boss_name$ = getarg(1);  // Boss name
	.@kill_time = getarg(2);  // Kill time
	
	if (.@killer$ == "") end;
	
	// ═══════════════════════════════════════
	// INCREMENT TOTAL
	// ═══════════════════════════════════════
	
	.total_boss_kills++;
	
	// ═══════════════════════════════════════
	// UPDATE LEADERBOARD
	// ═══════════════════════════════════════
	
	// Search for player in ranking
	.@found = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.top_killers$[.@i] == .@killer$) {
			.@found = .@i;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// INCREMENT KILLS
	// ═══════════════════════════════════════
	
	if (.@found >= 0) {
		// Player already in ranking
		.top_kills[.@found]++;
		.@new_kills = .top_kills[.@found];
		
	} else {
		// Player not in ranking
		// Add at the end
		.top_killers$[9] = .@killer$;
		.top_kills[9] = 1;
		.@new_kills = 1;
	}
	
	// ═══════════════════════════════════════
	// REORDER (Simple Bubble Sort)
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < 9; .@i++) {
		for (.@j = .@i + 1; .@j < 10; .@j++) {
			if (.top_kills[.@j] > .top_kills[.@i]) {
				// Swap kills
				.@temp_kills = .top_kills[.@i];
				.top_kills[.@i] = .top_kills[.@j];
				.top_kills[.@j] = .@temp_kills;
				
				// Swap names
				.@temp_name$ = .top_killers$[.@i];
				.top_killers$[.@i] = .top_killers$[.@j];
				.top_killers$[.@j] = .@temp_name$;
			}
		}
	}
	
	// ═══════════════════════════════════════
	// CHECK CURRENT POSITION
	// ═══════════════════════════════════════
	
	.@current_rank = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.top_killers$[.@i] == .@killer$) {
			.@current_rank = .@i + 1;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// RANKING ANNOUNCEMENT
	// ═══════════════════════════════════════
	
	if (.@current_rank >= 1 && .@current_rank <= 3) {
		// Top 3!
		if (.@current_rank == 1) {
			announce "━━ " + .@killer$ + " is #1 in ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_red;
		} else if (.@current_rank == 2) {
			announce "━━ " + .@killer$ + " is #2 in ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_blue;
		} else {
			announce "━━ " + .@killer$ + " is #3 in ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_yellow;
		}
	}
	
	end;
}

// ═══════════════════════════════════════════════════════════
// LEADERBOARD UI
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Boss Leaderboard	4_BOARD1	{
	mes "[🏆 Boss Leaderboard]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "   TOP 10 BOSS KILLERS";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total = getvariableofnpc(.total_boss_kills, "BossRankingSystem");
	
	mes "[General Statistics]";
	mes "Total boss kills: ^0000FF" + .@total + "^000000";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Top 10]";
	mes " ";
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@name$ = getvariableofnpc(.top_killers$[.@i], "BossRankingSystem");
		.@kills = getvariableofnpc(.top_kills[.@i], "BossRankingSystem");
		
		if (.@name$ == "" || .@kills == 0) {
			mes (.@i + 1) + ". ^808080[Empty]^000000";
		} else {
			// Colors by position
			if (.@i == 0) {
				mes (.@i + 1) + ". ^FF0000" + .@name$ + "^000000 - " + .@kills + " kills 🥇";
			} else if (.@i == 1) {
				mes (.@i + 1) + ". ^0000FF" + .@name$ + "^000000 - " + .@kills + " kills 🥈";
			} else if (.@i == 2) {
				mes (.@i + 1) + ". ^FFFF00" + .@name$ + "^000000 - " + .@kills + " kills 🥉";
			} else {
				mes (.@i + 1) + ". " + .@name$ + " - " + .@kills + " kills";
			}
		}
	}
	
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Check if player is in ranking
	.@player_rank = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@name$ = getvariableofnpc(.top_killers$[.@i], "BossRankingSystem");
		
		if (.@name$ == strcharinfo(0)) {
			.@player_rank = .@i + 1;
			break;
		}
	}
	
	mes "[Your Position]";
	
	if (.@player_rank > 0) {
		mes "Rank: ^00FF00#" + .@player_rank + "^000000";
		mes "Kills: ^0000FF" + getvariableofnpc(.top_kills[.@player_rank - 1], "BossRankingSystem") + "^000000";
	} else {
		mes "^808080You're not in Top 10^000000";
		mes " ";
		mes "Kill more bosses to enter!";
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **Leaderboard** with arrays  
✅ **Bubble sort** for ordering  
✅ **Top 10** tracking  
✅ **Recognition** by position  
✅ **Leaderboard UI**  
✅ **Healthy competition**  

### Verification Checklist

- [ ] Leaderboard working?
- [ ] Correct ordering?
- [ ] Clear UI?
- [ ] Recognition implemented?

---

## 🔗 Next Steps

**Next Lesson:** [addmonsterdrop - Custom Drops](lesson-12-addmonsterdrop.md)

In the next lesson you'll learn:
- addmonsterdrop
- delmonsterdrop
- Dynamic drop tables
- Custom loot

**Get ready for:** Controlling drops!

---

**[→ Next Lesson: addmonsterdrop](lesson-12-addmonsterdrop.md)**

[← Previous Lesson: Multi-Boss](lesson-10-multi-boss.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
