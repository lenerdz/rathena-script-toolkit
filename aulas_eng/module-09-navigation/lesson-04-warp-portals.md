# Lesson 04: Warp NPCs and Portals

## 🎯 Lesson Objective

Master the creation of warp NPCs and invisible portals, understanding when to use each type and their practical applications.

**Estimated duration:** 1 hour  
**Level:** Intermediate

---

## 📖 NPCs vs Portals: What's the Difference?

So far we've created NPCs that the player clicks and talks to. But what if you want the teleport to be **automatic** when stepping on a location?

### Warp Types:

| Type | How It Works | When to Use |
|------|--------------|-------------|
| **NPC Script** | Player clicks NPC | Choice menus, dialogues |
| **Warp Portal** | Player steps and teleports | Connections between maps |
| **Invisible Warp** | Invisible portal | Smooth transitions |

In this lesson we'll focus on **Warp Portals**!

---

## 🌀 Understanding Warp Portals

### What is a Warp Portal?

It's an area on the map that, when stepped on, automatically teleports the player.

**Visual example:**
```
Map A          Warp           Map B
┌─────────┐     Portal      ┌─────────┐
│         │      [◉]  ──────→│         │
│ Player ─┘                  └─ Player │
└─────────┘                   └─────────┘
```

### Basic Syntax:

```javascript
origin_map, x, y, direction	warp	name	span_x, span_y, dest_map, dest_x, dest_y
```

**Parameters explained:**

1. **origin_map**: Where the warp is
2. **x, y**: Center position of warp
3. **direction**: Visual direction (usually 0)
4. **name**: Unique warp name
5. **span_x, span_y**: Warp area size
6. **dest_map**: Where it teleports to
7. **dest_x, dest_y**: Arrival coordinates

---

## 💡 Basic Example: Portal Between Cities

Let's create a portal connecting Prontera to Geffen:

```javascript
//═══════════════════════════════════════════════════════════
// PORTAL: PRONTERA → GEFFEN
//═══════════════════════════════════════════════════════════

// Portal in Prontera (goes to Geffen)
prontera,200,200,0	warp	prt2gef	2,2,geffen,120,100
```

**Line-by-line analysis:**

