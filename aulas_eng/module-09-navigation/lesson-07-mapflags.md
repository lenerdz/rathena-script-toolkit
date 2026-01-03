# Lesson 07: Mapflags - Controlling Map Behavior

## 🎯 Lesson Objective

Deeply understand the mapflag system, learning to control map behavior: teleport, PvP, death, save, and much more.

**Estimated duration:** 2 hours  
**Level:** Advanced

---

## 📖 What are Mapflags?

**Mapflags** are "flags" that you activate or deactivate on a map to change its behavior.

### Real World Analogy:

Imagine a building with signs:

```
🏢 Building
├── 🚭 "No Smoking" (flag: no_smoking)
├── 📵 "Turn off phone" (flag: no_phone)
└── 🎵 "Quiet zone" (flag: no_noise)
```

Each sign **changes the rules** of that space!

### Mapflags in rAthena:

```
🗺️ Map
├── noteleport (Cannot use teleport)
├── nowarpto (Cannot warp TO here)
├── pvp (PvP enabled)
└── nodrop (Cannot drop items)
```

Each mapflag **changes the map rules**!

---

## 🎓 Why Mapflags are Important?

### Problem: Map Without Control

Imagine a boss event:

```javascript
// Without mapflags
event_map: 
- Players use Fly Wing (run from boss) ❌
- Players die and return infinitely ❌
- Players use @warp (cheat) ❌
- Turn on PvP and kill each other ❌
```

**Result:** Total chaos!

### Solution: Appropriate Mapflags

```javascript
// With mapflags
event_map:
- noteleport (cannot escape) ✅
- nowarp (cannot warp) ✅
- nocommand (GM commands blocked) ✅
- nopenalty (don't lose EXP on death) ✅
```

**Result:** Controlled and fair event!

---

## 🔍 Main Mapflags Explained

Let's understand each mapflag in depth:

### 1. `noteleport` - Blocks Teleport

**What it does:** Prevents player from using teleport (Fly Wing, Teleport skill, etc)

**When to use:**
- Competitive events
- Important boss fights
- PvP arenas
- Special areas

**Practical example:**

```
event_boss	mapflag	noteleport
```

**What happens:**
```
Player tries to use Fly Wing
    ↓
System checks: does map have "noteleport"?
    ↓
Yes! Block it!
    ↓
Message: "Teleport not allowed here"
```

### 2. `nowarp` - Blocks Warp

**What it does:** Prevents warp commands (@warp, @jump, etc)

**Important difference:**
- `noteleport` = blocks player items/skills
- `nowarp` = blocks GM commands

**When to use:**
- Protect events from GM interference
- Competitive maps
- Restricted areas

```
secure_event	mapflag	nowarp
```

### 3. `nowarpto` - Blocks Warp TO Map

**What it does:** You cannot warp TO this map (but can warp FROM inside it)

**Analogy:**
```
Map A → [nowarpto] Map B  ❌ Blocked!
Map B → Map C  ✅ Allowed
```

It's like a door that only opens from inside!

**When to use:**
- Exclusive VIP maps
- Areas that require quest
- Secret locations

```
vip_area	mapflag	nowarpto
```

### 4. `nowarpfrom` - Blocks Warp FROM Map

**What it does:** You cannot warp FROM this map to another (prison!)

**Analogy:**
```
[nowarpfrom] Map A → Map B  ❌ Blocked!
Map A → exit on foot  ✅ Allowed
```

Like a prison - need to exit through the door!

**When to use:**
- Prison system
- Mandatory events
- Tutorial areas

```
prison_map	mapflag	nowarpfrom
```

### 5. `noreturn` - Blocks Return (Save Point)

**What it does:** Butterfly Wing doesn't work, cannot return to save point

**When to use:**
- Critical events
- Boss arenas
- Instances

```
boss_arena	mapflag	noreturn
```

### 6. `nomemo` - Cannot Save Warp Portal

**What it does:** Prevents saving location with "Warp Portal" skill (Acolyte)

**When to use:**
- Special dungeons
- Temporary events
- Restricted areas

