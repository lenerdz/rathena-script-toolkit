# Lesson 12: Enchantment and Upgrade System

## 🎯 Lesson Objective

Create complex enchantment systems that add special attributes to equipment, implementing risk/reward mechanics, multiple enchantment types, slot system, power progression and adequate visual feedback to create exciting upgrade experiences.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lesson 11 (Shops)

---

## 📖 What Is Enchantment?

### Real World Analogy

```
JEWELER CUSTOMIZING JEWELRY:

1. You have a JEWEL (equipment)
2. Choose GEM (enchantment)
3. Jeweler tries to SET (apply)
4. Can FAIL (break the jewel)
5. If SUCCESS (jewel with gem!)

RAGNAROK = Same idea!
├─ Base equipment
├─ Choose enchantment
├─ Try to apply
├─ Risk of destruction
└─ Reward: extra attributes
```

---

## 💡 Enchantment Concepts

### Types of Enchantments

```javascript
//═══════════════════════════════════════════════════════════
// ENCHANTMENT TYPES
//═══════════════════════════════════════════════════════════

/*
CATEGORIES:

1. BASE ATTRIBUTES
   ├─ STR +1, +2, +3
   ├─ AGI +1, +2, +3
   ├─ VIT +1, +2, +3
   ├─ INT +1, +2, +3
   ├─ DEX +1, +2, +3
   └─ LUK +1, +2, +3

2. COMBAT STATS
   ├─ ATK +5, +10, +15
   ├─ MATK +5, +10, +15
   ├─ DEF +5, +10, +15
   ├─ MDEF +5, +10, +15
   ├─ HIT +5, +10
   └─ FLEE +5, +10

3. RESISTANCES
   ├─ Fire Resistance
   ├─ Water Resistance
   ├─ Earth Resistance
   ├─ Wind Resistance
   └─ Poison Resistance

4. SPECIAL
   ├─ HP +100, +200, +300
   ├─ SP +50, +100, +150
   ├─ HP Regeneration
   ├─ SP Regeneration
   └─ Critical +5, +10

VISUALIZATION:

Normal Item:     Enchanted Item:
┌──────────┐     ┌──────────────────┐
│ Sword    │     │ Sword            │
│ ATK: 100 │     │ ATK: 100         │
│          │ →   │ [STR +3]         │
│          │     │ [ATK +10]        │
└──────────┘     └──────────────────┘
*/
```

### Slot System

```javascript
//═══════════════════════════════════════════════════════════
// SLOT SYSTEM
// Equipment can have multiple enchantments
//═══════════════════════════════════════════════════════════

/*
STRUCTURE:

Equipment with 3 enchantment slots:

┌──────────────────────────────────┐
│ Iron Sword [+5]                  │
├──────────────────────────────────┤
│ Slot 1: [STR +2]                 │
│ Slot 2: [ATK +10]                │
│ Slot 3: [Empty]                  │
└──────────────────────────────────┘

MECHANICS:
- Each slot can have 1 enchantment
- Slots are filled in order
- Failure can:
  └─ Destroy entire item OR
  └─ Only reset current slot
*/

//═══════════════════════════════════════════════════════════
// STORAGE: Using Variables
//═══════════════════════════════════════════════════════════

// For each equipment, save:
// #enchant_[item_id]_[slot_equip]_slot1
// #enchant_[item_id]_[slot_equip]_slot2
// #enchant_[item_id]_[slot_equip]_slot3

// Example: Iron Sword (1201) in right hand (EQP_HAND_R = 2)
#enchant_1201_2_slot1 = 1;  // STR +1
#enchant_1201_2_slot2 = 5;  // ATK +10
#enchant_1201_2_slot3 = 0;  // Empty

// Enchantment IDs:
// 1-6   = STR/AGI/VIT/INT/DEX/LUK +1
// 11-16 = STR/AGI/VIT/INT/DEX/LUK +2
// 21-26 = STR/AGI/VIT/INT/DEX/LUK +3
// 31-36 = ATK/MATK/DEF/MDEF/HIT/FLEE +5
// 41-46 = ATK/MATK/DEF/MDEF/HIT/FLEE +10
// etc...
```

---

## 🎓 Complete Project: Master Enchanter

