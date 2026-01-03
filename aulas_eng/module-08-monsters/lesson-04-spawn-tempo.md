# Lesson 04: Time-based Spawn and mobcount

## 🎯 Lesson Objective

Master `mobcount` for population tracking and create time-controlled spawn systems with dynamic limits.

**Estimated duration:** 1h 30min  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-03 complete

---

## 📖 Why Does This Matter?

**Population control** = **Performance** and **Balance**!

**Without control:**
- ❌ Lag from excess
- ❌ Empty from lack
- ❌ Unbalanced
- ❌ **Unstable server!**

**With control:**
- ✅ Ideal population
- ✅ Stable performance
- ✅ Perfect balance
- ✅ **Consistent experience!**

### Real World Analogy

```
AQUARIUM:                  RO SERVER:
┌──────────────────┐       ┌───────────────────────┐
│ Too many fish    │       │ Too many mobs         │
│ → Low oxygen     │  ←→   │ → Server lag          │
│ → Death          │       │ → Crashes             │
└──────────────────┘       └───────────────────────┘

┌──────────────────┐       ┌───────────────────────┐
│ Monitor          │       │ mobcount()            │
│ population       │  ←→   │ population            │
│ Add as needed    │       │ Controlled spawn      │
│                  │       │ Dynamic balance       │
└──────────────────┘       └───────────────────────┘
```

**mobcount** = Server population monitor!

---

## 💡 The mobcount Command

### Syntax

```javascript
.@count = mobcount("map", "event_label");
.@count = mobcount("map", "All");
```

### Returns

```
mobcount() RETURNS:
══════════════════

Number of alive monsters on map

Filters:
• "All" → All mobs
• "NPC::Label" → Only with this event
• Includes ALL mobs (not just script-spawned)
```

### Usage Examples

```javascript
// Count all mobs in Prontera
.@total = mobcount("prontera", "All");

// Count only boss with specific event
.@boss_count = mobcount("prontera", "BossSystem::OnBossDead");

// Check if area is clear
if (mobcount("prt_maze01", "All") == 0) {
	announce "Area clear!", bc_map;
}
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Spawn with Maximum Limit

**Objective:** Always maintain 50 mobs on map.

```javascript
//═══════════════════════════════════════════════════════════
// POPULATION CONTROLLER
//═══════════════════════════════════════════════════════════

