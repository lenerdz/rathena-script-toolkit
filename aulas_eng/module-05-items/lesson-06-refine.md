# Lesson 06: Equipment Refine and Upgrade

## 🎯 Lesson Objective

Completely master rAthena's equipment refining system, implementing realistic systems with success/failure chances, progressive costs, robust validations and proper player feedback.

**Estimated duration:** 3h  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lesson 05 (Equipment and Slots)

---

## 📖 What Is Refining?

### Real World Analogy

```
SHARPENING A KNIFE:

First sharpen (easy):
├─ Always improves
├─ Low risk
└─ Cheap

Advanced refining (difficult):
├─ Can fail
├─ Can break the blade
├─ Very expensive
└─ Requires master specialists

RAGNAROK = Same idea!
├─ +0 to +7: Safe (100%)
├─ +7 to +10: Risky
└─ Failing = Equipment BREAKS!
```

---

## 💡 rAthena Refining System

### Process Visualization

```
REFINING FLOW:
═══════════════════════════════════════════════════════

┌──────────────────────────────────────────────────────┐
│ 1. VERIFICATION                                      │
│    ├─ Has equipment in slot?                         │
│    ├─ Current refine < 10?                           │
│    ├─ Has enough Zeny?                               │
│    └─ Has material (Elunium/Oridecon)?               │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 2. CALCULATE CHANCE                                  │
│    ├─ Current level (+0, +5, +7, etc)                │
│    ├─ Weapon Level (1-4)                             │
│    └─ Apply rate formula                             │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 3. CHARGE                                            │
│    ├─ Remove Zeny                                    │
│    └─ Remove Material                                │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 4. ROLL DICE                                         │
│    rand(1, 100) ≤ chance?                            │
└──────────────────────────────────────────────────────┘
         │              │
    SUCCESS          FAILURE
         │              │
         ↓              ↓
┌─────────────┐   ┌─────────────┐
│ +1 refine   │   │ +7 or more? │
│ successref  │   │  Yes = Break│
└─────────────┘   │  No = Nothing│
                  └─────────────┘
```

### Official Chance Tables

```javascript
//═══════════════════════════════════════════════════════════
// SUCCESS CHANCE TABLES BY WEAPON LEVEL
//═══════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 1 (Basic Weapons/Armors)                      │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refine     │ Chance     │ On Failure   │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nothing      │ Phracon/Emveretarcon│
│ +7 → +8    │ 60%        │ BREAKS       │ Elunium          │
│ +8 → +9    │ 40%        │ BREAKS       │ Elunium          │
│ +9 → +10   │ 20%        │ BREAKS       │ Elunium          │
└────────────┴────────────┴──────────────┴──────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 2 (Two-Handed Weapons)                        │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refine     │ Chance     │ On Failure   │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nothing      │ Phracon          │
│ +7 → +8    │ 40%        │ BREAKS       │ Elunium x2       │
│ +8 → +9    │ 20%        │ BREAKS       │ Elunium x2       │
│ +9 → +10   │ 20%        │ BREAKS       │ Elunium x2       │
└────────────┴────────────┴──────────────┴──────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 3/4 (Superior Weapons)                        │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refine     │ Chance     │ On Failure   │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nothing      │ Oridecon         │
│ +7 → +8    │ 20%        │ BREAKS       │ Oridecon         │
│ +8 → +9    │ 20%        │ BREAKS       │ Oridecon         │
│ +9 → +10   │ 10%        │ BREAKS       │ Oridecon         │
└────────────┴────────────┴──────────────┴──────────────────┘

IMPORTANT:
• Up to +7 = 100% success (safe zone)
• +7 onwards = Can break on failure!
• Higher Weapon Level, harder to refine
*/
```

---

## 🎮 Refining Commands

### 1. successrefitem - Successful Refine

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: successrefitem
//═══════════════════════════════════════════════════════════

successrefitem <slot>;

// EFFECT:
// - Increases item refine by +1
// - Maximum +10 (or +20 on custom servers)
// - Does NOT remove item

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Guaranteed refine
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "I'll refine your weapon by +1!";
next;

// Check if has weapon
if (getequipid(EQP_HAND_R) <= 0) {
	mes "[NPC]";
	mes "You have no weapon equipped!";
	close;
}

