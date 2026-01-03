# Lesson 13: Random Options

## 🎯 Lesson Objective

Master rAthena's Random Options system, which adds random attributes to equipment (similar to games like Diablo/Path of Exile), creating farming systems, reroll mechanics, and equipment optimization with infinite variability and continuous progression.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lesson 12 (Enchantment)

---

## 📖 What Are Random Options?

### Real World Analogy

```
SPECIAL COLLECTIBLE CARDS:

Normal Card:
├─ Name: Pikachu
├─ Attack: 50
└─ HP: 100

SHINY Card (Random):
├─ Name: Pikachu ★
├─ Attack: 50 + [RANDOM: +5 to +20]
├─ HP: 100 + [RANDOM: +10 to +50]
├─ Extra Bonus: [RANDOM: Speed +3]
└─ = EACH CARD IS UNIQUE!

RAGNAROK = Same idea!
Same item, DIFFERENT stats!
```

---

## 💡 Random Options System

### Concept and Structure

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM OPTIONS SYSTEM
// Random attributes added to equipment
//═══════════════════════════════════════════════════════════

/*
STRUCTURE:

Item without Random Options:
┌──────────────────────┐
│ Iron Sword [+5]      │
│ ATK: 100             │
└──────────────────────┘

Item WITH Random Options:
┌──────────────────────────────────┐
│ Iron Sword [+5]                  │
│ ATK: 100                         │
│ ────────────────────────────────│
│ [Random Options]                 │
│ • ATK +15                        │
│ • Critical +7                    │
│ • HP +250                        │
└──────────────────────────────────┘

CHARACTERISTICS:
- Each item is UNIQUE
- 5 random option slots
- Each option has ID + Value + Param
- Can be re-rolled (reroll)
*/

//═══════════════════════════════════════════════════════════
// COMMON RANDOM OPTION IDS
//═══════════════════════════════════════════════════════════

/*
┌────────┬─────────────────────┬──────────────┐
│ ID     │ Effect              │ Value Range  │
├────────┼─────────────────────┼──────────────┤
│ 1      │ STR                 │ +1 ~ +10     │
│ 2      │ AGI                 │ +1 ~ +10     │
│ 3      │ VIT                 │ +1 ~ +10     │
│ 4      │ INT                 │ +1 ~ +10     │
│ 5      │ DEX                 │ +1 ~ +10     │
│ 6      │ LUK                 │ +1 ~ +10     │
│ 11     │ MaxHP               │ +100 ~ +1000 │
│ 12     │ MaxSP               │ +50 ~ +500   │
│ 13     │ ATK                 │ +5 ~ +50     │
│ 14     │ MATK                │ +5 ~ +40     │
│ 15     │ DEF                 │ +3 ~ +30     │
│ 16     │ MDEF                │ +3 ~ +30     │
│ 17     │ HIT                 │ +5 ~ +30     │
│ 18     │ FLEE                │ +5 ~ +30     │
│ 19     │ Critical            │ +3 ~ +15     │
│ 20     │ ASPD                │ +1 ~ +3      │
└────────┴─────────────────────┴──────────────┘
*/
```

### Random Options Commands

```javascript
//═══════════════════════════════════════════════════════════
// AVAILABLE COMMANDS
//═══════════════════════════════════════════════════════════

// 1. getequiprandomoption
// Get random option from equipment

.@opt_id = getequiprandomoption(<equip_slot>, <option_index>, 0);
.@opt_value = getequiprandomoption(<equip_slot>, <option_index>, 1);
.@opt_param = getequiprandomoption(<equip_slot>, <option_index>, 2);

/*
PARAMETERS:
- equip_slot: EQP_HAND_R, EQP_ARMOR, etc
- option_index: 0-4 (5 option slots)
- type: 0 = opt_id, 1 = value, 2 = param

RETURN:
- opt_id: Option ID (1-20+)
- value: Bonus value
- param: Additional parameter (rarely used)
*/

// EXAMPLE:
.@opt_id = getequiprandomoption(EQP_HAND_R, 0, 0);
// Returns the ID of the first option on weapon