-	script	PopulationControl	-1,{
end;

OnInit:
	// Configuration
	.max_mobs = 50;
	.check_interval = 60;  // seconds
	
	// Start system
	initnpctimer;
	end;

OnTimer60000:
	// ═══════════════════════════════════════
	// CHECK CURRENT POPULATION
	// ═══════════════════════════════════════
	
	.@current = mobcount("prontera", "All");
	
	mes "Current population: " + .@current;
	
	// ═══════════════════════════════════════
	// SPAWN IF NEEDED
	// ═══════════════════════════════════════
	
	if (.@current < .max_mobs) {
		.@to_spawn = .max_mobs - .@current;
		
		monster "prontera", 0, 0, "Population Mob", 1002, .@to_spawn;
		
		announce "━━ " + .@to_spawn + " mobs spawned (Total: " + .max_mobs + ") ━━", bc_map | bc_blue;
	}
	
	// Restart timer
	initnpctimer;
	end;
}
```

---

## 🔍 Line by Line Analysis

```javascript
.@current = mobcount("prontera", "All");
```
**→** Counts ALL mobs in Prontera  
**→** Returns exact number  
**→** Base for spawn decisions

```javascript
if (.@current < .max_mobs) {
	.@to_spawn = .max_mobs - .@current;
```
**→** **ESSENTIAL LOGIC:** Complete up to maximum  
**→** Only spawns what's needed (doesn't exceed)  
**→** Maintains constant population

```javascript
monster "prontera", 0, 0, "Population Mob", 1002, .@to_spawn;
```
**→** Dynamic variable (.@to_spawn)  
**→** Exact quantity to reach max  
**→** **EFFICIENT** (doesn't waste spawns)

---

### Example 2: Advanced - Complete Wave System

**Objective:** Progressive wave system with tracking.

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	WaveDefenseSystem	-1,{
end;

OnInit:
	// Config
	.active = 0;
	.wave = 0;
	.max_waves = 5;
	end;

OnStartWave:
	// ═══════════════════════════════════════
	// START SYSTEM
	// ═══════════════════════════════════════
	
	.active = 1;
	.wave = 1;
	.killed_total = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  WAVE DEFENSE STARTED!         ║", bc_all | bc_yellow;
	announce "║  Total Waves: " + .max_waves + "              ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	sleep 3000;
	
	donpcevent "WaveDefenseSystem::OnSpawnWave";
	end;

OnSpawnWave:
	if (!.active) end;
	
	// ═══════════════════════════════════════
	// ANNOUNCE WAVE
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "WAVE " + .wave + "/" + .max_waves, bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	// ═══════════════════════════════════════
	// CALCULATE DIFFICULTY
	// ═══════════════════════════════════════
	
	.@amount = 10 * .wave;
	.@mob_id = 1002 + ((.wave - 1) * 10);
	
	if (.@mob_id > 1113) .@mob_id = 1113;
	
	// ═══════════════════════════════════════
	// SPAWN WAVE
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 100, 200, 200, "Wave " + .wave + " Mob", .@mob_id, .@amount, "WaveDefenseSystem::OnMobKilled";
	
	.current_wave_mobs = .@amount;
	.killed_this_wave = 0;
	
	announce "━━ " + .@amount + " monsters appeared! ━━", bc_all | bc_blue;
	
	// Start checking
	donpcevent "WaveDefenseSystem::OnCheckWave";
	end;

OnCheckWave:
	// ═══════════════════════════════════════
	// CHECK IF WAVE IS CLEAR
	// ═══════════════════════════════════════
	
	while (.active && .killed_this_wave < .current_wave_mobs) {
		sleep 5000;  // Check every 5s
		
		// Count remaining mobs
		.@remaining = mobcount("prontera", "WaveDefenseSystem::OnMobKilled");
		
		if (.@remaining == 0 && .killed_this_wave >= .current_wave_mobs) {
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// WAVE COMPLETE!
	// ═══════════════════════════════════════
	
	announce "✓ Wave " + .wave + " complete!", bc_all | bc_green;
	
	.wave++;
	
	if (.wave > .max_waves) {
		// ═══════════════════════════════════════
		// ALL WAVES COMPLETE!
		// ═══════════════════════════════════════
		
		announce "╔════════════════════════════════╗", bc_all | bc_green;
		announce "║  ✓ WAVE DEFENSE COMPLETE!      ║", bc_all | bc_green;
		announce "║  Total Kills: " + .killed_total + "             ║", bc_all | bc_green;
		announce "╚════════════════════════════════╝", bc_all | bc_green;
		
		.active = 0;
		.wave = 0;
		
	} else {
		// Next wave
		sleep 10000;
		donpcevent "WaveDefenseSystem::OnSpawnWave";
	}
	
	end;

OnMobKilled:
	// ═══════════════════════════════════════
	// KILL TRACKING
	// ═══════════════════════════════════════
	
	.killed_this_wave++;
	.killed_total++;
	
	// Periodic feedback
	if (.killed_this_wave % 5 == 0) {
		announce "━━ " + (.current_wave_mobs - .killed_this_wave) + " mobs remaining! ━━", bc_all | bc_yellow;
	}
	
	end;
}

// NPC to start
prontera,150,150,4	script	Wave Defense	4_M_SAGE_C	{
	mes "[Wave Defense]";
	mes "Start system?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Starting...";
	close2;
	
	donpcevent "WaveDefenseSystem::OnStartWave";
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Checking Before Spawning

```javascript
// ✗ PROBLEM:
monster "map", 0, 0, "Mob", 1002, 50;
// Always spawns 50 = excess!
```

```javascript
// ✓ CORRECT:
.@current = mobcount("map", "All");
if (.@current < 50) {
	.@to_spawn = 50 - .@current;
	monster "map", 0, 0, "Mob", 1002, .@to_spawn;
}
```

---

### Error 2: Wrong Label in mobcount

```javascript
// ✗ PROBLEM:
.@count = mobcount("map", "OnMobDead");
// Missing "NPC::" = always returns 0!
```

```javascript
// ✓ CORRECT:
.@count = mobcount("map", "MyScript::OnMobDead");
// Complete format
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Fixed Population

**Objective:** Always maintain 30 mobs

**Requirements:**
- mobcount every minute
- Complete to 30
- Spawn feedback

---

### Challenge 2: Intermediate - 3 Waves

**Objective:** 3 wave system

**Requirements:**
- Wave 1: 10 mobs
- Wave 2: 20 mobs  
- Wave 3: 30 mobs (boss)
- Kill tracking
- Announcements per wave

---

### Challenge 3: Advanced - Population Manager

**Objective:** Adaptive system

**Requirements:**
- Increase pop with online players
- Decrease if empty
- Multiple maps
- Status dashboard

---

## 📚 Lesson Summary

You learned:

✅ **mobcount** - count mobs on map  
✅ **Controlled population** - maximum limit  
✅ **Wave systems** - progressive waves  
✅ **Kill tracking**  
✅ **Dynamic balance**  
✅ **Optimized performance**  

### Verification Checklist

- [ ] Do I use mobcount correctly?
- [ ] Do I check before spawning?
- [ ] Is wave system functional?
- [ ] Is tracking implemented?
- [ ] Balanced population?

---

## 🔗 Next Steps

**Next Lesson:** [killmonster and Cleanup](lesson-05-killmonster.md)

In the next lesson you will learn:
- killmonster for labels
- killmonsterall for maps
- Controlled cleanup
- Emergency cleanup

**Get ready for:** Controlling mob death!

---

**[→ Next Lesson: killmonster](lesson-05-killmonster.md)**

[← Previous Lesson: Random Spawn](lesson-03-spawn-aleatorio.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