// Check current refine
.@current_refine = getequiprefinerycnt(EQP_HAND_R);

if (.@current_refine >= 10) {
	mes "[NPC]";
	mes "Your weapon is already at maximum (+10)!";
	close;
}

// REFINE!
successrefitem EQP_HAND_R;

mes "[NPC]";
mes "^00FF00Refine successful!^000000";
mes "Your weapon is now +" + (.@current_refine + 1) + "!";

close;

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Refine with cost
//═══════════════════════════════════════════════════════════

mes "[Blacksmith]";
mes "Weapon refine:";
mes "Cost: 10,000z + 1 Elunium";
next;

if (select("Refine:Cancel") == 2) {
	close;
}

// Validate
if (Zeny < 10000) {
	mes "[Blacksmith]";
	mes "Insufficient Zeny!";
	close;
}

if (countitem(985) < 1) {  // Elunium
	mes "[Blacksmith]";
	mes "Missing Elunium!";
	close;
}

// Charge
Zeny -= 10000;
delitem 985, 1;

// Refine
successrefitem EQP_HAND_R;

mes "[Blacksmith]";
mes "Refined successfully!";
specialeffect2 EF_REPAIRWEAPON;

close;
```

### 2. failedrefitem - Failed Refine (Break)

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: failedrefitem
//═══════════════════════════════════════════════════════════

failedrefitem <slot>;

// EFFECT:
// - REMOVES equipment from slot
// - Item is DESTROYED permanently
// - Does NOT reduce refine, BREAKS the item!

//═══════════════════════════════════════════════════════════
// ⚠️ VERY IMPORTANT: Use with care!
//═══════════════════════════════════════════════════════════

/*
VISUALIZATION:

BEFORE:                         AFTER:
┌──────────────┐                ┌──────────────┐
│ EQP_HAND_R   │  failedref →   │ EQP_HAND_R   │
│ Sword +8     │                │ (EMPTY)      │
└──────────────┘                └──────────────┘
                                     ↓
                                (Item lost
                                 forever!)
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE: Risky refine
//═══════════════════════════════════════════════════════════

mes "[Blacksmith]";
mes "Try refining from +7 to +8?";
mes " ";
mes "^FF0000WARNING: Can break!^000000";
mes "Chance: 60%";
next;

if (select("Yes:No") == 2) {
	close;
}

// Charge materials
Zeny -= 50000;
delitem 985, 1;

mes "[Blacksmith]";
mes "Refining...";
next;

// Roll dice
.@roll = rand(1, 100);

if (.@roll <= 60) {
	// SUCCESS!
	successrefitem EQP_HAND_R;
	
	mes "[Blacksmith]";
	mes "^00FF00SUCCESS!^000000";
	mes "Your weapon is +8!";
}
else {
	// FAILED! BROKE!
	.@item_name$ = getequipname(EQP_HAND_R);
	
	failedrefitem EQP_HAND_R;
	
	mes "[Blacksmith]";
	mes "^FF0000FAILED!^000000";
	mes " ";
	mes "Your " + .@item_name$ + " broke!";
	mes "I'm sorry...";
	
	// Log for admins
	logmes "Refine failed: " + .@item_name$ + " broke";
}

close;
```

### 3. downrefitem - Reduce Refine

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: downrefitem
//═══════════════════════════════════════════════════════════

downrefitem <slot>;

// EFFECT:
// - Reduces refine by -1
// - Minimum +0 (cannot go negative)
// - Does NOT remove item (unlike failedrefitem)

//═══════════════════════════════════════════════════════════
// WHEN TO USE:
//═══════════════════════════════════════════════════════════

// 1. "Safe refine" system that reduces instead of breaking
// 2. Death penalty on custom servers
// 3. Intentional "downgrade" system
// 4. Special events

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Intentional downgrade
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "I can reduce your weapon's refine.";
mes "Useful for adjustments.";
mes " ";
mes "Cost: 5,000z";
next;

if (select("Reduce:Cancel") == 2) {
	close;
}

.@current_refine = getequiprefinerycnt(EQP_HAND_R);

if (.@current_refine == 0) {
	mes "[NPC]";
	mes "Your weapon is already +0!";
	close;
}