```
special_dun	mapflag	nomemo
```

### 7. `nosave` - Defines Alternative Respawn

**What it does:** If player saves/dies here, respawns elsewhere

**Special syntax:**
```
map	mapflag	nosave	SaveMap,SaveX,SaveY
```

**Example:**
```
dangerous_area	mapflag	nosave	prontera,150,150
```

**What happens:**
```
Player in dangerous_area
    ↓
Tries to save with skill/NPC
    ↓
System: "You cannot save here!"
    ↓
If dies: respawns in Prontera
```

### 8. `pvp` - Activates PvP

**What it does:** Players can attack each other

```
pvp_arena	mapflag	pvp
```

**Visual effect:** Shows kill/death counter

### 9. `pvp_noparty` - PvP Without Party

**What it does:** In PvP, same party members CAN attack each other

**Difference:**
```
Without flag:
Party member 1 attacks Party member 2 → ❌ Blocked

With pvp_noparty:
Party member 1 attacks Party member 2 → ✅ Allowed
```

### 10. `pvp_noguild` - PvP Without Guild

**What it does:** In PvP, same guild members CAN attack each other

```
ffa_arena	mapflag	pvp_noguild
```

### 11. `gvg` - Guild vs Guild (WoE)

**What it does:** Activates War of Emperium mode

```
prtg_cas01	mapflag	gvg
```

**Difference from PvP:**
- GvG: guild focus
- GvG: different damage
- GvG: castle rules

### 12. `nopenalty` - No Death Penalty

**What it does:** When dying, don't lose EXP

**When to use:**
- PvP events
- Training areas
- Test dungeons

```
training_area	mapflag	nopenalty
```

### 13. `nodrop` - Cannot Drop Items

**What it does:** Player cannot throw items on ground

**When to use:**
- Prevent map clutter
- Organized events
- Public areas

```
event_map	mapflag	nodrop
```

### 14. `noskill` - Blocks Skills

**What it does:** Cannot use skills

```
safe_zone	mapflag	noskill
```

### 15. `noicewall` - Blocks Ice Wall

**What it does:** Ice Wall skill doesn't work (prevents trolls)

```
public_area	mapflag	noicewall
```

---

## 💡 How to Apply Mapflags

### Method 1: Configuration File (Permanent)

Create file `npc/mapflag/your_mapflag.txt`:

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM MAPFLAGS
//═══════════════════════════════════════════════════════════

// PvP Arena
pvp_y_1-1	mapflag	pvp
pvp_y_1-1	mapflag	nopenalty
pvp_y_1-1	mapflag	noteleport
pvp_y_1-1	mapflag	nowarp

// Boss Room
boss_room	mapflag	noteleport
boss_room	mapflag	noreturn
boss_room	mapflag	nosave	prontera,150,150

// VIP Area
vip_area	mapflag	nowarpto
vip_area	mapflag	nodrop

// Prison
prison	mapflag	nowarpfrom
prison	mapflag	noteleport
prison	mapflag	noreturn
```

**Advantage:** Permanent, loads with server

### Method 2: Via Script (Dynamic)

```javascript
//═══════════════════════════════════════════════════════════
// ENABLE/DISABLE MAPFLAGS DYNAMICALLY
//═══════════════════════════════════════════════════════════

