# Lesson 10: Multi-Boss Systems - Managing Multiple Bosses

## 🎯 Lesson Objective

Master the management of multiple simultaneous bosses with load balancing, prioritization, and scalable systems.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-09 completed

---

## 📖 Why Does This Matter?

**Multiple bosses** = **Variety** and **Replayability**!

**Only 1 Boss:**
- ❌ Monotony
- ❌ Everyone in same place
- ❌ No variety
- ❌ **Boring!**

**Multiple bosses:**
- ✅ Constant variety
- ✅ Strategic choices
- ✅ Player distribution
- ✅ **Rich gameplay!**

### Real-World Analogy

```
1 RESTAURANT:              FOOD COURT:
┌──────────────────┐       ┌───────────────────────┐
│ 1 option         │       │ 10+ options           │
│ Huge line        │  VS   │ Distributed           │
│ Monotony         │       │ Variety               │
│                  │       │ → CHOICE!             │
└──────────────────┘       └───────────────────────┘
```

**Multi-boss** = Options and variety!

---

## 💡 Multiple Boss Challenges

### Problems to Solve

```
CHALLENGES:
═══════════

1. TRACKING
   • Which boss is alive?
   • When respawn?
   • Who killed?

2. LOAD BALANCING
   • Avoid everyone on same boss
   • Distribute rewards
   • Performance

3. SCALABILITY
   • Easy to add new bosses
   • No duplicated code
   • Maintainable

4. UI/UX
   • Clear dashboard
   • Status of all
   • Prioritization
```

---

## 🎓 Complete Example: Multi-Boss Manager

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-BOSS SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	MultiBossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// BOSS DATABASE
	// ═══════════════════════════════════════
	
	// Tier 1: Easy
	setarray .boss_tier1_names$[0],
		"[T1] Poring King",
		"[T1] Drops Queen",
		"[T1] Poporing Lord";
	
	setarray .boss_tier1_ids[0], 1002, 1113, 1031;
	setarray .boss_tier1_maps$[0], "prontera", "geffen", "payon";
	
	// Tier 2: Medium
	setarray .boss_tier2_names$[0],
		"[T2] Shadow Knight",
		"[T2] Dark Wizard";
	
	setarray .boss_tier2_ids[0], 1046, 1102;
	setarray .boss_tier2_maps$[0], "moc_fild01", "gef_fild01";
	
	// Tier 3: Hard
	setarray .boss_tier3_names$[0],
		"[T3] Ancient Dragon";
	
	setarray .boss_tier3_ids[0], 1039;
	setarray .boss_tier3_maps$[0], "pay_dun04";
	
	// ═══════════════════════════════════════
	// STATE ARRAYS
	// ═══════════════════════════════════════
	
	.total_bosses = getarraysize(.boss_tier1_names$) + 
	                getarraysize(.boss_tier2_names$) + 
	                getarraysize(.boss_tier3_names$);
	
	debugmes "[MULTI-BOSS] Total: " + .total_bosses + " bosses";
	
	// Initial spawn
	donpcevent "MultiBossSystem::OnSpawnAll";
	
	end;

OnSpawnAll:
	// ═══════════════════════════════════════
	// SPAWN ALL BOSSES
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  BOSS SYSTEM ACTIVATED!        ║", bc_all | bc_blue;
	announce "║  " + .total_bosses + " bosses available         ║", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	sleep 2000;
	
	// Tier 1
	for (.@i = 0; .@i < getarraysize(.boss_tier1_names$); .@i++) {
		monster .boss_tier1_maps$[.@i], 0, 0,
			.boss_tier1_names$[.@i],
			.boss_tier1_ids[.@i],
			1,
			"MultiBossSystem::OnTier1Killed_" + .@i;
		
		announce "━━ " + .boss_tier1_names$[.@i] + " @ " + .boss_tier1_maps$[.@i] + " ━━", bc_all | bc_green;
		sleep 1000;
	}
	
	// Tier 2
	for (.@i = 0; .@i < getarraysize(.boss_tier2_names$); .@i++) {
		monster .boss_tier2_maps$[.@i], 0, 0,
			.boss_tier2_names$[.@i],
			.boss_tier2_ids[.@i],
			1,
			"MultiBossSystem::OnTier2Killed_" + .@i;
		
		announce "━━ " + .boss_tier2_names$[.@i] + " @ " + .boss_tier2_maps$[.@i] + " ━━", bc_all | bc_yellow;
		sleep 1000;
	}
	
	// Tier 3
	for (.@i = 0; .@i < getarraysize(.boss_tier3_names$); .@i++) {
		monster .boss_tier3_maps$[.@i], 0, 0,
			.boss_tier3_names$[.@i],
			.boss_tier3_ids[.@i],
			1,
			"MultiBossSystem::OnTier3Killed_" + .@i;
		
		announce "━━ " + .boss_tier3_names$[.@i] + " @ " + .boss_tier3_maps$[.@i] + " ━━", bc_all | bc_red;
		sleep 1000;
	}
	
	announce "━━ ALL BOSSES ACTIVE! ━━", bc_all | bc_blue;
	
	end;