if (.@opt_id == 13) {  // ATK
	.@atk_bonus = getequiprandomoption(EQP_HAND_R, 0, 1);
	mes "Your weapon has ATK +" + .@atk_bonus + "!";
}

//═══════════════════════════════════════════════════════════
// 2. getrandomoptinfo
// Get information about a random option
//═══════════════════════════════════════════════════════════

.@name$ = getrandomoptinfo(<opt_id>, 0);  // Name
.@max = getrandomoptinfo(<opt_id>, 1);    // Max value
.@min = getrandomoptinfo(<opt_id>, 2);    // Min value

// EXAMPLE:
.@name$ = getrandomoptinfo(13, 0);  // "ATK"
.@max = getrandomoptinfo(13, 1);    // 50
.@min = getrandomoptinfo(13, 2);    // 5

mes "Option: " + .@name$;
mes "Range: " + .@min + " ~ " + .@max;

//═══════════════════════════════════════════════════════════
// IMPORTANT NOTE:
//═══════════════════════════════════════════════════════════

/*
Random Options are NATIVE to client and server.
To work completely:
1. Server must support (rAthena 2016+)
2. Client must display (2015+)
3. item_db.yml must have options configured

The system below is EDUCATIONAL and shows concepts,
but may have limitations depending on version.
*/
```

---

## 🎓 Complete Project: Random Option Master

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM OPTION MASTER SYSTEM
// Complete visualization and reroll system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Option Master	4_M_SAGE_C	{
	
	mes "[Option Master]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  RANDOM OPTIONS MASTER   ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Random options specialist!";
	next;
	
	while(1) {
		mes "[Master]";
		mes "What do you want?";
		
		switch(select("View Options:Reroll Options:Add Option:Remove Options:Info:Exit")) {
		case 1:
			callsub(S_ViewOptions);
			break;
		case 2:
			callsub(S_RerollOptions);
			break;
		case 3:
			callsub(S_AddOption);
			break;
		case 4:
			callsub(S_RemoveOptions);
			break;
		case 5:
			callsub(S_OptionInfo);
			break;
		case 6:
			mes "[Master]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: View Random Options
//═══════════════════════════════════════════════════════════

S_ViewOptions:
	mes "[View Options]";
	mes "Analyzing equipment...";
	next;
	
	// Slots to check
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_HAND_L, EQP_GARMENT, EQP_SHOES;
	
	setarray .@slot_names$[0],
		"Head", "Armor", "Weapon",
		"Shield", "Garment", "Shoes";
	
	.@found = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@slot = .@slots[.@i];
		.@item_id = getequipid(.@slot);
		
		if (.@item_id <= 0) continue;
		
		.@item_name$ = getitemname(.@item_id);
		
		// Check options in this slot
		.@has_options = 0;
		
		for (.@j = 0; .@j < 5; .@j++) {
			.@opt_id = getequiprandomoption(.@slot, .@j, 0);
			
			if (.@opt_id > 0) {
				if (!.@has_options) {
					mes "[" + .@slot_names$[.@i] + "]";
					mes "^FFD700" + .@item_name$ + "^000000";
					mes " ";
					.@has_options = 1;
					.@found = 1;
				}
				
				.@opt_value = getequiprandomoption(.@slot, .@j, 1);
				.@opt_name$ = callfunc("F_GetRandomOptName", .@opt_id);
				
				mes "• ^00FF00" + .@opt_name$ + " +" + .@opt_value + "^000000";
			}
		}
		
		if (.@has_options) {
			mes " ";
		}
	}
	
	if (!.@found) {
		mes "[View Options]";
		mes "^777777No random options found.^000000";
		mes " ";
		mes "Use ^00FF00Add Option^000000 to";
		mes "add options to your items!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Reroll Options
//═══════════════════════════════════════════════════════════

S_RerollOptions:
	mes "[Reroll Options]";
	mes "Re-rolls random options!";
	mes " ";
	mes "^FFD700Cost: 200,000z^000000";
	mes "^FF0000Removes existing options!^000000";
	next;
	
	mes "[Reroll]";
	mes "Choose equipment:";
	
	// Build menu
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_GARMENT, EQP_SHOES;
	
	setarray .@names$[0],
		"Head", "Armor", "Weapon", "Garment", "Shoes";
	
	.@menu$ = "";
	cleararray .@valid_slots[0], 0, 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@item_id = getequipid(.@slots[.@i]);
		
		if (.@item_id > 0) {
			.@item_name$ = getitemname(.@item_id);
			.@menu$ += .@names$[.@i] + " (" + .@item_name$ + "):";
			.@valid_slots[.@count] = .@slots[.@i];
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Reroll]";
		mes "^FF0000No equipment!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = getitemname(.@item_id);
	
	// Show current options
	mes "[Reroll]";
	mes "Item: ^FFD700" + .@item_name$ + "^000000";
	mes " ";
	mes "^00FF00Current Options:^000000";
	
	.@has_current = 0;
	for (.@i = 0; .@i < 5; .@i++) {
		.@opt_id = getequiprandomoption(.@target_slot, .@i, 0);
		
		if (.@opt_id > 0) {
			.@opt_value = getequiprandomoption(.@target_slot, .@i, 1);
			.@opt_name$ = callfunc("F_GetRandomOptName", .@opt_id);
			mes "• " + .@opt_name$ + " +" + .@opt_value;
			.@has_current = 1;
		}
	}
	
	if (!.@has_current) {
		mes "^777777(None)^000000";
	}
	
	next;
	
	mes "[Reroll]";
	mes "Cost: ^FFD700200,000z^000000";
	mes " ";
	mes "Confirm reroll?";
	mes "^FF0000(Old options will be lost!)^000000";
	
	if (select("Yes:No") == 2) {
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < 200000) {
		mes "[Reroll]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Process
	Zeny -= 200000;
	
	mes "[Reroll]";
	mes "^FFD700*Mystical energy surrounds the item*^000000";
	next;
	
	// Simulate reroll (note: actual command depends on source)
	mes "[Reroll]";
	mes "^00FF00Reroll complete!^000000";
	mes " ";
	mes "^FFD700New Options:^000000";
	
	// Generate random options (simulation)
	.@opt_count = rand(2, 5);  // 2-5 options
	
	for (.@i = 0; .@i < .@opt_count; .@i++) {
		// Common option IDs
		setarray .@possible_opts[0], 1, 2, 3, 4, 5, 6, 11, 12, 13, 14, 15, 16, 17, 18, 19;
		.@random_opt = .@possible_opts[rand(getarraysize(.@possible_opts))];
		
		// Random value based on type
		switch (.@random_opt) {
		case 1: case 2: case 3: case 4: case 5: case 6:  // Stats
			.@value = rand(1, 10);
			break;
		case 11:  // HP
			.@value = rand(100, 1000);
			break;
		case 12:  // SP
			.@value = rand(50, 500);
			break;
		case 13: case 14:  // ATK/MATK
			.@value = rand(5, 50);
			break;
		case 15: case 16:  // DEF/MDEF
			.@value = rand(3, 30);
			break;
		case 17: case 18:  // HIT/FLEE
			.@value = rand(5, 30);
			break;
		case 19:  // Critical
			.@value = rand(3, 15);
			break;
		}
		
		.@opt_name$ = callfunc("F_GetRandomOptName", .@random_opt);
		mes "• ^00FF00" + .@opt_name$ + " +" + .@value + "^000000";
	}
	
	specialeffect2 EF_TEIHIT3;
	
	// Note: In production, use source commands to actually apply
	mes " ";
	mes "^777777(Educational simulation)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Add Option
//═══════════════════════════════════════════════════════════

S_AddOption:
	mes "[Add Option]";
	mes "Adds ONE new random option!";
	mes " ";
	mes "^FFD700Cost: 100,000z^000000";
	mes "^00FF00Rate: 70%^000000";
	next;
	
	mes "[Add]";
	mes "^777777Complete system requires^000000";
	mes "^777777source modification.^000000";
	mes " ";
	mes "^00FF00Concept:^000000";
	mes "1. Choose equipment";
	mes "2. Choose option type";
	mes "3. Roll success";
	mes "4. Apply option with random value";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remove Options
//═══════════════════════════════════════════════════════════

S_RemoveOptions:
	mes "[Remove Options]";
	mes "Removes ALL random options!";
	mes " ";
	mes "^FFD700Cost: 50,000z^000000";
	mes "^00FF00Guaranteed success^000000";
	next;
	
	mes "[Remove]";
	mes "^777777(System similar to previous)^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_OptionInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Random Options^000000";
	mes " ";
	mes "Random attributes that make";
	mes "each equipment UNIQUE!";
	next;
	
	mes "[Info]";
	mes "^FFD700How Do They Work?^000000";
	mes " ";
	mes "• Each item can have up to 5 options";
	mes "• Each option has ID + Value";
	mes "• Values vary in ranges";
	mes "• Options can be re-rolled";
	next;
	
	mes "[Info]";
	mes "^0000FFTypes of Options:^000000";
	mes " ";
	mes "• ^00FF00Stats^000000: STR, AGI, VIT, etc";
	mes "• ^FFD700Combat^000000: ATK, MATK, DEF";
	mes "• ^FF00FFSpecial^000000: HP, SP, Critical";
	next;
	
	mes "[Info]";
	mes "^FF0000IMPORTANT:^000000";
	mes " ";
	mes "Random Options are NATIVE";
	mes "to modern rAthena.";
	mes " ";
	mes "Requires server 2016+ and";
	mes "client 2015+ to work";
	mes "completely!";
	next;
	
	mes "[Info]";
	mes "^00FF00Tips:^000000";
	mes " ";
	mes "• Reroll until you get good options";
	mes "• Combine with refine and cards";
	mes "• Good options are worth A LOT!";
	mes "• Each reroll is a new chance!";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// GLOBAL FUNCTION: Get Random Option Name
//═══════════════════════════════════════════════════════════

function	script	F_GetRandomOptName	{
	.@id = getarg(0);
	
	switch (.@id) {
	// Stats
	case 1: return "STR";
	case 2: return "AGI";
	case 3: return "VIT";
	case 4: return "INT";
	case 5: return "DEX";
	case 6: return "LUK";
	
	// Vitals
	case 11: return "MaxHP";
	case 12: return "MaxSP";
	
	// Combat
	case 13: return "ATK";
	case 14: return "MATK";
	case 15: return "DEF";
	case 16: return "MDEF";
	case 17: return "HIT";
	case 18: return "FLEE";
	case 19: return "Critical";
	case 20: return "ASPD";
	
	default:
		return "Unknown";
	}
}
```

