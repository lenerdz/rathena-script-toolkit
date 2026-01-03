# Lesson 07: Consumables and Item Effects

## 🎯 Lesson Objective

Master the complete creation and management of consumable items, implementing healing systems, temporary buffs, intelligent cooldowns, and custom special effects, creating unique experiences for players.

**Estimated duration:** 2h30  
**Level:** Intermediate  
**Prerequisite:** Lesson 06 (Refine)

---

## 📖 What Are Consumables?

### Real World Analogy

```
PHARMACY:

Different medicines:
├─ Painkiller (heals pain = HP)
├─ Energy drink (energy = SP)
├─ Vitamin (temporary buff)
└─ Each has a waiting time

RAGNAROK = Same idea!
├─ Potions heal HP/SP
├─ Temporary buffs
├─ Cooldowns (recharge time)
└─ Usage restrictions
```

---

## 💡 Consumable System

### Process Visualization

```
CONSUMABLE USAGE FLOW:
═══════════════════════════════════════════════════════

┌──────────────────────────────────────────────────────┐
│ 1. PLAYER USES ITEM                                  │
│    ├─ Clicks item in inventory                       │
│    └─ Executes item script                           │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 2. VALIDATIONS                                       │
│    ├─ Is on cooldown?                                │
│    ├─ Is on correct map?                             │
│    ├─ Sufficient level?                              │
│    └─ Other restrictions?                            │
└──────────────────────────────────────────────────────┘
            │
       ┌────┴────┐
    FAIL      SUCCESS
       │          │
       ↓          ↓
┌─────────┐  ┌─────────────────────────────────┐
│ Error   │  │ 3. APPLY EFFECT                 │
│ message │  │    ├─ itemheal (HP/SP)          │
│         │  │    ├─ sc_start (buffs)          │
│         │  │    └─ Other effects             │
└─────────┘  └─────────────────────────────────┘
                      │
                      ↓
            ┌──────────────────────────┐
            │ 4. CONSUME ITEM          │
            │    └─ Remove 1 unit      │
            └──────────────────────────┘
                      │
                      ↓
            ┌──────────────────────────┐
            │ 5. START COOLDOWN        │
            │    └─ Save timestamp     │
            └──────────────────────────┘
```

---

## 🎮 Healing Commands

### 1. itemheal - Fixed Healing

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: itemheal
//═══════════════════════════════════════════════════════════

itemheal <hp>, <sp>;

// EFFECT:
// - Heals HP and/or SP in FIXED values
// - Respects maximum HP/SP (doesn't exceed)
// - Negative values cause damage!

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Heal HP only
//═══════════════════════════════════════════════════════════

itemheal 100, 0;
// Heals 100 HP, 0 SP