// Charge
if (Zeny < 5000) {
	mes "[NPC]";
	mes "Insufficient Zeny!";
	close;
}

Zeny -= 5000;

// Reduce
downrefitem EQP_HAND_R;

mes "[NPC]";
mes "Refine reduced to +" + (.@current_refine - 1);

close;

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: "Safe" refine (reduces instead of breaking)
//═══════════════════════════════════════════════════════════

mes "[Safe Blacksmith]";
mes "Special refine:";
mes "If fails, reduces -1 instead of breaking!";
mes " ";
mes "Cost: 100,000z (more expensive)";
next;

if (select("Refine:Cancel") == 2) {
	close;
}

// Charge
Zeny -= 100000;
delitem 985, 1;

// Roll
.@roll = rand(1, 100);
.@chance = 60;

if (.@roll <= .@chance) {
	// SUCCESS!
	successrefitem EQP_HAND_R;
	mes "[Blacksmith]";
	mes "^00FF00Success!^000000";
}
else {
	// FAILED! But doesn't break!
	downrefitem EQP_HAND_R;
	
	mes "[Blacksmith]";
	mes "^FFD700Failed!^000000";
	mes "Refine was reduced by -1.";
	mes "But item is safe!";
}

close;
```

---

## 🧮 Chance and Cost Calculations

### Function: Calculate Success Rate

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: Calculate success chance based on level
//═══════════════════════════════════════════════════════════

function	script	F_CalculateRefineRate	{
	// getarg(0) = current refine
	// getarg(1) = weapon level (1-4)
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// SAFE ZONE (up to +7)
	// ═══════════════════════════════════════════════════
	
	if (.@current_refine < 7) {
		return 100;  // 100% success!
	}
	
	// ═══════════════════════════════════════════════════
	// DANGER ZONE (+7 onwards)
	// ═══════════════════════════════════════════════════
	
	.@steps_above_7 = .@current_refine - 7;  // How many levels above +7
	
	switch (.@weapon_level) {
	case 1:
		// Weapon Level 1
		// +7→+8: 60%, +8→+9: 40%, +9→+10: 20%
		.@base_rate = 60;
		.@decrease_per_step = 20;
		break;
		
	case 2:
		// Weapon Level 2
		// +7→+8: 40%, +8→+9: 20%, +9→+10: 20%
		.@base_rate = 40;
		.@decrease_per_step = 20;
		break;
		
	case 3:
	case 4:
		// Weapon Level 3/4
		// +7→+8: 20%, +8→+9: 20%, +9→+10: 10%
		.@base_rate = 20;
		.@decrease_per_step = 10;
		break;
		
	default:
		// Default (armors, etc)
		.@base_rate = 60;
		.@decrease_per_step = 20;
	}
	
	// Calculate final rate
	.@final_rate = .@base_rate - (.@steps_above_7 * .@decrease_per_step);
	
	// Ensure minimum 0%
	if (.@final_rate < 0) {
		.@final_rate = 0;
	}
	
	// Ensure maximum 100%
	if (.@final_rate > 100) {
		.@final_rate = 100;
	}
	
	return .@final_rate;
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

.@refine = 7;
.@weapon_lv = 1;
.@chance = callfunc("F_CalculateRefineRate", .@refine, .@weapon_lv);

mes "Chance from +7 → +8: " + .@chance + "%";
// Result: 60%
```

### Function: Calculate Refine Cost

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: Calculate progressive refine cost
//═══════════════════════════════════════════════════════════

function	script	F_CalculateRefineCost	{
	// getarg(0) = current refine
	// getarg(1) = weapon level
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// BASE COST
	// ═══════════════════════════════════════════════════
	
	// Formula: 2000 + (2^refine * 500)
	// This creates exponential progression:
	// +0→+1: 2,500z
	// +5→+6: 18,000z
	// +9→+10: 258,000z
	
	.@base_cost = 2000 + (pow(2, .@current_refine) * 500);
	
	// ═══════════════════════════════════════════════════
	// MULTIPLIER BY WEAPON LEVEL
	// ═══════════════════════════════════════════════════
	
	switch (.@weapon_level) {
	case 1:
		.@multiplier = 1.0;
		break;
	case 2:
		.@multiplier = 1.5;
		break;
	case 3:
		.@multiplier = 2.0;
		break;
	case 4:
		.@multiplier = 3.0;
		break;
	default:
		.@multiplier = 1.0;
	}
	
	.@final_cost = .@base_cost * .@multiplier;
	
	return .@final_cost;
}

