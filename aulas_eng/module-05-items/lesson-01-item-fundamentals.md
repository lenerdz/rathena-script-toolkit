# Lesson 01: Item System Fundamentals

## 🎯 Lesson Objective

Fully understand how items work in rAthena, from database structure to script manipulation, creating solid foundations for working with inventory, equipment, consumables, and complex item systems.

**Estimated duration:** 2h30  
**Level:** Beginner/Intermediate  
**Prerequisite:** Modules 1-3

---

## 📖 What Are Items?

**Items** = Objects that players can obtain, store, use, and equip in the game!

### Real World Analogy

```
PHYSICAL STORE:

Each product has:
├─ BARCODE (unique ID)
├─ NAME (Red Potion)
├─ TYPE (Drink, Food, Clothing...)
├─ PRICE (50z)
├─ WEIGHT (70g)
└─ EFFECT (Heals 45 HP)

RAGNAROK = Same structure!
```

---

## 💡 Item Structure

### Item Database (`db/item_db.yml`)

All game items are defined in a YAML file:

```yaml
- Id: 501
  AegisName: Red_Potion
  Name: Red Potion
  Type: Healing
  Buy: 50
  Weight: 70
  Script: |
    itemheal 45,0;
```

**Line-by-line explanation:**

```yaml
- Id: 501
  # Unique item ID (like barcode)
  # ALWAYS use ID in scripts!

AegisName: Red_Potion
  # Internal name (constant)
  # Used in databases and logs

Name: Red Potion
  # Name displayed in game
  # What the player sees

Type: Healing
  # Item type
  # Defines how it behaves

Buy: 50
  # Buy price in Zeny
  # Sell is automatic (Buy/2 = 25z)

Weight: 70
  # Item weight
  # Affects how much player can carry

Script: |
  itemheal 45,0;
  # What happens when used
  # itemheal = heal HP,SP
```

---

## 📊 Item Types

### Type Visualization

```
ITEM TYPES IN RATHENA:
═══════════════════════════

┌─────────────────────────────────┐
│ IT_HEALING (0)                  │
│ Consumables that heal           │
│ Ex: Potions, Foods              │
├─────────────────────────────────┤
│ IT_USABLE (2)                   │
│ Usable items (special effect)  │
│ Ex: Fly Wing, Butterfly Wing   │
├─────────────────────────────────┤
│ IT_ETC (3)                      │
│ Materials and miscellaneous     │
│ Ex: Jellopy, Fluff              │
├─────────────────────────────────┤
│ IT_WEAPON (4)                   │
│ Combat weapons                  │
│ Ex: Knife, Sword                │
├─────────────────────────────────┤
│ IT_ARMOR (5)                    │
│ Defense equipment               │
│ Ex: Cotton Shirt, Sandals       │
├─────────────────────────────────┤
│ IT_CARD (6)                     │
│ Cards to enchant equipment      │
│ Ex: Poring Card                 │
├─────────────────────────────────┤
│ IT_PETEGG (7)                   │
│ Pet Eggs                        │
│ Ex: Poring Egg                  │
├─────────────────────────────────┤
│ IT_PETARMOR (8)                 │
│ Pet Equipment                   │
│ Ex: Backpack                    │
├─────────────────────────────────┤
│ IT_AMMO (10)                    │
│ Weapon ammunition               │
│ Ex: Arrow, Bullet               │
└─────────────────────────────────┘
```

### Practical Example of Each Type

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLES OF EACH TYPE
//═══════════════════════════════════════════════════════════

// IT_HEALING - Heals HP/SP
501  // Red Potion - Heals 45 HP
502  // Orange Potion - Heals 105 HP
503  // Yellow Potion - Heals 175 HP

// IT_USABLE - Special effect
601  // Fly Wing - Random teleport on map
602  // Butterfly Wing - Teleport to save point

// IT_ETC - Materials
909  // Jellopy - Poring drop
914  // Fluff - Craft material

// IT_WEAPON - Weapons
1201  // Knife - ATK 17
1101  // Sword - ATK 25

// IT_ARMOR - Equipment
2301  // Cotton Shirt - DEF 10
2401  // Sandals - DEF 5

// IT_CARD - Cards
4001  // Poring Card - LUK+2, FLEE+1

// IT_PETEGG - Pets
9001  // Poring Egg

// IT_AMMO - Ammunition
1750  // Arrow - ATK 25
```

---

## 🎮 Fundamental Commands

### 1. getitem - Give Item to Player

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getitem
//═══════════════════════════════════════════════════════════

getitem <item_id>, <quantity>;
getitem <item_id>, <quantity>, <account_id>;

// ══════════════════════════════════════════════════════
// EXAMPLE 1: Give 1 item
// ══════════════════════════════════════════════════════

getitem 501, 1;  
// Gives 1 Red Potion to player talking to NPC

// ══════════════════════════════════════════════════════
// EXAMPLE 2: Give multiple items
// ══════════════════════════════════════════════════════

getitem 501, 10;  
// Gives 10 Red Potions

// ══════════════════════════════════════════════════════
// EXAMPLE 3: Give to another player
// ══════════════════════════════════════════════════════

.@target_aid = getcharid(3);  // Player's Account ID
getitem 501, 5, .@target_aid;
// Gives 5 Red Potions to specified Account ID

// ══════════════════════════════════════════════════════
// VISUAL FLOW
// ══════════════════════════════════════════════════════

/*
BEFORE:                  getitem 501, 3;           AFTER:

┌─────────────────┐                           ┌─────────────────┐
│  INVENTORY      │       ───────────>        │  INVENTORY      │
├─────────────────┤                           ├─────────────────┤
│ (empty)         │                           │ Red Potion x3   │
└─────────────────┘                           └─────────────────┘
*/
```