/*
BEFORE:          AFTER:
HP: 500/1000 →   HP: 600/1000
SP: 50/100   →   SP: 50/100
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Heal SP only
//═══════════════════════════════════════════════════════════

itemheal 0, 50;
// Heals 0 HP, 50 SP

/*
BEFORE:          AFTER:
HP: 600/1000 →   HP: 600/1000
SP: 50/100   →   SP: 100/100 (maximum reached)
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Heal HP and SP
//═══════════════════════════════════════════════════════════

itemheal 200, 100;
// Heals 200 HP and 100 SP

/*
BEFORE:          AFTER:
HP: 500/1000 →   HP: 700/1000
SP: 50/100   →   SP: 100/100
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 4: Negative values (DAMAGE)
//═══════════════════════════════════════════════════════════

itemheal -50, -20;
// Removes 50 HP and 20 SP (like poison!)

/*
BEFORE:          AFTER:
HP: 500/1000 →   HP: 450/1000
SP: 50/100   →   SP: 30/100
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 5: Item with message
//═══════════════════════════════════════════════════════════

// Custom Red Potion script
itemheal 45, 0;
dispbottom "You feel invigorated!";
specialeffect2 EF_HEAL;

//═══════════════════════════════════════════════════════════
// IMPORTANT: itemheal is affected by VIT!
//═══════════════════════════════════════════════════════════

/*
Real formula:
HP healed = base_value * (100 + VIT) / 100

Example: itemheal 100, 0;
- Player with VIT 50: heals 150 HP (100 * 150 / 100)
- Player with VIT 100: heals 200 HP (100 * 200 / 100)
*/
```

### 2. percentheal - Percentage Healing

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: percentheal
//═══════════════════════════════════════════════════════════

percentheal <hp%>, <sp%>;

// EFFECT:
// - Heals PERCENTAGE of maximum HP/SP
// - Always proportional to player status
// - Fairer for all levels!

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Full heal (100%)
//═══════════════════════════════════════════════════════════

percentheal 100, 100;
// Heals 100% HP and 100% SP

/*
Player Level 1:
HP: 50/50   → 100% = +50 HP
SP: 20/20   → 100% = +20 SP

Player Level 99:
HP: 5000/10000 → 100% = +5000 HP
SP: 500/1000   → 100% = +500 SP

ALWAYS heals completely!
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Partial heal
//═══════════════════════════════════════════════════════════

percentheal 50, 25;
// Heals 50% HP and 25% SP

/*
Player with MaxHP=1000, MaxSP=200:
HP: 300/1000 → +500 → 800/1000
SP: 100/200  → +50  → 150/200
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: HP only
//═══════════════════════════════════════════════════════════

percentheal 75, 0;
// Heals 75% HP, 0% SP

/*
ADVANTAGE: Works for any level!
- Level 10: 75% of 500 = 375 HP
- Level 99: 75% of 10000 = 7500 HP
*/

//═══════════════════════════════════════════════════════════
// COMPARISON: itemheal vs percentheal
//═══════════════════════════════════════════════════════════

/*
┌──────────────────────────────────────────────────────────┐
│ ITEM              │ Level 1  │ Level 50 │ Level 99      │
├───────────────────┼──────────┼──────────┼───────────────┤
│ itemheal 100, 0   │ +100 HP  │ +100 HP  │ +100 HP       │
│ (always same)     │          │          │               │
├───────────────────┼──────────┼──────────┼───────────────┤
│ percentheal 10, 0 │ +5 HP    │ +300 HP  │ +1000 HP      │
│ (proportional)    │ (of 50)  │ (of 3000)│ (of 10000)    │
└──────────────────────────────────────────────────────────┘

WHEN TO USE:
• itemheal: Low level items, specific healing
• percentheal: High level items, universal healing
*/
```

### 3. recovery - Direct Healing (Without Item)

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: recovery
//═══════════════════════════════════════════════════════════

recovery <account_id>, <hp>, <sp>;

// DIFFERENCE:
// itemheal  = Used in ITEM scripts
// recovery  = Used in NPCs/Scripts to heal OTHER players

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Heal yourself
//═══════════════════════════════════════════════════════════

.@my_aid = getcharid(3);
recovery .@my_aid, 500, 250;

// Equivalent to: itemheal 500, 250;
// But can be used outside item scripts!

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Heal another player (party system)
//═══════════════════════════════════════════════════════════

// Get party members
getpartymember getcharid(1), 1;  // Account IDs
getpartymember getcharid(1), 2;  // Names

// Heal all
for (.@i = 0; .@i < $@partymembercount; .@i++) {
	.@aid = $@partymemberaid[.@i];
	recovery .@aid, 1000, 500;
}

