# Lesson 05: Anatomy of a Script - Top-Level Syntax

## 🎯 Lesson Objective

Completely dissect the structure of a rAthena script, understanding each part of the top-level syntax (NPC definition) and how the code is interpreted.

**Estimated duration:** 2 hours  
**Level:** Beginner  
**Type:** Theoretical/Practical

---

## 📖 Why Does This Matter?

Imagine learning a new language. You don't memorize random phrases - you learn the **grammar**:
- Subject + Verb + Object
- How to form questions
- How to conjugate verbs

**Script syntax = rAthena grammar**

Without understanding the structure, you just copy code without knowing what you're doing. **With anatomy**, you create anything!

### Real World Analogy

```
CAKE RECIPE:                 RATHENA SCRIPT:
├─ Cake title                ├─ NPC name
├─ Ingredient list           ├─ Top-level syntax
├─ Oven temperature          ├─ Location/sprite
└─ Step by step             └─ Runtime code { }
```

You need to know **where** to put each ingredient and **when** to mix!

---

## 💡 Two Syntax Levels

rAthena has **2 types** of syntax:

### 1. Top-Level Syntax

```
DEFINES WHAT IT IS:
- NPC type (script, warp, shop, monster)
- Where it appears (map, coordinates)
- How it looks (sprite)
- Name

USES TABS (not spaces!)
```

### 2. Runtime Syntax

```
DEFINES WHAT IT DOES:
- Executed commands
- Logic (if/else, loops)
- Player interaction

Inside { }
USES SEMICOLONS ;
```

**Visualization:**

```javascript
// ════════ TOP-LEVEL (TABS) ════════
prontera,150,150,4	script	Vendor	4_M_BARBER	{
	// ════════ RUNTIME (code) ════════
	mes "Hello!";
	close;
}
```

---

## 🎨 Complete Anatomy of an NPC

### Basic Script

```javascript
prontera,150,150,4	script	MyNPC	1_M_01	{
	mes "Hello, world!";
	close;
}
```

### Part-by-Part Dissection

```
┌─────────────────────────────────────────────────────┐
│ prontera,150,150,4  script  MyNPC  1_M_01  {       │
└─────────────────────────────────────────────────────┘
   │        │   │  │    │       │        │      │
   │        │   │  │    │       │        │      └─ Opens block
   │        │   │  │    │       │        └─ Sprite (appearance)
   │        │   │  │    │       └─ Visible name
   │        │   │  │    └─ Type (script/warp/shop/etc)
   │        │   │  └─ Direction (0-7)
   │        │   └─ Y coordinate
   │        └─ X coordinate
   └─ Map name
```

**Separators: TAB (not space!)**

```
✓ CORRECT:
prontera[TAB]150[TAB]150[TAB]4[TAB]script[TAB]...

✗ WRONG:
prontera 150 150 4 script ...
prontera    150    150...
```

---

## 🗺️ Part 1: Location (map,x,y,dir)

### Map

```javascript
prontera,150,150,4  // Prontera map
geffen,100,100,4    // Geffen map
payon,150,150,4     // Payon map
```

**Common maps:**

```
CITIES:
prontera  - Capital
geffen    - Magic city
payon     - Oriental village
morroc    - Desert
alberta   - Port
izlude    - Island
aldebaran - Clock city

DUNGEONS:
prt_sewb1 - Prontera Sewers
gef_dun00 - Geffen Dungeon
pay_dun00 - Payon Cave

SPECIAL:
new_1-1   - Training Ground
guild_vs1 - PvP Arena
```

**Exact name matters!**

```
✓ prontera
✗ Prontera (uppercase)
✗ pront (incomplete)
✗ prontera.gat (don't need .gat)
```

### Coordinates X,Y

```
COORDINATE SYSTEM:
   0,0 = Top left corner
   
   0     X (width) →    500
 0 ┌─────────────────────────┐
   │                         │
 Y │         (150,150)       │
 (height)       ●            │
   │                         │
 ↓ │                         │
500└─────────────────────────┘
```

**How to find coordinates:**

```
In-game:
1. Type: /where
2. Shows: prontera (X:150 Y:180)

Or use @go and observe console
```

**Limits:**

```
Each map has different size:

prontera: 0-375 x 0-375
geffen: 0-290 x 0-290

If using invalid coordinates:
NPC won't appear (error in console)
```

### Direction (0-7)

```
NPC FACES WHERE:

     7   0   1
      ↖  ↑  ↗
   6  ← NPC →  2
      ↙  ↓  ↘
     5   4   3

MOST USED:
4 = South (facing down)
```

**Visual example:**