-	script	MapflagController	-1,{
end;

OnEventStart:
	// Enable PvP at event
	setmapflag "prontera", mf_pvp;
	setmapflag "prontera", mf_nopenalty;
	
	announce "PvP enabled in Prontera!", bc_all | bc_red;
	end;

OnEventEnd:
	// Disable PvP
	removemapflag "prontera", mf_pvp;
	removemapflag "prontera", mf_nopenalty;
	
	announce "PvP disabled in Prontera!", bc_all | bc_blue;
	end;
}
```

**Commands:**
- `setmapflag "map", flag` = enable
- `removemapflag "map", flag` = disable
- `getmapflag("map", flag)` = check if active

---

## 🎨 Mapflag Constants

To use with `setmapflag`/`removemapflag`:

```javascript
mf_nomemo          // 0 - Block memorize (Warp Portal)
mf_noteleport      // 1 - Block teleport
mf_nosave          // 2 - Custom respawn
mf_nobranch        // 3 - Dead Branch doesn't work
mf_nopenalty       // 4 - No EXP loss
mf_nozenypenalty   // 5 - No Zeny loss
mf_pvp             // 6 - PvP
mf_pvp_noparty     // 7 - PvP attacks party
mf_pvp_noguild     // 8 - PvP attacks guild
mf_gvg             // 9 - Guild vs Guild
mf_nocommand       // 10 - Commands blocked
mf_nodrop          // 11 - Cannot drop
mf_noexppenalty    // 12 - No EXP loss only
mf_nobaseexp       // 13 - Don't gain base EXP
mf_nojobexp        // 14 - Don't gain job EXP
mf_nomobloot       // 15 - Mobs don't drop
mf_nomvploot       // 16 - MVPs don't drop
mf_noreturn        // 17 - No return (Butterfly Wing)
mf_nowarpto        // 18 - Cannot warp TO
mf_nowarp          // 19 - Warp commands blocked
mf_noicewall       // 20 - Ice Wall blocked
mf_snow            // 21 - Snow visual effect
mf_fog             // 22 - Fog effect
mf_sakura          // 23 - Sakura effect
mf_leaves          // 24 - Leaves effect
mf_rain            // 25 - Rain effect
// ... and many more!
```

---

## 🔧 Complete System: Mapflag Manager

Let's create a system to test and manage mapflags:

```javascript
//═══════════════════════════════════════════════════════════
// MAPFLAG MANAGER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mapflag Manager	4_M_SAGE_C	{
	
	// Check GM permission
	if (getgmlevel() < 90) {
		mes "[Mapflag Manager]";
		mes "Access restricted to GMs!";
		close;
	}
	
	mes "[Mapflag Manager]";
	mes "Mapflag Management System";
	mes " ";
	mes "Control flags of current map.";
	next;
	
	// Get current map
	.@current_map$ = strcharinfo(3);
	
	while (1) {
		mes "[Mapflag Manager]";
		mes "Map: ^0000FF" + .@current_map$ + "^000000";
		mes " ";
		mes "What do you want to do?";
		next;
		
		switch(select(
			"View Active Flags:"+
			"Enable Flag:"+
			"Disable Flag:"+
			"Presets:"+
			"Change Map:"+
			"Exit"
		)) {
			case 1:  // View active flags
				callsub(L_ViewFlags, .@current_map$);
				break;
				
			case 2:  // Enable flag
				callsub(L_EnableFlag, .@current_map$);
				break;
				
			case 3:  // Disable flag
				callsub(L_DisableFlag, .@current_map$);
				break;
				
			case 4:  // Presets
				callsub(L_Presets, .@current_map$);
				break;
				
			case 5:  // Change map
				mes "[Mapflag Manager]";
				mes "Enter map name:";
				next;
				
				input .@new_map$;
				
				if (.@new_map$ != "") {
					.@current_map$ = .@new_map$;
					mes "Map changed to: " + .@current_map$;
					next;
				}
				break;
				
			case 6:  // Exit
				mes "[Mapflag Manager]";
				mes "Goodbye!";
				close;
		}
	}