mes "All party members have been healed!";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Healer NPC using recovery
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Healer	4_F_SISTER	{
	mes "[Healer]";
	mes "I can heal you!";
	mes "Cost: 500z";
	next;
	
	if (select("Heal:Cancel") == 2) {
		close;
	}
	
	if (Zeny < 500) {
		mes "[Healer]";
		mes "You don't have 500z!";
		close;
	}
	
	Zeny -= 500;
	
	.@my_aid = getcharid(3);
	recovery .@my_aid, MaxHp, MaxSp;
	// Heals completely!
	
	mes "[Healer]";
	mes "You have been healed!";
	specialeffect2 EF_HEAL;
	
	close;
}
```

---

## ⏱️ Cooldown System

### Cooldown Concept

```javascript
//═══════════════════════════════════════════════════════════
// WHAT IS COOLDOWN?
//═══════════════════════════════════════════════════════════

/*
Cooldown = Recharge Time

Real life example:
├─ You take a medicine
├─ Need to wait 4 hours
├─ Before taking another
└─ = 4 hour COOLDOWN

In game:
├─ Player uses Red Potion
├─ Need to wait 3 seconds
├─ Before using another
└─ = 3 second COOLDOWN

VISUALIZATION:

Use 1:    [✓] ────────────────────> Time
          (used)   3s wait

Attempt:  [✗] ──> COOLDOWN ACTIVE!
          (blocked)

Use 2:              [✓] ───────────> Time
                   (can use)
*/

//═══════════════════════════════════════════════════════════
// BASIC IMPLEMENTATION
//═══════════════════════════════════════════════════════════

// STEP 1: Check if on cooldown
if (#item_cooldown > gettimetick(2)) {
	// Still on cooldown!
	.@remaining = #item_cooldown - gettimetick(2);
	dispbottom "Wait " + .@remaining + " seconds!";
	end;  // Block usage
}

// STEP 2: Apply effect
itemheal 100, 0;

// STEP 3: Start cooldown
#item_cooldown = gettimetick(2) + 3;  // 3 seconds

//═══════════════════════════════════════════════════════════
// LINE BY LINE EXPLANATION:
//═══════════════════════════════════════════════════════════

gettimetick(2)
// Returns current UNIX timestamp (seconds since 1970)
// Example: 1704067200

#item_cooldown = gettimetick(2) + 3;
// Saves: current_timestamp + 3 seconds
// Example: 1704067200 + 3 = 1704067203