// ═══════════════════════════════════════
// TIER 1 KILLS
// ═══════════════════════════════════════

OnTier1Killed_0:
OnTier1Killed_1:
OnTier1Killed_2:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 15, getstrlen(.@label$)));
	
	.@killer$ = rid2name(killerrid);
	
	announce "━━ [T1] " + .boss_tier1_names$[.@id] + " defeated by " + .@killer$ + "! ━━", bc_all | bc_green;
	
	if (attachrid(killerrid)) {
		getexp 100000, 50000;
		getitem 512, 30;
		detachrid();
	}
	
	// Respawn in 1h
	sleep 3600000;
	
	monster .boss_tier1_maps$[.@id], 0, 0,
		.boss_tier1_names$[.@id],
		.boss_tier1_ids[.@id],
		1,
		"MultiBossSystem::OnTier1Killed_" + .@id;
	
	announce "━━ " + .boss_tier1_names$[.@id] + " respawned! ━━", bc_all | bc_green;
	
	end;

// Similar for Tier 2 and 3 (omitted for brevity)
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Duplicated Code

```javascript
// ✗ PROBLEM:
// Copy/paste code for each boss
// Hard to maintain!
```

```javascript
// ✓ CORRECT:
// Use arrays and loops
for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
	// Dynamic spawn
}
```

---

### Error 2: No Load Balancing

```javascript
// ✗ PROBLEM:
// All bosses on same map
```

```javascript
// ✓ CORRECT:
// Distribute across different maps
setarray .boss_maps$[0], "prontera", "geffen", "payon";
```

---

### Error 3: Unmanaged Respawn

```javascript
// ✗ PROBLEM:
// Boss dies and doesn't respawn
```

```javascript
// ✓ CORRECT:
sleep 3600000;  // 1h
donpcevent "System::OnRespawnBoss_" + .@id;
```

---

## 🎮 Practical Exercises

### Challenge 1: 5 Bosses

**Objective:** System with 5 bosses

**Requirements:**
- Organized database
- Auto-respawn
- Dashboard

---

### Challenge 2: Tier System

**Objective:** 3 difficulty tiers

**Requirements:**
- Easy: 3 bosses
- Medium: 2 bosses
- Hard: 1 boss
- Scaled rewards

---

### Challenge 3: Boss Rotation

**Objective:** Only 3 bosses active at a time

**Requirements:**
- Automatic rotation
- Pool of 10+ bosses
- Random selection

---

## 📚 Lesson Summary

You learned:

✅ **Database** with arrays  
✅ **Multiple tiers**  
✅ **Load balancing**  
✅ **Dynamic labels**  
✅ **Managed auto-respawn**  
✅ **Multi-boss dashboard**  

### Verification Checklist

- [ ] Organized database?
- [ ] Multiple bosses working?
- [ ] Load balancing?
- [ ] Auto-respawn?
- [ ] Scalable?

---

## 🔗 Next Steps

**Next Lesson:** [Boss Ranking and Leaderboards](lesson-11-boss-ranking.md)

In the next lesson you'll learn:
- Kill leaderboards
- Top damage dealers
- Hall of fame
- Competitive systems

**Get ready for:** Competitive systems!

---

**[→ Next Lesson: Boss Ranking](lesson-11-boss-ranking.md)**

[← Previous Lesson: Boss Announcements](lesson-09-boss-announcements.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