//═══════════════════════════════════════════════════════════
// GENERATED COST TABLE
//═══════════════════════════════════════════════════════════

/*
WEAPON LEVEL 1:
+0→+1:     2,500z
+1→+2:     3,000z
+2→+3:     4,000z
+3→+4:     6,000z
+4→+5:    10,000z
+5→+6:    18,000z
+6→+7:    34,000z
+7→+8:    66,000z
+8→+9:   130,000z
+9→+10:  258,000z

WEAPON LEVEL 4:
+7→+8:   198,000z
+8→+9:   390,000z
+9→+10:  774,000z
*/
```

### Function: Determine Required Material

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: Determine which material is needed
//═══════════════════════════════════════════════════════════

function	script	F_GetRefineMaterial	{
	// getarg(0) = current refine
	// getarg(1) = weapon level
	// getarg(2) = is weapon? (1) or armor? (0)
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	.@is_weapon = getarg(2);
	
	// ═══════════════════════════════════════════════════
	// MATERIALS:
	// 985 = Elunium (weapons level 1-2, armors)
	// 984 = Oridecon (weapons level 3-4)
	// 1010 = Phracon (up to +7, optional)
	// 1011 = Emveretarcon (up to +7, optional)
	// ═══════════════════════════════════════════════════
	
	if (.@is_weapon) {
		// WEAPONS
		if (.@weapon_level >= 3) {
			$@refine_material_id = 984;      // Oridecon
			$@refine_material_name$ = "Oridecon";
			$@refine_material_amount = 1;
		}
		else {
			if (.@weapon_level == 2) {
				$@refine_material_id = 985;      // Elunium
				$@refine_material_name$ = "Elunium";
				$@refine_material_amount = 2;    // Level 2 uses 2x
			}
			else {
				$@refine_material_id = 985;      // Elunium
				$@refine_material_name$ = "Elunium";
				$@refine_material_amount = 1;
			}
		}
	}
	else {
		// ARMORS
		$@refine_material_id = 985;          // Elunium
		$@refine_material_name$ = "Elunium";
		$@refine_material_amount = 1;
	}
	
	return 1;
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

.@refine = 7;
.@wlv = 3;
.@is_weapon = 1;

callfunc("F_GetRefineMaterial", .@refine, .@wlv, .@is_weapon);

mes "Material: " + $@refine_material_name$;
mes "Quantity: " + $@refine_material_amount;
// Result: Oridecon x1
```

---