### 2. delitem - Remove Item from Player

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: delitem
//═══════════════════════════════════════════════════════════

delitem <item_id>, <quantity>;

// ══════════════════════════════════════════════════════
// IMPORTANT: ALWAYS CHECK FIRST!
// ══════════════════════════════════════════════════════

// ❌ WRONG - Doesn't check if has item!
delitem 501, 5;  // If player doesn't have, error!

// ✅ CORRECT - Check first
if (countitem(501) >= 5) {
	delitem 501, 5;
	mes "5 Red Potions removed!";
}
else {
	mes "You don't have 5 Red Potions!";
}

// ══════════════════════════════════════════════════════
// VISUAL FLOW
// ══════════════════════════════════════════════════════

/*
BEFORE:                  delitem 501, 2;           AFTER:

┌─────────────────┐                           ┌─────────────────┐
│  INVENTORY      │       ───────────>        │  INVENTORY      │
├─────────────────┤                           ├─────────────────┤
│ Red Potion x5   │                           │ Red Potion x3   │
└─────────────────┘                           └─────────────────┘
*/
```

### 3. countitem - Count How Many Items Player Has

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: countitem
//═══════════════════════════════════════════════════════════

.@quantity = countitem(<item_id>);

// ══════════════════════════════════════════════════════
// EXAMPLE 1: Check if has item
// ══════════════════════════════════════════════════════

.@has_potions = countitem(501);

if (.@has_potions > 0) {
	mes "You have " + .@has_potions + " Red Potions!";
}
else {
	mes "You don't have Red Potions.";
}

// ══════════════════════════════════════════════════════
// EXAMPLE 2: Check specific quantity
// ══════════════════════════════════════════════════════

.@jellopy_count = countitem(909);

if (.@jellopy_count >= 10) {
	mes "Great! You have " + .@jellopy_count + " Jellopy!";
	mes "I can make the trade!";
}
else {
	mes "You need 10 Jellopy.";
	mes "You only have: " + .@jellopy_count;
}

// ══════════════════════════════════════════════════════
// EXAMPLE 3: Multiple items
// ══════════════════════════════════════════════════════

.@red = countitem(501);
.@orange = countitem(502);
.@yellow = countitem(503);
.@total = .@red + .@orange + .@yellow;

mes "Your potions:";
mes "Red: " + .@red;
mes "Orange: " + .@orange;
mes "Yellow: " + .@yellow;
mes "Total: " + .@total;
```

### 4. getitemname - Get Item Name

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getitemname
//═══════════════════════════════════════════════════════════

.@name$ = getitemname(<item_id>);

// ══════════════════════════════════════════════════════
// WHY USE IT?
// ══════════════════════════════════════════════════════

// Instead of writing name manually:
mes "You gained Red Potion!";  // ❌ Hardcoded

// Use getitemname:
mes "You gained " + getitemname(501) + "!";  // ✅ Dynamic

// ══════════════════════════════════════════════════════
// BENEFITS:
// ══════════════════════════════════════════════════════

// 1. If name changes in database, your script stays correct
// 2. Automatically supports multiple languages
// 3. Easier maintenance

// ══════════════════════════════════════════════════════
// PRACTICAL EXAMPLE
// ══════════════════════════════════════════════════════

.@item_id = 501;
.@quantity = 5;

mes "You will receive:";
mes "• " + getitemname(.@item_id) + " x" + .@quantity;
next;

if (select("Accept:Refuse") == 1) {
	getitem .@item_id, .@quantity;
	mes "You received " + getitemname(.@item_id) + "!";
}
```

### 5. getiteminfo - Get Detailed Information

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getiteminfo
//═══════════════════════════════════════════════════════════

.@info = getiteminfo(<item_id>, <type>);

// ══════════════════════════════════════════════════════
// AVAILABLE TYPES:
// ══════════════════════════════════════════════════════

0  = Buy price
1  = Sell price (buy/2)
2  = Item type (IT_HEALING, IT_WEAPON, etc)
3  = MaxChance (for Steal)
4  = Sex (0=both, 1=male, 2=female)
5  = Equip location (where to equip)
6  = Weight
7  = ATK (attack, if weapon)
8  = DEF (defense, if armor)
9  = Range (if weapon)
10 = Slots (card slots)
11 = Look/View (item visual)
12 = eLV (level to equip)
13 = wLV (weapon level: 1-4)
14 = Refineable (can refine? 0/1)

// ══════════════════════════════════════════════════════
// PRACTICAL EXAMPLES
// ══════════════════════════════════════════════════════

// Red Potion (501) information
.@price = getiteminfo(501, 0);      // 50z
.@sell = getiteminfo(501, 1);       // 25z
.@type = getiteminfo(501, 2);       // 0 (IT_HEALING)
.@weight = getiteminfo(501, 6);     // 70

mes "Red Potion:";
mes "Buy: " + .@price + "z";
mes "Sell: " + .@sell + "z";
mes "Weight: " + .@weight;

// Knife (1201) information
.@atk = getiteminfo(1201, 7);       // 17
.@range = getiteminfo(1201, 9);     // 1
.@slots = getiteminfo(1201, 10);    // 3
.@elv = getiteminfo(1201, 12);      // 1

mes "Knife:";
mes "ATK: " + .@atk;
mes "Range: " + .@range;
mes "Slots: " + .@slots;
mes "Level: " + .@elv;
```