// ═══════════════════════════════════════
// VIEW ACTIVE FLAGS
// ═══════════════════════════════════════
L_ViewFlags:
	.@map$ = getarg(0);
	
	mes "[Active Flags]";
	mes "Map: " + .@map$;
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@count = 0;
	
	// Check each important flag
	if (getmapflag(.@map$, mf_nomemo)) {
		mes "✓ ^00FF00nomemo^000000 (No memo)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_noteleport)) {
		mes "✓ ^00FF00noteleport^000000 (No teleport)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_noreturn)) {
		mes "✓ ^00FF00noreturn^000000 (No return)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nowarp)) {
		mes "✓ ^00FF00nowarp^000000 (No GM warp)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nowarpto)) {
		mes "✓ ^00FF00nowarpto^000000 (No warp to)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_pvp)) {
		mes "✓ ^FF0000pvp^000000 (PvP active)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_gvg)) {
		mes "✓ ^FF0000gvg^000000 (GvG active)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nopenalty)) {
		mes "✓ ^0000FFnopenalty^000000 (No penalty)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nodrop)) {
		mes "✓ ^808080nodrop^000000 (No drop)";
		.@count++;
	}
	
	if (.@count == 0) {
		mes "^808080No flags active.^000000";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// ENABLE FLAG
// ═══════════════════════════════════════
L_EnableFlag:
	.@map$ = getarg(0);
	
	mes "[Enable Flag]";
	mes "Choose flag:";
	next;
	
	.@choice = select(
		"noteleport:"+
		"nowarp:"+
		"nowarpto:"+
		"noreturn:"+
		"pvp:"+
		"nopenalty:"+
		"nodrop:"+
		"Cancel"
	);
	
	switch (.@choice) {
		case 1:
			setmapflag .@map$, mf_noteleport;
			mes "✓ noteleport enabled!";
			break;
			
		case 2:
			setmapflag .@map$, mf_nowarp;
			mes "✓ nowarp enabled!";
			break;
			
		case 3:
			setmapflag .@map$, mf_nowarpto;
			mes "✓ nowarpto enabled!";
			break;
			
		case 4:
			setmapflag .@map$, mf_noreturn;
			mes "✓ noreturn enabled!";
			break;
			
		case 5:
			setmapflag .@map$, mf_pvp;
			mes "✓ PvP enabled!";
			announce "PvP enabled in " + .@map$ + "!", bc_all | bc_red;
			break;
			
		case 6:
			setmapflag .@map$, mf_nopenalty;
			mes "✓ nopenalty enabled!";
			break;
			
		case 7:
			setmapflag .@map$, mf_nodrop;
			mes "✓ nodrop enabled!";
			break;
			
		case 8:
			mes "Cancelled.";
			break;
	}
	
	next;
	return;

// ═══════════════════════════════════════
// DISABLE FLAG
// ═══════════════════════════════════════
L_DisableFlag:
	.@map$ = getarg(0);
	
	mes "[Disable Flag]";
	mes "Choose flag:";
	next;
	
	.@choice = select(
		"noteleport:"+
		"nowarp:"+
		"nowarpto:"+
		"noreturn:"+
		"pvp:"+
		"nopenalty:"+
		"nodrop:"+
		"All:"+
		"Cancel"
	);
	
	if (.@choice == 8) {
		// Remove all
		removemapflag .@map$, mf_noteleport;
		removemapflag .@map$, mf_nowarp;
		removemapflag .@map$, mf_nowarpto;
		removemapflag .@map$, mf_noreturn;
		removemapflag .@map$, mf_pvp;
		removemapflag .@map$, mf_nopenalty;
		removemapflag .@map$, mf_nodrop;
		
		mes "✓ All flags removed!";
		next;
		return;
	}
	
	if (.@choice == 9) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Remove specific flag
	setarray .@flags[1], 
		mf_noteleport, mf_nowarp, mf_nowarpto, 
		mf_noreturn, mf_pvp, mf_nopenalty, mf_nodrop;
	
	removemapflag .@map$, .@flags[.@choice];
	mes "✓ Flag removed!";
	next;
	return;

// ═══════════════════════════════════════
// PRESETS
// ═══════════════════════════════════════
L_Presets:
	.@map$ = getarg(0);
	
	mes "[Presets]";
	mes "Ready configurations:";
	next;
	
	switch(select(
		"PvP Arena:"+
		"Boss Room:"+
		"Safe Zone:"+
		"Event Map:"+
		"Clear All:"+
		"Cancel"
	)) {
		case 1:  // PvP Arena
			setmapflag .@map$, mf_pvp;
			setmapflag .@map$, mf_nopenalty;
			setmapflag .@map$, mf_noteleport;
			mes "✓ PvP preset applied!";
			announce "PvP Arena active in " + .@map$ + "!", bc_all | bc_red;
			break;
			
		case 2:  // Boss Room
			setmapflag .@map$, mf_noteleport;
			setmapflag .@map$, mf_noreturn;
			setmapflag .@map$, mf_nopenalty;
			mes "✓ Boss Room preset applied!";
			break;
			
		case 3:  // Safe Zone
			removemapflag .@map$, mf_pvp;
			setmapflag .@map$, mf_nodrop;
			setmapflag .@map$, mf_nopenalty;
			mes "✓ Safe Zone preset applied!";
			break;
			
		case 4:  // Event Map
			setmapflag .@map$, mf_noteleport;
			setmapflag .@map$, mf_nowarp;
			setmapflag .@map$, mf_nopenalty;
			setmapflag .@map$, mf_nodrop;
			mes "✓ Event preset applied!";
			break;
			
		case 5:  // Clear all
			removemapflag .@map$, mf_noteleport;
			removemapflag .@map$, mf_nowarp;
			removemapflag .@map$, mf_nowarpto;
			removemapflag .@map$, mf_noreturn;
			removemapflag .@map$, mf_pvp;
			removemapflag .@map$, mf_nopenalty;
			removemapflag .@map$, mf_nodrop;
			mes "✓ All flags removed!";
			break;
			
		case 6:
			mes "Cancelled.";
			break;
	}
	
	next;
	return;
}
```

---

## 💡 Practical Use Cases

### Case 1: Balanced PvP Arena

```
pvp_arena	mapflag	pvp              // PvP active
pvp_arena	mapflag	pvp_noguild      // Guild can attack each other
pvp_arena	mapflag	nopenalty        // No EXP loss
pvp_arena	mapflag	noteleport       // Cannot escape
pvp_arena	mapflag	noreturn         // No Butterfly Wing
pvp_arena	mapflag	nodrop           // Cannot drop trash
```

### Case 2: Secure Boss Room

```
boss_room	mapflag	noteleport       // Cannot escape
boss_room	mapflag	noreturn         // No escape
boss_room	mapflag	nopenalty        // No penalty (fair)
boss_room	mapflag	nosave	prontera,150,150  // Respawn outside
```

### Case 3: Safe Zone

```
safe_zone	mapflag	noskill          // No skills
safe_zone	mapflag	nodrop           // No trash
safe_zone	mapflag	nopenalty        // Safe
```

### Case 4: Controlled Event

```
event_map	mapflag	noteleport       // Cannot escape
event_map	mapflag	nowarp           // GM doesn't interfere
event_map	mapflag	nocommand        // Commands blocked
event_map	mapflag	nopenalty        // No penalty
event_map	mapflag	nodrop           // Organized
```

---

## ⚠️ Important Precautions

### 1. Don't Block Player Permanently

```
// BAD:
prison	mapflag	nowarpfrom
prison	mapflag	noteleport
prison	mapflag	noreturn
// And no physical exit! ❌ Player gets stuck!
```

**Solution:** Always leave an exit (portal, NPC, timer)!

### 2. Test Combinations

Some flags may conflict:
```
map	mapflag	pvp
map	mapflag	noskill  // ❌ How PvP without skills?
```

### 3. Warn Players

Always warn about changes:
```javascript
announce "PvP will be enabled in 10 seconds!", bc_all;
sleep 10000;
setmapflag "prontera", mf_pvp;
```

---

## 📚 Lesson Summary

You learned:

✅ What mapflags are and why they're important  
✅ Main mapflags and their functions  
✅ Difference between noteleport, nowarp, nowarpto, nowarpfrom  
✅ How to apply flags (file vs script)  
✅ Commands setmapflag, removemapflag, getmapflag  
✅ Complete management system  
✅ Presets for common cases  
✅ Best practices and precautions  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **getmapxy and Position Detection**, essential for creating systems that react to player location!

---

**[→ Next Lesson: getmapxy and Positioning](lesson-08-getmapxy.md)**

[← Previous Lesson](lesson-06-navegacao-avancada.md) | [Back to Module](README.md)
