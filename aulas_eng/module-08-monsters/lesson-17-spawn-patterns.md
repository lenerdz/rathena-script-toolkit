# Lesson 17: Spawn Patterns - Geometric and Tactical Patterns

## 🎯 Lesson Objective

Master advanced spawn patterns: circles, lines, waves, and tactical formations to create memorable encounters.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-16 completed

---

## 📖 Why Does This Matter?

**Spawn patterns** = **Epic encounters**!

**Random spawn:**
- ❌ No form
- ❌ No strategy
- ❌ Predictable
- ❌ **Monotonous!**

**Spawn with patterns:**
- ✅ Tactical formations
- ✅ Impressive visual
- ✅ Challenging
- ✅ **Memorable!**

### Real-World Analogy

```
RANDOM SOLDIERS:           MILITARY FORMATION:
┌──────────────────┐       ┌───────────────────────┐
│ •   •            │       │    • • • • •          │
│   •      •       │  VS   │   • • ★ • •           │
│      •  •        │       │    • • • • •          │
│ No organization  │       │ → COORDINATED!        │
└──────────────────┘       └───────────────────────┘
```

**Spawn patterns** = Choreograph battles!

---

## 💡 Geometric Patterns

### Circle

```
CIRCLE SPAWN:
═════════════

        • (x, y-r)
    •               •
•           ★           •
    •               •
        • (x, y+r)

Center (x, y)
Radius: r
```

### Line

```
LINE SPAWN:
═══════════

•  →  •  →  •  →  •  →  •

Start (x1, y1)
End (x2, y2)
Quantity: N
```

### Grid

```
GRID SPAWN:
═══════════

•  •  •  •  •
•  •  •  •  •
•  •  ★  •  •
•  •  •  •  •
•  •  •  •  •

Center (x, y)
Spacing: spacing
```

---

## 🎓 Progressive Examples

### Example 1: Circle Spawn

**Objective:** Spawn mobs in circular formation around player.

```javascript
//═══════════════════════════════════════════════════════════
// CIRCLE SPAWN PATTERN
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Circle Spawner	4_M_SAGE_C	{
	mes "[Circle Spawner]";
	mes "Spawn mobs in circle around you?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "How many mobs?";
	next;
	
	input .@count, 1, 20;
	
	mes "Spawning " + .@count + " mobs in circle...";
	close2;
	
	// ═══════════════════════════════════════
	// CALCULATE CIRCLE POSITIONS
	// ═══════════════════════════════════════
	
	.@center_x = getcharid(3) & 0xFFFF;  // Player X
	.@center_y = (getcharid(3) >> 16) & 0xFFFF;  // Player Y
	.@radius = 5;  // Radius of 5 cells
	
	.@pi = 3.14159;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		
		// Convert polar to cartesian
		.@x = .@center_x + (.@radius * cos(.@angle));
		.@y = .@center_y + (.@radius * sin(.@angle));
		
		// Spawn mob
		monster "prontera", .@x, .@y, "Circle Mob", 1002, 1;
	}
	
	announce "━━ " + .@count + " mobs spawned in CIRCLE! ━━", bc_map | bc_blue;
	
	end;
}
```

---

## 🔍 Mathematical Analysis

```javascript
.@angle_step = (2 * .@pi) / .@count;
```
**→** **360°** divided by number of mobs  
**→** Distributes evenly around circle  
**→** 2π radians = 360 degrees

```javascript
.@x = .@center_x + (.@radius * cos(.@angle));
.@y = .@center_y + (.@radius * sin(.@angle));
```
**→** **Polar → cartesian conversion**  
**→** cos() for X coordinate  
**→** sin() for Y coordinate

---

### Example 2: Wave Spawn

**Objective:** Progressive wave system with different patterns.

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SPAWN PATTERNS
//═══════════════════════════════════════════════════════════