```javascript
// NPC facing DOWN (player sees face)
prontera,150,150,4	script	Guide	1_M_01	{ }
                  ↑
              Direction 4 = South
```

---

## 🏷️ Part 2: Object Type

### script - NPC with code

```javascript
map,x,y,dir	script	Name	Sprite	{
	// Code here
}
```

**Use:** NPCs with dialog, logic, anything!

### warp - Teleport portal

```javascript
map,x,y	warp	Name	sizeX,sizeY,destMap,destX,destY

// Example:
prontera,155,100	warp	prt001	2,2,geffen,120,150
```

**Parameters:**

```
2,2 = 2x2 area (player steps and warps)
geffen,120,150 = Destination
```

### shop - Item shop

```javascript
map,x,y,dir	shop	Name	Sprite	item:price,item:price,...

// Example:
prontera,150,200,4	shop	Pharmacy	4_F_NURSE	501:50,502:200
```

**Items:**

```
501 = Red Potion, price 50z
502 = Orange Potion, price 200z
```

### cashshop - Cash Points shop

```javascript
map,x,y,dir	cashshop	Name	Sprite	item:price,item:price

// Example:
prontera,150,210,4	cashshop	VIP Shop	4_M_MANAGER	7227:100
```

### monster - Monster spawn

```javascript
map,x,y,areaX,areaY	monster	Name	MobID,Amount,RespawnTime

// Example:
prontera,150,150,5,5	monster	Poring	1002,10,60000
```

**Parameters:**

```
5,5 = 5x5 area where mobs spawn
1002 = Poring ID
10 = Amount
60000 = 60 seconds for respawn
```

### duplicate - Duplicate existing NPC

```javascript
map,x,y,dir	duplicate(OriginalName)	NewName	Sprite

// Example:
geffen,120,100,4	duplicate(Healer#prt)	Healer#gef	4_F_SISTER
```

**Why duplicate?**

```
✓ Reuse code
✓ Healer in multiple cities
✓ Don't duplicate logic (fewer bugs)
```

---

## 👤 Part 3: NPC Name

### Syntax

```javascript
script	MyNPC	Sprite
script	Vendor#001	Sprite  // With unique identifier
```

**Rules:**

```
✓ No spaces: Vendor_Cool
✗ With spaces: Vendor Cool (error!)

✓ Alphanumeric: Healer123
✗ Special chars: Vendor@test (error!)

✓ Underscores: My_NPC
✓ Hashtag for ID: Healer#prt, Healer#gef
```

### Why Use # (Identifier)?

```javascript
// If you have Healer in 3 cities:

prontera,150,150,4	script	Healer	1_F_PRIEST	{ }
geffen,120,100,4	script	Healer	1_F_PRIEST	{ }
                              ↑
                        ERROR: Duplicate name!

// CORRECT:
prontera,150,150,4	script	Healer#prt	1_F_PRIEST	{ }
geffen,120,100,4	script	Healer#gef	1_F_PRIEST	{ }
                              ↑
                        Unique name!
```

**Displayed name vs Internal name:**

```javascript
// Internal name: Healer#prt
// Displayed in-game: [Healer]

mes "[Healer]";  // Shows "Healer" (without #prt)
```

---

## 🎭 Part 4: Sprite (Appearance)

### How It Works

```javascript
script	Name	1_M_01
              ↑
         Sprite ID
```

**Sprite = NPC's 3D/2D model**

### Common Sprites

```
KAFRAS (Assistants):
4_F_KAFRA1 to 4_F_KAFRA8

MERCHANTS:
4_M_BARBER       - Barber
4_M_MANAGER      - Manager
4_M_ORIENT01     - Oriental

PRIESTS/HEALERS:
1_F_PRIEST       - Priest (F = female)
1_M_PASTOR       - Priest (M = male)
4_F_SISTER       - Nun

WARRIORS:
4_M_JOB_KNIGHT1  - Knight
4_M_SWORDMAN     - Swordman

MAGES:
4_M_SAGE_C       - Sage
4_F_GENETIC      - Alchemist

MONSTERS (YES!):
PORING           - Poring
DROPS            - Drops

INVISIBLE:
HIDDEN_NPC       - Invisible NPC
FAKE_NPC         - Ghost NPC
```

### How to Find Sprite IDs

**Method 1: See official code**

```
Open: npc/pre-re/merchants/refine.txt
See sprites used
```

**Method 2: Online database**

```
https://rathena.org/board/files/file/2766-sprites/
Complete sprite list
```

**Method 3: Trial and error**

```
Try sprites and see in-game (@reloadscript)
```

### When to Use Invisible Sprite

