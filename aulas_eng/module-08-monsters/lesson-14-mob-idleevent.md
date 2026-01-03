# Lesson 14: mob_idleevent - Idle Mob Behavior

## 🎯 Lesson Objective

Master `setmobdata` with `MOB_IDLEEVENT` to create mobs with custom behaviors when they are idle (not in action).

**Estimated duration:** 1h 30min  
**Level:** Advanced  
**Prerequisite:** Lessons 01-13 completed

---

## 📖 Why Does This Matter?

**Intelligent mobs** = **Dynamic gameplay**!

**Standard mobs:**
- ❌ Stand still waiting
- ❌ No behavior
- ❌ Predictable
- ❌ **Boring!**

**Mobs with idle events:**
- ✅ Patrol area
- ✅ Use random skills
- ✅ Interact with environment
- ✅ **Challenging!**

### Real-World Analogy

```
STANDARD GUARD:            PROFESSIONAL GUARD:
┌──────────────────┐       ┌───────────────────────┐
│ Stands still     │       │ Patrols area          │
│ Doesn't move     │  VS   │ Checks entrances      │
│ Predictable      │       │ Changes route         │
│                  │       │ → INTELLIGENT!        │
└──────────────────┘       └───────────────────────┘
```

**mob_idleevent** = Mobs with "patrol routine"!

---

## 💡 How It Works?

### Concept

```
IDLE STATE:
═══════════

Mob spawns
    ↓
Nobody attacking
    ↓
Becomes "idle" (stopped)
    ↓
MOB_IDLEEVENT triggers
    ↓
Custom script executes
    ↓
Repeats periodically
```

### Syntax

```javascript
// 1. Spawn mob with GID tracking
.@gid = monster("map", x, y, "name", mob_id, 1, "Event");

// 2. Configure idle event
setmobdata .@gid, MOB_IDLEEVENT, "NPC::OnIdle";
```

**IMPORTANT:**
- Needs mob's GID (Game ID)
- Uses `setmobdata` to configure
- Label is executed when mob becomes idle
- Triggers periodically while idle

---

## 🎓 Progressive Examples

### Example 1: Basic - Boss that Self-Heals When Idle

**Objective:** Boss heals itself when nobody is attacking.

```javascript
//═══════════════════════════════════════════════════════════
// BOSS WITH AUTO-HEAL IDLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Self-Healing Boss	4_M_BARBER	{
	mes "[Boss Spawner]";
	mes "Spawn auto-heal boss?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Spawning...";
	close2;
	
	donpcevent "SelfHealBoss::OnSpawn";
	end;
}

// ═══════════════════════════════════════════════════════════
// BOSS SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	SelfHealBoss	-1,{
end;

OnSpawn:
	// ═══════════════════════════════════════
	// SPAWN BOSS AND GET GID
	// ═══════════════════════════════════════
	
	.@gid = monster("prontera", 150, 150, "[BOSS] Regenerator", 1046, 1, "SelfHealBoss::OnBossDead");
	
	// ═══════════════════════════════════════
	// CONFIGURE IDLE EVENT
	// ═══════════════════════════════════════
	
	setmobdata .@gid, MOB_IDLEEVENT, "SelfHealBoss::OnBossIdle";
	
	// Save GID
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [BOSS] Regenerator spawned! ━━", bc_all | bc_red;
	announce "━━ Beware: it regenerates when idle! ━━", bc_all | bc_yellow;
	
	end;

OnBossIdle:
	// ═══════════════════════════════════════
	// CHECK IF BOSS IS STILL ALIVE
	// ═══════════════════════════════════════
	
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// AUTO-HEAL
	// ═══════════════════════════════════════
	
	// Recover 5% of max HP
	.@max_hp = getmobdata(.boss_gid, MOB_MAXHP);
	.@current_hp = getmobdata(.boss_gid, MOB_HP);
	.@heal = .@max_hp * 5 / 100;
	
	.@new_hp = .@current_hp + .@heal;
	
	// Don't exceed max HP
	if (.@new_hp > .@max_hp) {
		.@new_hp = .@max_hp;
	}
	
	setmobdata .boss_gid, MOB_HP, .@new_hp;
	
	// ═══════════════════════════════════════
	// VISUAL FEEDBACK
	// ═══════════════════════════════════════
	
	// Announce regeneration on map
	announce "━━ [BOSS] Regenerating... (+" + .@heal + " HP) ━━", bc_map | bc_green;
	
	debugmes "[BOSS] Regenerated " + .@heal + " HP (Total: " + .@new_hp + ")";
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	announce "━━ [BOSS] Regenerator defeated! ━━", bc_all | bc_blue;
	
	.@killer$ = rid2name(killerrid);
	
	if (attachrid(killerrid)) {
		getexp 500000, 250000;
		mes "You defeated the boss!";
		mes "+500,000 EXP";
		next;
		detachrid();
	}
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis

```javascript
.@gid = monster("prontera", 150, 150, "[BOSS] Regenerator", 1046, 1, "SelfHealBoss::OnBossDead");
```
**→** **CRITICAL:** Capture mob's GID  
**→** GID is necessary for `setmobdata`  
**→** Save in variable to use later

```javascript
setmobdata .@gid, MOB_IDLEEVENT, "SelfHealBoss::OnBossIdle";
```
**→** **CONFIGURE:** Idle event for the mob  
**→** `MOB_IDLEEVENT` = system constant  
**→** Label will be called when idle

```javascript
.@max_hp = getmobdata(.boss_gid, MOB_MAXHP);
.@current_hp = getmobdata(.boss_gid, MOB_HP);
```
**→** **READ:** Get current mob data  
**→** `getmobdata` to read values  
**→** `setmobdata` to modify

---

### Example 2: Advanced - Patrol Boss

**Objective:** Boss that patrols area when idle.

```javascript
//═══════════════════════════════════════════════════════════
// PATROL BOSS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PatrolBoss	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// PATROL WAYPOINTS
	// ═══════════════════════════════════════
	
	setarray .patrol_x[0], 100, 150, 200, 150;
	setarray .patrol_y[0], 100, 150, 100, 50;
	
	.patrol_index = 0;
	
	// Initial spawn
	donpcevent "PatrolBoss::OnSpawn";
	
	end;