if (#item_cooldown > gettimetick(2))
// Checks: saved_timestamp > current_timestamp?
// If YES = still on cooldown
// If NO = cooldown expired
```

### Individual Cooldown System

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEM: Shared cooldown
//═══════════════════════════════════════════════════════════

/*
If using only 1 variable (#item_cooldown):

Player uses Red Potion (ID 501)
└─ #item_cooldown = now + 3s

Player tries Orange Potion (ID 502)
└─ BLOCKED! (same variable)

This is NOT fair! Each item should have its own cooldown!
*/

//═══════════════════════════════════════════════════════════
// SOLUTION: Individual cooldown per item
//═══════════════════════════════════════════════════════════

// Red Potion (501)
if (#cooldown_501 > gettimetick(2)) {
	dispbottom "Red Potion on cooldown!";
	end;
}
itemheal 45, 0;
#cooldown_501 = gettimetick(2) + 3;

// Orange Potion (502)
if (#cooldown_502 > gettimetick(2)) {
	dispbottom "Orange Potion on cooldown!";
	end;
}
itemheal 105, 0;
#cooldown_502 = gettimetick(2) + 5;  // Different cooldown!

//═══════════════════════════════════════════════════════════
// DYNAMIC VERSION (for use in functions)
//═══════════════════════════════════════════════════════════

function	script	F_ItemCooldown	{
	// getarg(0) = item_id
	// getarg(1) = cooldown_time (seconds)
	
	.@item_id = getarg(0);
	.@cooldown_time = getarg(1);
	
	// Build variable name dynamically
	.@var$ = "#cooldown_" + .@item_id;
	
	// Check cooldown
	if (getd(.@var$) > gettimetick(2)) {
		.@remaining = getd(.@var$) - gettimetick(2);
		dispbottom "Wait " + .@remaining + " seconds!";
		return 0;  // On cooldown
	}
	
	// Start cooldown
	setd .@var$, gettimetick(2) + .@cooldown_time;
	
	return 1;  // Can use
}

//═══════════════════════════════════════════════════════════
// FUNCTION USAGE:
//═══════════════════════════════════════════════════════════

// In item script (Red Potion):
if (!callfunc("F_ItemCooldown", 501, 3)) {
	end;  // Blocked
}
itemheal 45, 0;
dispbottom "Red Potion used!";
```

### Cooldown Progress Bar

```javascript
//═══════════════════════════════════════════════════════════
// VISUAL FEEDBACK: Cooldown bar
//═══════════════════════════════════════════════════════════

function	script	F_ShowCooldownBar	{
	// getarg(0) = cooldown_timestamp
	// getarg(1) = cooldown_total (seconds)
	
	.@cooldown_end = getarg(0);
	.@cooldown_total = getarg(1);
	
	// Calculate remaining time
	.@remaining = .@cooldown_end - gettimetick(2);
	
	if (.@remaining <= 0) {
		return "^00FF00[██████████] READY!^000000";
	}
	
	// Calculate percentage
	.@percent = (.@remaining * 100) / .@cooldown_total;
	.@bars_empty = .@percent / 10;  // 0-10
	.@bars_full = 10 - .@bars_empty;
	
	// Build bar
	.@bar$ = "";
	for (.@i = 0; .@i < .@bars_full; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@bars_empty; .@i++) {
		.@bar$ += "░";
	}
	
	return "^FF0000[" + .@bar$ + "] " + .@remaining + "s^000000";
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

mes "[Active Cooldowns]";
mes " ";

if (#cooldown_501 > gettimetick(2)) {
	.@bar$ = callfunc("F_ShowCooldownBar", #cooldown_501, 3);
	mes "Red Potion: " + .@bar$;
}

if (#cooldown_502 > gettimetick(2)) {
	.@bar$ = callfunc("F_ShowCooldownBar", #cooldown_502, 5);
	mes "Orange Potion: " + .@bar$;
}

/*
OUTPUT:
Red Potion: [████░░░░░░] 2s
Orange Potion: [██████████] READY!
*/
```

---

## 💫 Buffs and Status Changes

### sc_start - Apply Buff/Debuff

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: sc_start
//═══════════════════════════════════════════════════════════

sc_start <status_type>, <duration_ms>, <value>;

// PARAMETERS:
// status_type = Status type (SC_*)
// duration_ms = Duration in MILLISECONDS (1000 = 1 second)
// value = Effect value (depends on status)

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Increase ATK
//═══════════════════════════════════════════════════════════

sc_start SC_INCATKRATE, 300000, 20;
// SC_INCATKRATE = Increases ATK%
// 300000 ms = 5 minutes (300000 / 1000 = 300s)
// 20 = +20% ATK

dispbottom "ATK increased by 20% for 5 minutes!";
specialeffect2 EF_POTION_BERSERK;

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Increase speed
//═══════════════════════════════════════════════════════════

sc_start SC_INCREASEAGI, 240000, 10;
// SC_INCREASEAGI = Increase AGI (like the skill)
// 240000 ms = 4 minutes
// 10 = Buff level (1-10)

dispbottom "Speed increased!";
specialeffect2 EF_INCAGILITY;

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Continuous regeneration
//═══════════════════════════════════════════════════════════

sc_start SC_FOOD_STR, 1200000, 10;
// SC_FOOD_STR = Food buff (STR)
// 1200000 ms = 20 minutes
// 10 = +10 STR

dispbottom "You feel stronger! (+10 STR)";

//═══════════════════════════════════════════════════════════
// EXAMPLE 4: Multiple buffs
//═══════════════════════════════════════════════════════════

// Super Buff Potion
sc_start SC_INCATKRATE, 300000, 30;    // +30% ATK
sc_start SC_INCMATKRATE, 300000, 30;   // +30% MATK
sc_start SC_INCDEFRATE, 300000, 20;    // +20% DEF
sc_start SC_INCMDEFRATE, 300000, 20;   // +20% MDEF

dispbottom "SUPER BUFF ACTIVATED!";
specialeffect2 EF_BLESSING;

//═══════════════════════════════════════════════════════════
// COMMON STATUS TYPES
//═══════════════════════════════════════════════════════════

/*
┌────────────────────────┬──────────────────────────────┐
│ STATUS TYPE            │ EFFECT                       │
├────────────────────────┼──────────────────────────────┤
│ SC_INCATKRATE          │ +X% ATK                      │
│ SC_INCMATKRATE         │ +X% MATK                     │
│ SC_INCDEFRATE          │ +X% DEF                      │
│ SC_INCMDEFRATE         │ +X% MDEF                     │
│ SC_INCHITRATE          │ +X% HIT                      │
│ SC_INCFLEERATE         │ +X% FLEE                     │
│ SC_INCCRITICALRATE     │ +X% Critical                 │
│ SC_INCASPDRATE         │ +X% ASPD                     │
│ SC_SPEEDUP1            │ Increases movement speed     │
│ SC_INCREASEAGI         │ Increase AGI buff            │
│ SC_BLESSING            │ Blessing buff                │
│ SC_ANGELUS             │ Angelus buff                 │
│ SC_IMPOSITIO           │ Impositio Manus buff         │
│ SC_FOOD_STR            │ Food buff (+STR)             │
│ SC_FOOD_AGI            │ Food buff (+AGI)             │
│ SC_FOOD_VIT            │ Food buff (+VIT)             │
│ SC_FOOD_INT            │ Food buff (+INT)             │
│ SC_FOOD_DEX            │ Food buff (+DEX)             │
│ SC_FOOD_LUK            │ Food buff (+LUK)             │
└────────────────────────┴──────────────────────────────┘
*/
```

---

## 🎓 Complete Project: Advanced Potion System

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: ADVANCED POTION SYSTEM
// Complete potion system with cooldowns, buffs and validations
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Potion Master	4_F_SISTER	{
	
	mes "[Potion Master]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  POTION MASTER           ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Selling special potions!";
	mes "Each with unique effects!";
	next;
	
	while(1) {
		mes "[Master]";
		mes "What do you want?";
		
		switch(select("Catalog:Buy:Use Potion:Cooldowns:Info:Exit")) {
		case 1:
			callsub(S_ShowCatalog);
			break;
		case 2:
			callsub(S_BuyPotion);
			break;
		case 3:
			callsub(S_UsePotion);
			break;
		case 4:
			callsub(S_ShowCooldowns);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Master]";
			mes "Come back anytime!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Catalog
//═══════════════════════════════════════════════════════════

S_ShowCatalog:
	mes "[Potion Catalog]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Quick Healing Potion]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Effect:^000000 Heals 500 HP";
	mes "^FFD700Cooldown:^000000 3 seconds";
	mes "^777777Price: 1,000z^000000";
	next;
	
	mes "[2. Energy Potion]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Effect:^000000 Recovers 300 SP";
	mes "^FFD700Cooldown:^000000 5 seconds";
	mes "^777777Price: 1,500z^000000";
	next;
	
	mes "[3. Complete Potion]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Effect:^000000 Heals 100% HP/SP";
	mes "^FFD700Cooldown:^000000 60 seconds";
	mes "^777777Price: 10,000z^000000";
	next;
	
	mes "[4. Strength Potion]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Effect:^000000 +20% ATK for 5 min";
	mes "^FFD700Cooldown:^000000 10 minutes";
	mes "^777777Price: 5,000z^000000";
	next;
	
	mes "[5. Mystic Elixir]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Effect:^000000";
	mes "• Heals 100% HP/SP";
	mes "• +30% ATK/MATK for 10 min";
	mes "• +20% DEF/MDEF for 10 min";
	mes "^FFD700Cooldown:^000000 30 minutes";
	mes "^777777Price: 50,000z^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Buy
//═══════════════════════════════════════════════════════════

S_BuyPotion:
	mes "[Buy Potion]";
	mes "Which potion do you want?";
	
	switch(select("Quick Healing (1k):Energy (1.5k):Complete (10k):Strength (5k):Elixir (50k):Cancel")) {
	case 1:
		.@id = 501;
		.@price = 1000;
		.@name$ = "Quick Healing Potion";
		break;
	case 2:
		.@id = 502;
		.@price = 1500;
		.@name$ = "Energy Potion";
		break;
	case 3:
		.@id = 503;
		.@price = 10000;
		.@name$ = "Complete Potion";
		break;
	case 4:
		.@id = 505;
		.@price = 5000;
		.@name$ = "Strength Potion";
		break;
	case 5:
		.@id = 506;
		.@price = 50000;
		.@name$ = "Mystic Elixir";
		break;
	case 6:
		return;
	}
	
	mes "[Buy]";
	mes "Quantity? (1-100)";
	input .@amount, 1, 100;
	
	.@total = .@price * .@amount;
	
	mes "[Buy]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Quantity: " + .@amount;
	mes "Total: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "Purchase cancelled.";
		next;
		return;
	}
	
	// Validations
	if (Zeny < .@total) {
		mes "[Master]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: " + .@total + "z";
		mes "You have: " + Zeny + "z";
		next;
		return;
	}
	
	if (!checkweight(.@id, .@amount)) {
		mes "[Master]";
		mes "^FF0000Insufficient weight!^000000";
		next;
		return;
	}
	
	// Transaction
	Zeny -= .@total;
	getitem .@id, .@amount;
	
	mes "[Master]";
	mes "^00FF00Purchase completed!^000000";
	mes " ";
	mes "You received:";
	mes .@amount + "x " + .@name$;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Use Potion
//═══════════════════════════════════════════════════════════

S_UsePotion:
	mes "[Use Potion]";
	mes "Which potion to use?";
	next;
	
	// Check which potions player has
	cleararray .@has_potions[0], 0, 10;
	.@potion_count = 0;
	
	setarray .@potion_ids[0], 501, 502, 503, 505, 506;
	setarray .@potion_names$[0],
		"Quick Healing",
		"Energy",
		"Complete",
		"Strength",
		"Mystic Elixir";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < getarraysize(.@potion_ids); .@i++) {
		.@count = countitem(.@potion_ids[.@i]);
		
		if (.@count > 0) {
			.@menu$ += .@potion_names$[.@i] + " (x" + .@count + "):";
			.@has_potions[.@potion_count] = .@potion_ids[.@i];
			.@potion_count++;
		}
	}
	
	if (.@potion_count == 0) {
		mes "[Use]";
		mes "^FF0000You don't have any potions!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@potion_count) {
		next;
		return;
	}
	
	.@potion_id = .@has_potions[.@choice];
	
	// Apply effect based on ID
	callsub(S_ApplyPotionEffect, .@potion_id);
	
	next;
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Apply Effect
//───────────────────────────────────────────────────────────

S_ApplyPotionEffect:
	.@potion_id = getarg(0);
	
	switch (.@potion_id) {
	case 501:  // Quick Healing
		// Check cooldown
		if (#cd_501 > gettimetick(2)) {
			.@wait = #cd_501 - gettimetick(2);
			mes "[Use]";
			mes "^FF0000Wait " + .@wait + " seconds!^000000";
			return;
		}
		
		// Apply
		itemheal 500, 0;
		delitem 501, 1;
		#cd_501 = gettimetick(2) + 3;
		
		mes "[Use]";
		mes "^00FF00Healed 500 HP!^000000";
		specialeffect2 EF_HEAL;
		break;
		
	case 502:  // Energy
		if (#cd_502 > gettimetick(2)) {
			.@wait = #cd_502 - gettimetick(2);
			mes "[Use]";
			mes "^FF0000Wait " + .@wait + " seconds!^000000";
			return;
		}
		
		itemheal 0, 300;
		delitem 502, 1;
		#cd_502 = gettimetick(2) + 5;
		
		mes "[Use]";
		mes "^00FF00Recovered 300 SP!^000000";
		specialeffect2 EF_HEAL;
		break;
		
	case 503:  // Complete
		if (#cd_503 > gettimetick(2)) {
			.@wait = #cd_503 - gettimetick(2);
			mes "[Use]";
			mes "^FF0000Wait " + .@wait + " seconds!^000000";
			return;
		}
		
		percentheal 100, 100;
		delitem 503, 1;
		#cd_503 = gettimetick(2) + 60;
		
		mes "[Use]";
		mes "^00FF00HP/SP completely recovered!^000000";
		specialeffect2 EF_HEAL3;
		break;
		
	case 505:  // Strength
		if (#cd_505 > gettimetick(2)) {
			.@wait = #cd_505 - gettimetick(2);
			.@minutes = .@wait / 60;
			.@seconds = .@wait % 60;
			mes "[Use]";
			mes "^FF0000Wait " + .@minutes + "m " + .@seconds + "s!^000000";
			return;
		}
		
		sc_start SC_INCATKRATE, 300000, 20;
		delitem 505, 1;
		#cd_505 = gettimetick(2) + 600;
		
		mes "[Use]";
		mes "^FFD700+20% ATK for 5 minutes!^000000";
		specialeffect2 EF_POTION_BERSERK;
		break;
		
	case 506:  // Mystic Elixir
		if (#cd_506 > gettimetick(2)) {
			.@wait = #cd_506 - gettimetick(2);
			.@minutes = .@wait / 60;
			mes "[Use]";
			mes "^FF0000Wait " + .@minutes + " minutes!^000000";
			return;
		}
		
		// Complete heal
		percentheal 100, 100;
		
		// Multiple buffs
		sc_start SC_INCATKRATE, 600000, 30;
		sc_start SC_INCMATKRATE, 600000, 30;
		sc_start SC_INCDEFRATE, 600000, 20;
		sc_start SC_INCMDEFRATE, 600000, 20;
		
		delitem 506, 1;
		#cd_506 = gettimetick(2) + 1800;
		
		mes "[Use]";
		mes "^FF0000MYSTIC ELIXIR ACTIVATED!^000000";
		mes " ";
		mes "^00FF00Effects:^000000";
		mes "• HP/SP: 100%";
		mes "• ATK/MATK: +30%";
		mes "• DEF/MDEF: +20%";
		mes "• Duration: 10 minutes";
		
		specialeffect2 EF_ANGEL;
		specialeffect2 EF_BLESSING;
		
		announce strcharinfo(0) + " used Mystic Elixir!", bc_self;
		break;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Show Cooldowns
//═══════════════════════════════════════════════════════════

S_ShowCooldowns:
	mes "[Active Cooldowns]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@has_cd = 0;
	
	// Check each potion
	setarray .@cd_vars[0], #cd_501, #cd_502, #cd_503, #cd_505, #cd_506;
	setarray .@cd_names$[0],
		"Quick Healing",
		"Energy",
		"Complete",
		"Strength",
		"Mystic Elixir";
	setarray .@cd_max[0], 3, 5, 60, 600, 1800;
	
	for (.@i = 0; .@i < getarraysize(.@cd_vars); .@i++) {
		if (.@cd_vars[.@i] > gettimetick(2)) {
			.@remaining = .@cd_vars[.@i] - gettimetick(2);
			
			// Format time
			if (.@remaining >= 60) {
				.@minutes = .@remaining / 60;
				.@seconds = .@remaining % 60;
				.@time$ = .@minutes + "m " + .@seconds + "s";
			}
			else {
				.@time$ = .@remaining + "s";
			}
			
			// Create bar
			.@percent = (.@remaining * 100) / .@cd_max[.@i];
			.@bars = (100 - .@percent) / 10;
			.@bar$ = "";
			
			for (.@j = 0; .@j < 10; .@j++) {
				.@bar$ += (.@j < .@bars) ? "█" : "░";
			}
			
			mes "^FFD700" + .@cd_names$[.@i] + ":^000000";
			mes "[" + .@bar$ + "] " + .@time$;
			mes " ";
			
			.@has_cd = 1;
		}
	}
	
	if (!.@has_cd) {
		mes "^00FF00No active cooldowns!^000000";
		mes "All potions are ready!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Cooldown System]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Each potion has an ^FFD700individual^000000";
	mes "cooldown (recharge time).";
	next;
	
	mes "[Info]";
	mes "This means you can:";
	mes " ";
	mes "^00FF00✓^000000 Use different potions";
	mes "   simultaneously";
	mes " ";
	mes "^FF0000✗^000000 Use the SAME potion";
	mes "   before cooldown ends";
	next;
	
	mes "[Info]";
	mes "^FFD700Example:^000000";
	mes " ";
	mes "1. Use Quick Healing (CD: 3s)";
	mes "2. Immediately use Energy (OK!)";
	mes "3. Try Quick Healing again";
	mes "   → BLOCKED until CD ends";
	next;
	
	mes "[Info]";
	mes "Use the ^00FF00Cooldowns^000000 menu to";
	mes "see which potions are ready!";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **itemheal** - Heals HP/SP in fixed values  
✅ **percentheal** - Heals HP/SP in percentage  
✅ **recovery** - Direct healing (for NPCs)  
✅ **Cooldowns** - Recharge time system  
✅ **sc_start** - Apply temporary buffs/debuffs  
✅ **Complete system** - Potions with varied effects  
✅ **Validations** - Weight, cooldown, materials  
✅ **Visual feedback** - Progress bars, effects  

### Mastery Checklist

- [ ] Do I understand the difference between itemheal and percentheal?
- [ ] Can I implement individual cooldowns?
- [ ] Do I use sc_start for temporary buffs?
- [ ] Do I validate cooldowns BEFORE applying effects?
- [ ] Do I implement adequate visual feedback?
- [ ] Can I create progress bars for cooldowns?
- [ ] Do I know when to use each type of healing?

### Common Errors

```javascript
// ❌ ERROR 1: Shared cooldown
#cooldown = gettimetick(2) + 3;
// All potions use the same variable!

// ✅ CORRECT:
#cooldown_501 = gettimetick(2) + 3;
#cooldown_502 = gettimetick(2) + 5;

// ❌ ERROR 2: Not consuming the item
itemheal 100, 0;
// Item used but not removed!

// ✅ CORRECT:
itemheal 100, 0;
delitem 501, 1;

// ❌ ERROR 3: Duration in seconds (wrong!)
sc_start SC_INCATKRATE, 300, 20;
// 300 seconds? NO! It's in milliseconds!

// ✅ CORRECT:
sc_start SC_INCATKRATE, 300000, 20;
// 300000 ms = 300 seconds = 5 minutes

// ❌ ERROR 4: Start cooldown BEFORE checking
#cd_501 = gettimetick(2) + 3;
if (#cd_501 > gettimetick(2)) {
	// Will always be on cooldown!
}

// ✅ CORRECT:
if (#cd_501 > gettimetick(2)) {
	// Check first
	end;
}
// Then start
#cd_501 = gettimetick(2) + 3;
```

---

**[→ Next Lesson: Loot Systems](lesson-08-loot.md)**

[← Previous Lesson](lesson-06-refine.md) | [Back to Module](README.md)