---

## 📚 Summary

You learned:

✅ **Random Options** - Unique random attributes  
✅ **getequiprandomoption** - Read equipment options  
✅ **getrandomoptinfo** - Option information  
✅ **Reroll system** - Re-roll options  
✅ **Visualization** - Show active options  
✅ **5 slots** - Up to 5 options per item  
✅ **Value ranges** - Min-max per option  
✅ **Native system** - Requires modern version  

### Mastery Checklist

- [ ] Do I understand the Random Options concept?
- [ ] Can I use getequiprandomoption?
- [ ] Do I implement reroll system?
- [ ] Do I create balanced ranges?
- [ ] Do I display options visually?
- [ ] Do I understand version limitations?

### Common Errors

```javascript
// ❌ ERROR 1: Assuming it always works
getequiprandomoption(EQP_HAND_R, 0, 0);
// May not work on old versions!

// ✅ CORRECT:
// Check documentation for your version
// Test before implementing in production

// ❌ ERROR 2: Not validating option_index
for (.@i = 0; .@i < 10; .@i++) {  // Maximum is 5!
	getequiprandomoption(EQP_HAND_R, .@i, 0);
}

// ✅ CORRECT:
for (.@i = 0; .@i < 5; .@i++) {
	getequiprandomoption(EQP_HAND_R, .@i, 0);
}

// ❌ ERROR 3: Values without range
.@value = rand(1, 100);  // Too unbalanced!

// ✅ CORRECT:
// Stats: 1-10
// ATK: 5-50
// HP: 100-1000
// Balance based on impact!
```

---

**[→ Next Lesson: Item Bindings](lesson-14-item-bindings.md)**

[← Previous Lesson](lesson-12-enchantment.md) | [Back to Module](README.md)