OnSpawn:
	.@gid = monster("prontera", 150, 150, "[PATROL] Guardian", 1039, 1, "PatrolBoss::OnBossDead");
	
	// Configure idle event
	setmobdata .@gid, MOB_IDLEEVENT, "PatrolBoss::OnPatrol";
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [PATROL] Guardian started patrol! ━━", bc_all | bc_blue;
	
	end;

OnPatrol:
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// NEXT WAYPOINT
	// ═══════════════════════════════════════
	
	.patrol_index++;
	
	if (.patrol_index >= getarraysize(.patrol_x)) {
		.patrol_index = 0;  // Restart cycle
	}
	
	.@target_x = .patrol_x[.patrol_index];
	.@target_y = .patrol_y[.patrol_index];
	
	// ═══════════════════════════════════════
	// MOVE BOSS
	// ═══════════════════════════════════════
	
	unitwalk .boss_gid, .@target_x, .@target_y;
	
	debugmes "[PATROL] Moving to waypoint #" + .patrol_index + " (" + .@target_x + ", " + .@target_y + ")";
	
	end;

OnBossDead:
	.boss_alive = 0;
	announce "━━ [PATROL] Guardian defeated! ━━", bc_all | bc_green;
	
	// Respawn in 5 minutes
	sleep 300000;
	donpcevent "PatrolBoss::OnSpawn";
	
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Capturing GID

```javascript
// ✗ PROBLEM:
monster("prontera", 150, 150, "Mob", 1002, 1);
setmobdata .@gid, MOB_IDLEEVENT, "::OnIdle";
// .@gid was not defined!
```

```javascript
// ✓ CORRECT:
.@gid = monster("prontera", 150, 150, "Mob", 1002, 1);
setmobdata .@gid, MOB_IDLEEVENT, "::OnIdle";
```

---

### Error 2: Wrong Label

```javascript
// ✗ PROBLEM:
setmobdata .@gid, MOB_IDLEEVENT, "OnIdle";
// Missing "NPC::"
```

```javascript
// ✓ CORRECT:
setmobdata .@gid, MOB_IDLEEVENT, "MyScript::OnIdle";
```

---

### Error 3: Not Checking If Mob Is Alive

```javascript
// ✗ PROBLEM:
OnIdle:
	setmobdata .boss_gid, MOB_HP, 9999999;
	// Mob might already be dead!
```

```javascript
// ✓ CORRECT:
OnIdle:
	if (!.boss_alive) end;
	setmobdata .boss_gid, MOB_HP, ...;
```

---

## 🎮 Practical Exercises

### Challenge 1: Boss with Buff

**Objective:** Boss that strengthens itself when idle

**Requirements:**
- Increases ATK when idle
- Visual feedback
- ATK cap

---

### Challenge 2: Summoner Mob

**Objective:** Mob that spawns allies

**Requirements:**
- Spawns 2-3 smaller mobs
- Limit of 10 allies
- Cooldown between spawns

---

### Challenge 3: Boss with Phases

**Objective:** Boss changes behavior by HP

**Requirements:**
- 100-70% HP: Regenerates
- 70-30% HP: Patrols
- 30-0% HP: Summons
- Clear transitions

---

## 📚 Lesson Summary

You learned:

✅ **MOB_IDLEEVENT** - idle events  
✅ **setmobdata** - configure mob  
✅ **getmobdata** - read mob data  
✅ **GID tracking** - capture mob ID  
✅ **Auto-heal** - regeneration  
✅ **Patrol** - automatic movement  

### Verification Checklist

- [ ] Can capture GID?
- [ ] Configure idle event correctly?
- [ ] Check if mob is alive?
- [ ] Understand MOB_MAXHP/MOB_HP?

---

## 🔗 Next Steps

**Next Lesson:** [areamobuseskill - Area Skills](lesson-15-areamobuseskill.md)

In the next lesson you'll learn:
- Force mobs to use skills
- Skills in specific area
- Epic boss mechanics

**Get ready for:** Massive skills!

---

**[→ Next Lesson: areamobuseskill](lesson-15-areamobuseskill.md)**

[← Previous Lesson: delmonsterdrop](lesson-13-delmonsterdrop.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