```javascript
//═══════════════════════════════════════════════════════════
// MASTER ENCHANTER SYSTEM
// Complete system with multiple slots and types
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Master Enchanter	4_M_SAGE_C	{
	
	mes "[Master Enchanter]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  ENCHANTMENT WORKSHOP    ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "I can add special powers";
	mes "to your equipment!";
	next;
	
	while(1) {
		mes "[Enchanter]";
		mes "What do you want?";
		
		switch(select("Enchant Equipment:View Enchantments:Remove Enchantment:Reset Item:Info:Exit")) {
		case 1:
			callsub(S_EnchantMenu);
			break;
		case 2:
			callsub(S_ViewEnchants);
			break;
		case 3:
			callsub(S_RemoveEnchant);
			break;
		case 4:
			callsub(S_ResetItem);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Enchanter]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Enchantment Menu
//═══════════════════════════════════════════════════════════

S_EnchantMenu:
	mes "[Enchant]";
	mes "Choose equipment slot:";
	
	// Slots that can be enchanted
	setarray .@slots[0],
		EQP_HEAD_TOP,    // 256
		EQP_ARMOR,       // 16
		EQP_HAND_R,      // 2
		EQP_GARMENT,     // 4
		EQP_SHOES;       // 64
	
	setarray .@names$[0],
		"Head",
		"Armor",
		"Weapon",
		"Garment",
		"Shoes";
	
	// Build menu with current equipment
	.@menu$ = "";
	cleararray .@valid_slots[0], 0, 10;
	cleararray .@valid_names$[0], "", 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@equip_id = getequipid(.@slots[.@i]);
		
		if (.@equip_id > 0) {
			.@equip_name$ = getitemname(.@equip_id);
			.@menu$ += .@names$[.@i] + " (" + .@equip_name$ + "):";
			.@valid_slots[.@count] = .@slots[.@i];
			.@valid_names$[.@count] = .@equip_name$;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Enchant]";
		mes "^FF0000You have nothing equipped!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	// Selected item
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = .@valid_names$[.@choice];
	
	// Process enchantment
	callsub(S_ProcessEnchant, .@target_slot, .@item_id, .@item_name$);
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Process Enchantment
//═══════════════════════════════════════════════════════════

S_ProcessEnchant:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@item_name$ = getarg(2);
	
	mes "[Enchant]";
	mes "Item: ^00FF00" + .@item_name$ + "^000000";
	mes " ";
	
	// Check current enchantments
	.@enchant1 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot1");
	.@enchant2 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot2");
	.@enchant3 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot3");
	
	// Show slots
	mes "^FFD700Slots:^000000";
	
	if (.@enchant1 > 0) {
		.@name1$ = callfunc("F_GetEnchantName", .@enchant1);
		mes "• Slot 1: ^00FF00" + .@name1$ + "^000000";
	}
	else {
		mes "• Slot 1: ^777777[Empty]^000000";
	}
	
	if (.@enchant2 > 0) {
		.@name2$ = callfunc("F_GetEnchantName", .@enchant2);
		mes "• Slot 2: ^00FF00" + .@name2$ + "^000000";
	}
	else {
		mes "• Slot 2: ^777777[Empty]^000000";
	}
	
	if (.@enchant3 > 0) {
		.@name3$ = callfunc("F_GetEnchantName", .@enchant3);
		mes "• Slot 3: ^00FF00" + .@name3$ + "^000000";
	}
	else {
		mes "• Slot 3: ^777777[Empty]^000000";
	}
	
	next;
	
	// Determine next empty slot
	.@next_slot = 0;
	
	if (.@enchant1 == 0) {
		.@next_slot = 1;
	}
	else if (.@enchant2 == 0) {
		.@next_slot = 2;
	}
	else if (.@enchant3 == 0) {
		.@next_slot = 3;
	}
	
	if (.@next_slot == 0) {
		mes "[Enchant]";
		mes "^FF0000All slots are full!^000000";
		mes " ";
		mes "Use ^00FF00Remove Enchantment^000000 first.";
		return;
	}
	
	mes "[Enchant]";
	mes "Enchanting ^FFD700Slot " + .@next_slot + "^000000";
	mes " ";
	mes "Choose type:";
	
	switch(select("Attributes (+STR/AGI/etc):Combat Stats (+ATK/DEF/etc):Special (+HP/SP/etc):Random:Cancel")) {
	case 1:
		callsub(S_EnchantAttributes, .@slot, .@item_id, .@next_slot);
		break;
	case 2:
		callsub(S_EnchantCombat, .@slot, .@item_id, .@next_slot);
		break;
	case 3:
		callsub(S_EnchantSpecial, .@slot, .@item_id, .@next_slot);
		break;
	case 4:
		callsub(S_EnchantRandom, .@slot, .@item_id, .@next_slot);
		break;
	case 5:
		return;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Attributes
//═══════════════════════════════════════════════════════════

S_EnchantAttributes:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Attributes]";
	mes "Choose attribute:";
	
	switch(select("STR +1:AGI +1:VIT +1:INT +1:DEX +1:LUK +1:STR +2:AGI +2:Cancel")) {
	case 1:
		.@enchant_id = 1;
		.@enchant_name$ = "STR +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 2:
		.@enchant_id = 2;
		.@enchant_name$ = "AGI +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 3:
		.@enchant_id = 3;
		.@enchant_name$ = "VIT +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 4:
		.@enchant_id = 4;
		.@enchant_name$ = "INT +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 5:
		.@enchant_id = 5;
		.@enchant_name$ = "DEX +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 6:
		.@enchant_id = 6;
		.@enchant_name$ = "LUK +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 7:
		.@enchant_id = 11;
		.@enchant_name$ = "STR +2";
		.@cost = 100000;
		.@success_rate = 60;
		break;
	case 8:
		.@enchant_id = 12;
		.@enchant_name$ = "AGI +2";
		.@cost = 100000;
		.@success_rate = 60;
		break;
	case 9:
		return;
	}
	
	// Apply enchantment
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Combat Stats
//═══════════════════════════════════════════════════════════

S_EnchantCombat:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Combat Stats]";
	mes "Choose enchantment:";
	
	switch(select("ATK +10:MATK +10:DEF +10:MDEF +10:HIT +5:FLEE +5:Cancel")) {
	case 1:
		.@enchant_id = 31;
		.@enchant_name$ = "ATK +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 2:
		.@enchant_id = 32;
		.@enchant_name$ = "MATK +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 3:
		.@enchant_id = 33;
		.@enchant_name$ = "DEF +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 4:
		.@enchant_id = 34;
		.@enchant_name$ = "MDEF +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 5:
		.@enchant_id = 35;
		.@enchant_name$ = "HIT +5";
		.@cost = 60000;
		.@success_rate = 75;
		break;
	case 6:
		.@enchant_id = 36;
		.@enchant_name$ = "FLEE +5";
		.@cost = 60000;
		.@success_rate = 75;
		break;
	case 7:
		return;
	}
	
	// Apply
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Special
//═══════════════════════════════════════════════════════════

S_EnchantSpecial:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Special Enchantments]";
	mes "Choose enchantment:";
	
	switch(select("HP +100:SP +50:Regen HP:Regen SP:Critical +5:Cancel")) {
	case 1:
		.@enchant_id = 51;
		.@enchant_name$ = "HP +100";
		.@cost = 80000;
		.@success_rate = 65;
		break;
	case 2:
		.@enchant_id = 52;
		.@enchant_name$ = "SP +50";
		.@cost = 80000;
		.@success_rate = 65;
		break;
	case 3:
		.@enchant_id = 53;
		.@enchant_name$ = "Regen HP";
		.@cost = 100000;
		.@success_rate = 50;
		break;
	case 4:
		.@enchant_id = 54;
		.@enchant_name$ = "Regen SP";
		.@cost = 100000;
		.@success_rate = 50;
		break;
	case 5:
		.@enchant_id = 55;
		.@enchant_name$ = "Critical +5";
		.@cost = 90000;
		.@success_rate = 60;
		break;
	case 6:
		return;
	}
	
	// Apply
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Random
//═══════════════════════════════════════════════════════════

S_EnchantRandom:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Random Enchantment]";
	mes "^FFD700Draws a random enchantment!^000000";
	mes " ";
	mes "Cost: ^FFD70030,000z^000000";
	mes "Rate: ^00FF0050%^000000";
	mes " ";
	mes "^FF0000RISK: Can destroy the item!^000000";
	next;
	
	if (select("Try:Cancel") == 2) {
		return;
	}
	
	// Choose random
	setarray .@enchant_ids[0], 1, 2, 3, 4, 5, 6, 31, 32, 33, 34, 51, 52;
	.@enchant_id = .@enchant_ids[rand(getarraysize(.@enchant_ids))];
	.@enchant_name$ = callfunc("F_GetEnchantName", .@enchant_id);
	
	// Apply
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, 30000, 50);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Apply Enchantment (CORE)
//═══════════════════════════════════════════════════════════

S_ApplyEnchant:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	.@enchant_id = getarg(3);
	.@enchant_name$ = getarg(4);
	.@cost = getarg(5);
	.@success_rate = getarg(6);
	
	mes "[Confirm]";
	mes "Enchantment: ^FFD700" + .@enchant_name$ + "^000000";
	mes "Slot: " + .@target_slot;
	mes "Cost: ^FFD700" + .@cost + "z^000000";
	mes "Success rate: ^00FF00" + .@success_rate + "%^000000";
	mes " ";
	mes "^FF0000WARNING: Failure destroys the item!^000000";
	next;
	
	mes "[Confirm]";
	mes "Confirm enchantment?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		return;
	}
	
	// Validations
	if (Zeny < .@cost) {
		mes "[Enchanter]";
		mes "^FF0000Insufficient Zeny!^000000";
		return;
	}
	
	// Charge
	Zeny -= .@cost;
	
	mes "[Enchanter]";
	mes "^FFD700*Magical energy surrounds the item*^000000";
	mes "^FFD700*Ancient power flows...*^000000";
	next;
	
	// Roll success
	.@roll = rand(1, 100);
	
	if (.@roll <= .@success_rate) {
		// ═══════════════════════════
		// SUCCESS!
		// ═══════════════════════════
		
		mes "[Enchanter]";
		mes "^00FF00✦ ENCHANTMENT SUCCESSFUL! ✦^000000";
		mes " ";
		mes "The item now has:";
		mes "^FFD700" + .@enchant_name$ + "^000000";
		
		specialeffect2 EF_ANGEL;
		specialeffect2 EF_BLESSING;
		
		// Save enchantment
		.@var$ = "#enchant_" + .@item_id + "_" + .@slot + "_slot" + .@target_slot;
		setd .@var$, .@enchant_id;
		
		// Statistics
		#enchant_success_count++;
		#enchant_total_spent += .@cost;
		
		announce strcharinfo(0) + " enchanted " + getitemname(.@item_id) + " with " + .@enchant_name$ + "!", bc_self;
		
	}
	else {
		// ═══════════════════════════
		// FAILED!
		// ═══════════════════════════
		
		mes "[Enchanter]";
		mes "^FF0000✦ ENCHANTMENT FAILED! ✦^000000";
		mes " ";
		mes "^FF0000The item was destroyed!^000000";
		
		specialeffect2 EF_SUI_EXPLOSION;
		
		// Unequip
		unequip .@slot;
		
		// Remove item
		delitem .@item_id, 1;
		
		// Clear saved enchantments
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot1", 0;
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot2", 0;
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot3", 0;
		
		// Statistics
		#enchant_fail_count++;
		#enchant_total_spent += .@cost;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: View Enchantments
//═══════════════════════════════════════════════════════════

S_ViewEnchants:
	mes "[Active Enchantments]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	// Check all slots
	setarray .@check_slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_GARMENT, EQP_SHOES;
	
	setarray .@slot_names$[0],
		"Head", "Armor", "Weapon", "Garment", "Shoes";
	
	for (.@i = 0; .@i < getarraysize(.@check_slots); .@i++) {
		.@slot = .@check_slots[.@i];
		.@item_id = getequipid(.@slot);
		
		if (.@item_id > 0) {
			// Check enchantments
			.@e1 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot1");
			.@e2 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot2");
			.@e3 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot3");
			
			if (.@e1 > 0 || .@e2 > 0 || .@e3 > 0) {
				.@item_name$ = getitemname(.@item_id);
				
				mes "^FFD700" + .@slot_names$[.@i] + ":^000000 " + .@item_name$;
				
				if (.@e1 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e1);
					mes "  • " + .@name$;
				}
				
				if (.@e2 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e2);
					mes "  • " + .@name$;
				}
				
				if (.@e3 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e3);
					mes "  • " + .@name$;
				}
				
				mes " ";
				.@found = 1;
			}
		}
	}
	
	if (!.@found) {
		mes "^777777No active enchantments.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remove Enchantment
//═══════════════════════════════════════════════════════════

S_RemoveEnchant:
	mes "[Remove Enchantment]";
	mes "Removes ONE specific enchantment.";
	mes " ";
	mes "Cost: ^FFD70010,000z^000000";
	mes "^00FF00Guaranteed success!^000000";
	next;
	
	mes "[Remove]";
	mes "^777777(System similar to enchanting)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Reset Item
//═══════════════════════════════════════════════════════════

S_ResetItem:
	mes "[Reset Item]";
	mes "Removes ALL enchantments.";
	mes " ";
	mes "Cost: ^FFD70020,000z^000000";
	mes "^00FF00Guaranteed success!^000000";
	next;
	
	mes "[Reset]";
	mes "^777777(System similar to enchanting)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Enchantment System^000000";
	mes " ";
	mes "Adds special powers";
	mes "to your equipment!";
	next;
	
	mes "[Info]";
	mes "^FFD700Slots:^000000";
	mes "Each item has 3 slots.";
	mes "Fill in order (1 → 2 → 3).";
	next;
	
	mes "[Info]";
	mes "^0000FFSuccess Rates:^000000";
	mes "• Attributes +1: 80%";
	mes "• Attributes +2: 60%";
	mes "• Combat Stats: 70%";
	mes "• Special: 50-65%";
	mes "• Random: 50%";
	next;
	
	mes "[Info]";
	mes "^FF0000IMPORTANT:^000000";
	mes "Failure DESTROYS the item!";
	mes "Enchant carefully!";
	next;
	
	mes "[Info]";
	mes "^00FF00Statistics:^000000";
	mes "• Successes: " + #enchant_success_count;
	mes "• Failures: " + #enchant_fail_count;
	mes "• Total spent: " + #enchant_total_spent + "z";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// GLOBAL FUNCTION: Get Enchantment Name
//═══════════════════════════════════════════════════════════

function	script	F_GetEnchantName	{
	.@id = getarg(0);
	
	// Attributes +1
	if (.@id >= 1 && .@id <= 6) {
		setarray .@names$[0], "", "STR +1", "AGI +1", "VIT +1", "INT +1", "DEX +1", "LUK +1";
		return .@names$[.@id];
	}
	
	// Attributes +2
	if (.@id >= 11 && .@id <= 16) {
		setarray .@names$[0], "", "STR +2", "AGI +2", "VIT +2", "INT +2", "DEX +2", "LUK +2";
		return .@names$[.@id - 10];
	}
	
	// Combat Stats
	if (.@id >= 31 && .@id <= 36) {
		setarray .@names$[0], "", "ATK +10", "MATK +10", "DEF +10", "MDEF +10", "HIT +5", "FLEE +5";
		return .@names$[.@id - 30];
	}
	
	// Special
	if (.@id >= 51 && .@id <= 55) {
		setarray .@names$[0], "", "HP +100", "SP +50", "Regen HP", "Regen SP", "Critical +5";
		return .@names$[.@id - 50];
	}
	
	return "Unknown";
}
```

---

## 📚 Summary

You learned:

✅ **Enchantment system** - Multiple types  
✅ **Slots** - 3 enchantments per item  
✅ **Success rate** - Risk vs reward  
✅ **Storage** - Variables per item/slot  
✅ **Categories** - Attributes, Combat, Special  
✅ **Visual feedback** - Success/failure effects  
✅ **Statistics** - Attempt tracking  
✅ **Destruction** - Failure removes item  

### Mastery Checklist

- [ ] Do I understand the slot system?
- [ ] Can I balance success rates?
- [ ] Do I use variables to save enchantments?
- [ ] Do I implement adequate feedback?
- [ ] Do I create multiple categories?
- [ ] Do I validate costs correctly?

---

**[→ Next Lesson: Random Options](lesson-13-random-options.md)**

[← Previous Lesson](lesson-11-shops.md) | [Back to Module](README.md)