## 🎓 Complete Project: Realistic Refining System

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: COMPLETE REFINE SYSTEM
// Professional refining system with all features
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Master Refiner	4_M_REPAIR	{
	
	mes "[Master Refiner]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  MASTER REFINER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "I can refine your equipment!";
	mes "But be careful...";
	next;
	
	while(1) {
		mes "[Refiner]";
		mes "What do you need?";
		
		switch(select("Refine Equipment:View Success Rates:Safe Refine:Downgrade:Statistics:Exit")) {
		case 1:
			callsub(S_RefineEquipment);
			break;
		case 2:
			callsub(S_ShowRates);
			break;
		case 3:
			callsub(S_SafeRefine);
			break;
		case 4:
			callsub(S_Downgrade);
			break;
		case 5:
			callsub(S_Statistics);
			break;
		case 6:
			mes "[Refiner]";
			mes "Good luck on your adventures!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Refine Equipment
//═══════════════════════════════════════════════════════════

S_RefineEquipment:
	mes "[Refine]";
	mes "Which equipment to refine?";
	next;
	
	// ═══════════════════════════════════════════════════
	// STEP 1: Select Slot
	// ═══════════════════════════════════════════════════
	
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES;
	
	setarray .@names$[0],
		"Head",
		"Armor",
		"Weapon (Right)",
		"Weapon/Shield (Left)",
		"Mantle",
		"Shoes";
	
	// Build menu with equipped slots
	cleararray .@valid_slots[0], 0, 10;
	.@valid_count = 0;
	.@menu$ = "";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			.@name$ = getitemname(.@id);
			
			.@menu$ += .@names$[.@i] + " (+" + .@refine + " " + .@name$ + "):";
			.@valid_slots[.@valid_count] = .@slots[.@i];
			.@valid_count++;
		}
	}
	
	if (.@valid_count == 0) {
		mes "[Refiner]";
		mes "^FF0000You have nothing equipped!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@valid_count) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// STEP 2: Get Item Information
	// ═══════════════════════════════════════════════════
	
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = getitemname(.@item_id);
	.@current_refine = getequiprefinerycnt(.@target_slot);
	.@item_type = getiteminfo(.@item_id, 2);
	.@weapon_level = getiteminfo(.@item_id, 13);
	.@is_weapon = (.@item_type == IT_WEAPON) ? 1 : 0;
	
	// ═══════════════════════════════════════════════════
	// STEP 3: Check Limit
	// ═══════════════════════════════════════════════════
	
	if (.@current_refine >= 10) {
		mes "[Refiner]";
		mes "^FF0000This item is already +10!^000000";
		mes "I can't refine further.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// STEP 4: Calculate Chance and Cost
	// ═══════════════════════════════════════════════════
	
	.@success_rate = callfunc("F_CalculateRefineRate", .@current_refine, .@weapon_level);
	.@zeny_cost = callfunc("F_CalculateRefineCost", .@current_refine, .@weapon_level);
	
	// Determine material
	callfunc("F_GetRefineMaterial", .@current_refine, .@weapon_level, .@is_weapon);
	
	// ═══════════════════════════════════════════════════
	// STEP 5: Show Information
	// ═══════════════════════════════════════════════════
	
	mes "[Refine]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700Item:^000000";
	mes "+" + .@current_refine + " " + .@item_name$;
	mes " ";
	mes "^00FF00Cost:^000000";
	mes "• Zeny: " + .@zeny_cost + "z";
	mes "• " + $@refine_material_name$ + " x" + $@refine_material_amount;
	mes " ";
	mes "^FFD700Chance:^000000 " + .@success_rate + "%";
	
	if (.@current_refine >= 7) {
		mes " ";
		mes "^FF0000⚠ WARNING:^000000";
		mes "^FF0000On failure, equipment BREAKS!^000000";
	}
	
	next;
	
	// ═══════════════════════════════════════════════════
	// STEP 6: Confirmation
	// ═══════════════════════════════════════════════════
	
	mes "[Refiner]";
	mes "Confirm refine?";
	mes "+" + .@current_refine + " → +" + (.@current_refine + 1);
	
	if (select("^00FF00Confirm^000000:^FF0000Cancel^000000") == 2) {
		mes "Refine cancelled.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// STEP 7: Validations
	// ═══════════════════════════════════════════════════
	
	// Zeny
	if (Zeny < .@zeny_cost) {
		mes "[Refiner]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: " + .@zeny_cost + "z";
		mes "You have: " + Zeny + "z";
		next;
		return;
	}
	
	// Material
	if (countitem($@refine_material_id) < $@refine_material_amount) {
		mes "[Refiner]";
		mes "^FF0000Insufficient material!^000000";
		mes " ";
		mes "Required: " + $@refine_material_name$ + " x" + $@refine_material_amount;
		mes "You have: " + countitem($@refine_material_id);
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// STEP 8: Charge
	// ═══════════════════════════════════════════════════
	
	Zeny -= .@zeny_cost;
	delitem $@refine_material_id, $@refine_material_amount;
	
	// ═══════════════════════════════════════════════════
	// STEP 9: Refining Process
	// ═══════════════════════════════════════════════════
	
	mes "[Refiner]";
	mes "^FFD700*Intense hammering*^000000";
	mes "^FFD700*Sparks fly*^000000";
	mes "^FFD700*Intense heat*^000000";
	next;
	
	// Roll dice
	.@roll = rand(1, 100);
	
	// ═══════════════════════════════════════════════════
	// RESULT: SUCCESS
	// ═══════════════════════════════════════════════════
	
	if (.@roll <= .@success_rate) {
		successrefitem .@target_slot;
		
		mes "[Refiner]";
		mes "^00FF00╔══════════════════════════╗^000000";
		mes "^00FF00║      SUCCESS!            ║^000000";
		mes "^00FF00╚══════════════════════════╝^000000";
		mes " ";
		mes "Your equipment was refined!";
		mes " ";
		mes "^FFD700+" + (.@current_refine + 1) + " " + .@item_name$ + "^000000";
		
		specialeffect2 EF_REFINEOK;
		
		// Local announcement
		announce strcharinfo(0) + " refined +" + (.@current_refine + 1) + " " + .@item_name$ + "!", bc_self;
		
		// Global announcement for high refines
		if ((.@current_refine + 1) >= 9) {
			announce "[Refining] " + strcharinfo(0) + " refined +" + (.@current_refine + 1) + " " + .@item_name$ + "!", bc_all;
		}
		
		// Save statistic
		#refine_success_count++;
	}
	
	// ═══════════════════════════════════════════════════
	// RESULT: FAILURE
	// ═══════════════════════════════════════════════════
	
	else {
		// If +7 or more, BREAKS!
		if (.@current_refine >= 7) {
			failedrefitem .@target_slot;
			
			mes "[Refiner]";
			mes "^FF0000╔══════════════════════════╗^000000";
			mes "^FF0000║      FAILED!             ║^000000";
			mes "^FF0000╚══════════════════════════╝^000000";
			mes " ";
			mes "^FF0000Equipment BROKE!^000000";
			mes " ";
			mes "^777777" + .@item_name$ + " was destroyed...^000000";
			mes " ";
			mes "I'm sorry for your loss.";
			
			specialeffect2 EF_REFINEFAIL;
			
			// Log
			logmes "Refine failed: +" + .@current_refine + " " + .@item_name$ + " broke";
			
			// Statistic
			#refine_fail_count++;
			#refine_broken_count++;
		}
		// Up to +7, doesn't break
		else {
			mes "[Refiner]";
			mes "^FFD700╔══════════════════════════╗^000000";
			mes "^FFD700║      FAILED!             ║^000000";
			mes "^FFD700╚══════════════════════════╝^000000";
			mes " ";
			mes "Refine failed...";
			mes "But equipment is safe!";
			mes " ";
			mes "Try again!";
			
			// Statistic
			#refine_fail_count++;
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: View Rates
//═══════════════════════════════════════════════════════════

S_ShowRates:
	mes "[Rate Tables]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Weapon Level 1]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 to +7: 100% (safe)^000000";
	mes "+7 → +8: 60%";
	mes "+8 → +9: 40%";
	mes "+9 → +10: 20%";
	mes " ";
	mes "Material: Elunium";
	next;
	
	mes "[Weapon Level 2]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 to +7: 100% (safe)^000000";
	mes "+7 → +8: 40%";
	mes "+8 → +9: 20%";
	mes "+9 → +10: 20%";
	mes " ";
	mes "Material: Elunium x2";
	next;
	
	mes "[Weapon Level 3/4]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 to +7: 100% (safe)^000000";
	mes "+7 → +8: 20%";
	mes "+8 → +9: 20%";
	mes "+9 → +10: 10%";
	mes " ";
	mes "Material: Oridecon";
	next;
	
	mes "[IMPORTANT]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF0000⚠ From +7 onwards:^000000";
	mes "On failure, equipment";
	mes "will be DESTROYED!";
	mes " ";
	mes "Refine carefully!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Safe Refine (doesn't break, reduces)
//═══════════════════════════════════════════════════════════

S_SafeRefine:
	mes "[Safe Refine]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "This is a special method!";
	mes " ";
	mes "^00FF00If FAILS:^000000";
	mes "• Refine reduces -1";
	mes "• Equipment does NOT break";
	mes " ";
	mes "^FFD700Cost: 3x more expensive^000000";
	next;
	
	mes "[Safe Refine]";
	mes "Do you want to use this method?";
	
	if (select("Yes:No") == 2) {
		return;
	}
	
	mes "[Safe Refine]";
	mes "^777777(Implementation similar to normal refine)^000000";
	mes "^777777(Use downrefitem instead of failedrefitem)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Downgrade
//═══════════════════════════════════════════════════════════

S_Downgrade:
	mes "[Downgrade]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "I can reduce your equipment's";
	mes "refine by -1.";
	mes " ";
	mes "Useful for adjustments.";
	mes " ";
	mes "Cost: 10,000z";
	next;
	
	if (select("Reduce:Cancel") == 2) {
		return;
	}
	
	// Select slot (similar to refine)
	mes "[Downgrade]";
	mes "Which equipment?";
	// ... (similar implementation)
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Statistics
//═══════════════════════════════════════════════════════════

S_Statistics:
	mes "[Your Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total refines:";
	mes "• Successes: ^00FF00" + #refine_success_count + "^000000";
	mes "• Failures: ^FFD700" + #refine_fail_count + "^000000";
	mes "• Broken: ^FF0000" + #refine_broken_count + "^000000";
	mes " ";
	
	.@total = #refine_success_count + #refine_fail_count;
	
	if (.@total > 0) {
		.@success_rate = (#refine_success_count * 100) / .@total;
		mes "Success rate: " + .@success_rate + "%";
	}
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// AUXILIARY FUNCTIONS (include in functions.txt file)
//═══════════════════════════════════════════════════════════

// F_CalculateRefineRate (already defined above)
// F_CalculateRefineCost (already defined above)
// F_GetRefineMaterial (already defined above)
```

---

## 📚 Summary

You learned:

✅ **successrefitem** - Increases refine by +1  
✅ **failedrefitem** - BREAKS equipment (use with care!)  
✅ **downrefitem** - Reduces refine by -1  
✅ **Chance tables** - By weapon level and refine  
✅ **Calculations** - Chance, cost, materials  
✅ **Safe zone** - +0 to +7 (100%)  
✅ **Danger zone** - +7 to +10 (breaks on failure)  
✅ **Complete system** - Validations, feedback, statistics  

### Mastery Checklist

- [ ] Understand difference between successrefitem, failedrefitem and downrefitem?
- [ ] Know success rates for each weapon level?
- [ ] Always validate materials and Zeny BEFORE charging?
- [ ] Implement clear feedback (success/failure)?
- [ ] Use failedrefitem ONLY when appropriate (+7+)?
- [ ] Calculate progressive costs correctly?
- [ ] Maintain refining statistics?

### Common Errors

```javascript
// ❌ ERROR 1: Using failedrefitem before +7
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;  // BREAKS even at +3!
}

// ✅ CORRECT:
if (.@roll > .@chance) {
	if (.@current_refine >= 7) {
		failedrefitem EQP_HAND_R;  // Only breaks +7+
	}
	else {
		mes "Failed, but safe!";
	}
}

// ❌ ERROR 2: Not checking maximum refine
successrefitem EQP_HAND_R;  // What if already +10?

// ✅ CORRECT:
.@refine = getequiprefinerycnt(EQP_HAND_R);
if (.@refine < 10) {
	successrefitem EQP_HAND_R;
}

// ❌ ERROR 3: Charging AFTER failure
.@roll = rand(1, 100);
if (.@roll <= .@chance) {
	Zeny -= 10000;  // Only charges on success?!
	successrefitem EQP_HAND_R;
}

// ✅ CORRECT: ALWAYS charge (before trying)
Zeny -= 10000;
delitem 985, 1;

.@roll = rand(1, 100);
if (.@roll <= .@chance) {
	successrefitem EQP_HAND_R;
}
else {
	failedrefitem EQP_HAND_R;
}

// ❌ ERROR 4: Not saving name before breaking
.@roll = rand(1, 100);
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;
	.@name$ = getequipname(EQP_HAND_R);  // Empty! Item was removed!
	mes "Your " + .@name$ + " broke!";
}

// ✅ CORRECT: Save BEFORE
.@name$ = getequipname(EQP_HAND_R);
.@roll = rand(1, 100);
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;
	mes "Your " + .@name$ + " broke!";
}
```

---

**[→ Next Lesson: Consumables and Effects](lesson-07-consumables.md)**

[← Previous Lesson](lesson-05-equipment.md) | [Back to Module](README.md)