```javascript
// NPC that only executes code (no click)
prontera,0,0	script	EventController	HIDDEN_NPC	{
	// Automatic event
}
```

---

## 🧬 Complete Syntax in Examples

### Example 1: Simple Dialog NPC

```javascript
prontera,150,180,4	script	Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Welcome to Prontera!";
	close;
}
```

**Reading:**

```
- Map: prontera
- Position: 150,180
- Facing: South (4)
- Type: script
- Name: Guide
- Appearance: Kafra
- Does: Shows message
```

### Example 2: Teleport Portal

```javascript
prontera,156,100	warp	warp001	2,2,geffen,120,150
```

**Reading:**

```
- At: prontera (156,100)
- Type: warp
- Name: warp001
- Area: 2x2 tiles
- Destination: geffen (120,150)
```

### Example 3: Item Shop

```javascript
prontera,140,200,4	shop	Pharmacy	4_F_NURSE	501:50,502:200,503:500
```

**Reading:**

```
- Shop at: prontera (140,200)
- Seller: Nurse
- Sells:
  * Red Potion (501) for 50z
  * Orange Potion (502) for 200z
  * Yellow Potion (503) for 500z
```

### Example 4: Monster Spawn

```javascript
prontera,180,200,10,10	monster	Poring	1002,5,30000
```

**Reading:**

```
- Area: prontera (180,200) ±10 tiles
- Monster: Poring (ID 1002)
- Amount: 5
- Respawn: 30 seconds (30000ms)
```

### Example 5: Duplicated NPC

```javascript
// Original
prontera,150,150,4	script	Healer#prt	1_F_PRIEST	{
	mes "[Healer]";
	mes "Free healing!";
	percentheal 100,100;
	close;
}

// Duplicates in other cities
geffen,120,100,4	duplicate(Healer#prt)	Healer#gef	1_F_PRIEST
payon,180,150,4	duplicate(Healer#prt)	Healer#pay	1_F_PRIEST
alberta,120,80,4	duplicate(Healer#prt)	Healer#alb	1_F_PRIEST
```

**Benefit:** Code in one place only!

---

## ⚠️ Common Errors and Solutions

### Error 1: Spaces instead of TABs

```javascript
// ✗ WRONG (spaces):
prontera 150 150 4 script Test 1_M_01 { }

// ✓ CORRECT (tabs):
prontera[TAB]150[TAB]150[TAB]4[TAB]script[TAB]Test[TAB]1_M_01	{ }
```

**VS Code solution:**

```
1. Select the line
2. Ctrl+H (Find and Replace)
3. Find: "    " (4 spaces)
4. Replace: "\t" (TAB)
```

### Error 2: Wrong Map Name

```javascript
// ✗ WRONG:
Prontera,150,150,4  // Uppercase
pront,150,150,4     // Incomplete

// ✓ CORRECT:
prontera,150,150,4
```

**Console shows:**

```
[Error]: Unknown map 'Prontera'
```

### Error 3: Invalid Coordinates

```javascript
// ✗ WRONG (outside map):
prontera,999,999,4

// ✓ CORRECT (inside):
prontera,150,150,4
```

**Console shows:**

```
[Warning]: NPC is outside map boundaries
```

### Error 4: Non-existent Sprite

```javascript
// ✗ WRONG:
script	Test	SPRITE_FAKE

// ✓ CORRECT:
script	Test	1_M_01
```

**Console shows:**

```
[Warning]: Unknown sprite 'SPRITE_FAKE'
```

---

## 📚 Lesson Summary

You learned:

✅ **2 syntax levels**: Top-level and Runtime  
✅ **Complete anatomy**: map,x,y,dir type name sprite  
✅ **5 object types**: script, warp, shop, cashshop, monster  
✅ **Coordinate system**: X,Y, direction 0-7  
✅ **Sprites**: How to choose NPC appearance  
✅ **Duplication**: Reuse code with duplicate  
✅ **Common errors**: TABs, names, coordinates  

### Comprehension Checklist

- [ ] Do I know the difference between top-level and runtime?
- [ ] Do I understand each part of the syntax?
- [ ] Can I create a simple NPC from scratch?
- [ ] Do I know how to use TABs correctly?
- [ ] Do I know the object types?

If YES to all → **Next lesson!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** First NPC - Practical Project

Finally we'll **create for real**:
- Complete informative NPC
- Apply all syntax learned
- Test in-game
- Iterate and improve

**Prepare for:** Programming your first functional NPC!

---

**[→ Next Lesson: First NPC](lesson-06-first-npc.md)**

[← Previous Lesson](lesson-04-tools.md) | [Back to Module](README.md)