-	script	WaveSpawnSystem	-1,{
end;

OnInit:
	.wave_active = 0;
	.current_wave = 0;
	end;

OnStartWaves:
	if (.wave_active) {
		announce "Waves already active!", bc_all;
		end;
	}
	
	.wave_active = 1;
	.current_wave = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  🌊 WAVE DEFENSE STARTED!      ║", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	donpcevent "WaveSpawnSystem::OnNextWave";
	end;

OnNextWave:
	if (!.wave_active) end;
	
	.current_wave++;
	
	// Clear previous wave
	killmonsterall "prontera";
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "   WAVE " + .current_wave, bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	sleep 3000;
	
	// ═══════════════════════════════════════
	// PATTERNS PER WAVE
	// ═══════════════════════════════════════
	
	switch (.current_wave) {
		case 1:
			// WAVE 1: SIMPLE CIRCLE
			donpcevent "WaveSpawnSystem::OnSpawnCircle";
			break;
		
		case 2:
			// WAVE 2: HORIZONTAL LINE
			donpcevent "WaveSpawnSystem::OnSpawnLine";
			break;
		
		case 3:
			// WAVE 3: GRID
			donpcevent "WaveSpawnSystem::OnSpawnGrid";
			break;
		
		case 4:
			// WAVE 4: DOUBLE CIRCLE
			donpcevent "WaveSpawnSystem::OnSpawnDoubleCircle";
			break;
		
		case 5:
			// WAVE 5: BOSS + MINIONS
			donpcevent "WaveSpawnSystem::OnSpawnBoss";
			break;
		
		default:
			// End
			donpcevent "WaveSpawnSystem::OnWavesComplete";
			end;
	}
	
	end;

OnSpawnCircle:
	// ═══════════════════════════════════════
	// WAVE 1: 8 MOBS IN CIRCLE
	// ═══════════════════════════════════════
	
	announce "Pattern: CIRCLE", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@radius = 10;
	.@count = 8;
	
	.@pi = 3.14159;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		.@x = .@center_x + (.@radius * cos(.@angle));
		.@y = .@center_y + (.@radius * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Wave 1", 1002, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count;
	end;

OnSpawnLine:
	// ═══════════════════════════════════════
	// WAVE 2: 10 MOBS IN LINE
	// ═══════════════════════════════════════
	
	announce "Pattern: LINE", bc_all | bc_green;
	
	.@start_x = 100;
	.@start_y = 150;
	.@end_x = 200;
	.@end_y = 150;
	.@count = 10;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@progress = .@i / (.@count - 1.0);
		.@x = .@start_x + ((.@end_x - .@start_x) * .@progress);
		.@y = .@start_y + ((.@end_y - .@start_y) * .@progress);
		
		monster "prontera", .@x, .@y, "Wave 2", 1113, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count;
	end;

OnSpawnGrid:
	// ═══════════════════════════════════════
	// WAVE 3: 5x5 GRID
	// ═══════════════════════════════════════
	
	announce "Pattern: GRID", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@spacing = 5;
	.@size = 3;  // 3x3 grid
	
	.@count = 0;
	
	for (.@row = -.@size; .@row <= .@size; .@row++) {
		for (.@col = -.@size; .@col <= .@size; .@col++) {
			.@x = .@center_x + (.@col * .@spacing);
			.@y = .@center_y + (.@row * .@spacing);
			
			monster "prontera", .@x, .@y, "Wave 3", 1031, 1, "WaveSpawnSystem::OnMobKilled";
			.@count++;
		}
	}
	
	.mobs_left = .@count;
	end;

OnSpawnDoubleCircle:
	// ═══════════════════════════════════════
	// WAVE 4: 2 CONCENTRIC CIRCLES
	// ═══════════════════════════════════════
	
	announce "Pattern: DOUBLE CIRCLE", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@pi = 3.14159;
	
	// Inner circle
	.@radius1 = 7;
	.@count1 = 8;
	.@angle_step1 = (2 * .@pi) / .@count1;
	
	for (.@i = 0; .@i < .@count1; .@i++) {
		.@angle = .@i * .@angle_step1;
		.@x = .@center_x + (.@radius1 * cos(.@angle));
		.@y = .@center_y + (.@radius1 * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Inner", 1002, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	// Outer circle
	.@radius2 = 15;
	.@count2 = 12;
	.@angle_step2 = (2 * .@pi) / .@count2;
	
	for (.@i = 0; .@i < .@count2; .@i++) {
		.@angle = .@i * .@angle_step2;
		.@x = .@center_x + (.@radius2 * cos(.@angle));
		.@y = .@center_y + (.@radius2 * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Outer", 1113, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count1 + .@count2;
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// WAVE 5: BOSS + 4 MINIONS AT CORNERS
	// ═══════════════════════════════════════
	
	announce "Pattern: BOSS BATTLE!", bc_all | bc_red;
	
	// Boss in center
	monster "prontera", 150, 150, "[BOSS] Final Wave", 1046, 1, "WaveSpawnSystem::OnBossKilled";
	
	// 4 minions at cardinal points
	monster "prontera", 150, 140, "Minion N", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 150, 160, "Minion S", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 140, 150, "Minion W", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 160, 150, "Minion E", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	
	.mobs_left = 5;
	end;

OnMobKilled:
	.mobs_left--;
	
	if (.mobs_left <= 0) {
		sleep 2000;
		donpcevent "WaveSpawnSystem::OnNextWave";
	}
	
	end;

OnBossKilled:
	.mobs_left = 0;
	
	donpcevent "WaveSpawnSystem::OnWavesComplete";
	end;

OnWavesComplete:
	.wave_active = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ WAVES COMPLETE!             ║", bc_all | bc_green;
	announce "║  Congratulations!              ║", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	end;
}

// NPC to start
prontera,155,155,4	script	Wave Defense	4_F_SISTER	{
	mes "[Wave Defense]";
	mes "Start wave system?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Starting...";
	close2;
	
	donpcevent "WaveSpawnSystem::OnStartWaves";
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **Circle spawn** - radial formation  
✅ **Line spawn** - linear interpolation  
✅ **Grid spawn** - 2D matrix  
✅ **Concentric circles** - multiple radii  
✅ **Progressive waves** - patterns per phase  
✅ **Math functions** - cos(), sin()  

### Verification Checklist

- [ ] Can spawn in circle?
- [ ] Understand linear interpolation?
- [ ] Can create grids?
- [ ] Waves working?

---

## 🔗 Next Steps

**Next Lesson:** [PROJECT: Complete Boss System](lesson-18-projeto-boss-system.md)

In the next lesson you'll create:
- Professional boss system
- Multiple bosses
- Complete ranking
- Epic UI

**Get ready for:** Real project!

---

**[→ Next Lesson: Boss System Project](lesson-18-projeto-boss-system.md)**

[← Previous Lesson: Drop Advanced](lesson-16-drop-advanced.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