---

## 🔢 Complete Example: Item Trade System

```javascript
//═══════════════════════════════════════════════════════════
// NPC: ITEM TRADER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Trader	4_M_ORIENT01	{
	
	mes "[Trader]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   TRADE SYSTEM             ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "I trade ^00FF0010 Jellopy^000000";
	mes "for ^FFD7001 Red Potion^000000!";
	next;
	
	// ══════════════════════════════════════════════════════
	// STEP 1: CHECK IF HAS ITEMS
	// ══════════════════════════════════════════════════════
	
	.@jellopy_count = countitem(909);
	
	mes "[Trader]";
	mes "^00FF00Inventory Status:^000000";
	mes " ";
	mes "You have: ^FFD700" + .@jellopy_count + " Jellopy^000000";
	mes "Required: ^00FF0010 Jellopy^000000";
	
	if (.@jellopy_count < 10) {
		mes " ";
		mes "^FF0000You need " + (10 - .@jellopy_count) + " more Jellopy!^000000";
		close;
	}
	
	mes " ";
	mes "^00FF00✓ You have enough items!^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// STEP 2: CONFIRM TRADE
	// ══════════════════════════════════════════════════════
	
	mes "[Trader]";
	mes "^FFD700Confirm trade?^000000";
	mes " ";
	mes "You will give:";
	mes "• " + getitemname(909) + " x10";
	mes " ";
	mes "You will receive:";
	mes "• " + getitemname(501) + " x1";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "[Trader]";
		mes "Trade cancelled!";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// STEP 3: CHECK AGAIN (SECURITY)
	// ══════════════════════════════════════════════════════
	
	// IMPORTANT: Player may have used/dropped items
	// between first check and confirmation!
	
	if (countitem(909) < 10) {
		mes "[Trader]";
		mes "^FF0000Error: You no longer have the items!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// STEP 4: EXECUTE TRADE (ATOMIC)
	// ══════════════════════════════════════════════════════
	
	// Remove items first
	delitem 909, 10;
	
	// Give reward
	getitem 501, 1;
	
	// ══════════════════════════════════════════════════════
	// STEP 5: FEEDBACK
	// ══════════════════════════════════════════════════════
	
	mes "[Trader]";
	mes "^00FF00╔════════════════════════════╗^000000";
	mes "^00FF00║  TRADE COMPLETE!           ║^000000";
	mes "^00FF00╚════════════════════════════╝^000000";
	mes " ";
	mes "You traded:";
	mes "10x " + getitemname(909);
	mes " ";
	mes "For:";
	mes "1x " + getitemname(501);
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Item structure** - ID, name, type, weight, price  
✅ **Item types** - 9 different types (IT_HEALING to IT_AMMO)  
✅ **getitem** - Give items to player  
✅ **delitem** - Remove items (with validation!)  
✅ **countitem** - Count item quantity  
✅ **getitemname** - Get dynamic name  
✅ **getiteminfo** - 15 types of detailed information  
✅ **Safe trading** - Validate → Confirm → Verify → Execute  

### Mastery Checklist

- [ ] Understand difference between ID and AegisName?
- [ ] Know when to use each item type?
- [ ] ALWAYS check with countitem before delitem?
- [ ] Use getitemname instead of hardcoded?
- [ ] Know the 15 getiteminfo types?
- [ ] Implement trades safely?

### Common Errors

```javascript
// ❌ ERROR 1: delitem without checking
delitem 501, 5;  // CRASH if don't have!

// ✅ CORRECT:
if (countitem(501) >= 5) {
	delitem 501, 5;
}

// ❌ ERROR 2: Hardcoded name
mes "You gained Red Potion!";

// ✅ CORRECT:
mes "You gained " + getitemname(501) + "!";

// ❌ ERROR 3: Not checking before confirming
// Player can use/drop between check and execution!

// ✅ CORRECT: Check 2x (before and after confirmation)
```

---

**[→ Next Lesson: getitem and delitem Advanced](lesson-02-getitem-delitem.md)**

[← Previous Module](../module-04-functions/lesson-20-final-project.md) | [Back to Module](README.md)