```javascript
prontera,200,200,0
```
- Portal is in Prontera at position 200,200
- Direction 0 (doesn't matter much for warp)

```javascript
warp	prt2gef
```
- Type: `warp` (automatic portal)
- Name: `prt2gef` (unique, use clear convention)

```javascript
2,2
```
- **span_x = 2**: Portal has 2 cells to each side (total: 5 cells horizontally)
- **span_y = 2**: Portal has 2 cells up/down (total: 5 cells vertically)
- Total area: 5x5 cells

```javascript
geffen,120,100
```
- Destination: map `geffen`
- Arrival position: 120,100

### Span Visualization:

```
span_x=2, span_y=2

      y
      ↑
    2 | [ ][ ][ ][ ][ ]
    1 | [ ][ ][ ][ ][ ]
    0 | [ ][ ][X][ ][ ]  ← X = center (200,200)
   -1 | [ ][ ][ ][ ][ ]
   -2 | [ ][ ][ ][ ][ ]
      └──────────────→ x
       -2 -1  0 +1 +2

Any cell with [ ] activates warp!
```

---

## 🎓 Bidirectional Portal

Usually you want to go AND come back:

```javascript
//═══════════════════════════════════════════════════════════
// BIDIRECTIONAL PORTALS: PRONTERA ↔ GEFFEN
//═══════════════════════════════════════════════════════════

// Portal in Prontera (goes to Geffen)
prontera,200,200,0	warp	prt2gef	2,2,geffen,120,100

// Portal in Geffen (returns to Prontera)
geffen,120,100,0	warp	gef2prt	2,2,prontera,200,200
```

**Important:** 
- These are 2 SEPARATE warps
- Each needs unique name
- Destination coordinates of second = origin of first

---

## 🔍 Portal Size: Span Explained

The `span` defines the activation area. The larger, the easier to activate!

### Small Span (1,1):

```javascript
prontera,150,150,0	warp	small_portal	1,1,geffen,120,100
```

Area: 3x3 cells
```
[ ][ ][ ]
[ ][X][ ]
[ ][ ][ ]
```

**Use:** Secret portals, dungeon entrances

### Medium Span (2,2):

```javascript
prontera,150,150,0	warp	medium_portal	2,2,geffen,120,100
```

Area: 5x5 cells
```
[ ][ ][ ][ ][ ]
[ ][ ][ ][ ][ ]
[ ][ ][X][ ][ ]
[ ][ ][ ][ ][ ]
[ ][ ][ ][ ][ ]
```

**Use:** Normal map connections

### Large Span (5,5):

```javascript
prontera,150,150,0	warp	large_portal	5,5,geffen,120,100
```

Area: 11x11 cells

**Use:** City entrances, main gates

---

## 🎨 Invisible vs Visible Portals

### Invisible Portal (Default)

By default, portals are invisible:

```javascript
prontera,150,150,0	warp	invisible	2,2,geffen,120,100
```

Player sees nothing, just steps and teleports!

**Use:** 
- Natural connections between maps
- Smooth transitions
- Dungeon exits

### Visible Portal (Warp Portal)

To create a VISIBLE portal (with blue effect):

```javascript
// Use warpportal command inside script
prontera,150,150,4	script	Portal Maker	HIDDEN_WARP_NPC	{
OnInit:
	// Create visual portal
	warpportal 150, 150, "geffen", 120, 100, 1, "Portal to Geffen";
	end;
}
```

**Note:** `warpportal` is advanced, we'll focus on normal warps in this lesson!

---

## 🏗️ Practical Cases

### Case 1: Connect City to Field

```javascript
//═══════════════════════════════════════════════════════════
// PRONTERA EXIT TO SOUTH FIELD
//═══════════════════════════════════════════════════════════

// South exit of Prontera
prontera,156,22,0	warp	prt_exit_south	3,2,prt_fild08,170,375

// Return entrance (north of field)
prt_fild08,170,378,0	warp	field_entrance_north	3,2,prontera,156,25
```

**Why different coordinates?**
- Exit: 156,**22** (south of Prontera)
- Arrival in field: 170,**375** (north of map)
- Return entrance: 170,**378** (few pixels north)
- Arrival in Prontera: 156,**25** (few pixels south)

This prevents player from "bouncing" between warps!

### Case 2: Dungeon Entrance

```javascript
//═══════════════════════════════════════════════════════════
// ENTRANCE: PYRAMID DUNGEON
//═══════════════════════════════════════════════════════════

// Entrance (in Morocc)
moc_ruins,64,164,0	warp	pyramid_entrance	2,2,moc_pryd01,192,9

// Exit (1st floor of pyramid)
moc_pryd01,192,4,0	warp	pyramid_exit	2,2,moc_ruins,64,161
```

**Attention:** 
- Entrance and exit at slightly different positions
- Avoids infinite loop!

### Case 3: Stairs Between Floors

```javascript
//═══════════════════════════════════════════════════════════
// PYRAMID: STAIRS BETWEEN FLOORS
//═══════════════════════════════════════════════════════════

// 1st floor → 2nd floor (stairs up)
moc_pryd01,195,9,0	warp	pyramid_up1	2,2,moc_pryd02,10,195

// 2nd floor → 1st floor (stairs down)
moc_pryd02,10,192,0	warp	pyramid_down1	2,2,moc_pryd01,195,7
```

---

## ⚠️ Common Errors

### Error 1: Infinite Loop

```javascript
// WRONG:
prontera,150,150,0	warp	bad1	2,2,geffen,120,100
geffen,120,100,0	warp	bad2	2,2,prontera,150,150
```

**Problem:** Arrival = origin of other warp!  
**Result:** Player keeps "bouncing" between maps infinitely!

**Solution:** Separate by few pixels:
```javascript
// CORRECT:
prontera,150,150,0	warp	good1	2,2,geffen,120,100
geffen,120,103,0	warp	good2	2,2,prontera,150,153
```

### Error 2: Span Too Small

```javascript
// BAD:
prontera,150,150,0	warp	tiny	0,0,geffen,120,100
```

Area: only 1 cell! Hard to activate!

**Solution:** Use at least `1,1` (3x3 area).

### Error 3: Duplicate Name

```javascript
// WRONG:
prontera,150,150,0	warp	portal	2,2,geffen,120,100
geffen,120,100,0	warp	portal	2,2,prontera,150,150  // ❌ Same name!
```

**Solution:** Unique names:
```javascript
// CORRECT:
prontera,150,150,0	warp	prt2gef	2,2,geffen,120,100
geffen,120,100,0	warp	gef2prt	2,2,prontera,150,150
```

---

## 🎯 Complete System: Portal Network

Let's create a network connecting 3 cities:

```javascript
//═══════════════════════════════════════════════════════════
// PORTAL NETWORK: PRONTERA - GEFFEN - PAYON
//═══════════════════════════════════════════════════════════

// ─────────────────────────────────────
// PRONTERA ↔ GEFFEN
// ─────────────────────────────────────

// Prontera North → Geffen South
prontera,150,300,0	warp	prt_north_to_gef	3,2,geffen,120,50

// Geffen South → Prontera North
geffen,120,47,0	warp	gef_south_to_prt	3,2,prontera,150,297

// ─────────────────────────────────────
// PRONTERA ↔ PAYON
// ─────────────────────────────────────

// Prontera East → Payon West
prontera,300,150,0	warp	prt_east_to_pay	2,3,payon,25,150

// Payon West → Prontera East
payon,22,150,0	warp	pay_west_to_prt	2,3,prontera,297,150

// ─────────────────────────────────────
// GEFFEN ↔ PAYON
// ─────────────────────────────────────

// Geffen East → Payon North
geffen,200,120,0	warp	gef_east_to_pay	2,3,payon,152,250

// Payon North → Geffen East
payon,152,253,0	warp	pay_north_to_gef	2,3,geffen,200,123
```

**Result:** 
```
    Prontera
       ↕
    Geffen ←→ Payon
       ↖     ↗
         ↘ ↙
```

All cities connected!

---

## 💡 Design Tips

### 1. Naming Convention

Use clear pattern:
```javascript
origin_direction_to_dest
```

Examples:
- `prt_north_to_gef` (Prontera North to Geffen)
- `gef_south_to_prt` (Geffen South to Prontera)
- `dun_floor1_to_floor2` (Dungeon floor 1 to 2)

### 2. Separate Entrance and Exit

Always place return warps few pixels away:
```javascript
// Entrance
map1,100,100,0	warp	entrance	2,2,map2,50,50

// Exit (not at 50,50, but nearby!)
map2,50,53,0	warp	exit	2,2,map1,100,103
```

### 3. Appropriate Span

- City gates: 3-5
- Stairs: 2-3
- Doors: 1-2
- Secret portals: 0-1

### 4. Always Test!

Test each portal:
- Goes to right place?
- Return works?
- No infinite loop?
- Activation area good?

---

## 📚 Lesson Summary

You learned:

✅ Difference between NPC warp and warp portal  
✅ Complete `warp` command syntax  
✅ How `span` works (activation area)  
✅ Create bidirectional portals  
✅ Avoid infinite loops  
✅ Connect maps, cities and dungeons  
✅ Naming best practices  
✅ Portal network systems  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **savepoint and Return**, including save points, death/respawn and return to saved location system!

---

**[→ Next Lesson: Savepoint and Return](lesson-05-savepoint.md)**

[← Previous Lesson](lesson-03-taxa-teleporte.md) | [Back to Module](README.md)
