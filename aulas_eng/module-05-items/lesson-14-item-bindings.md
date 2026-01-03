# Lesson 14: Item Bindings (Bound Items)

## 🎯 Lesson Objective

Completely master rAthena's bound items system, implementing protections against exploits, permanent reward systems, and mechanics that control the server economy, creating special items that cannot be traded or transferred.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lesson 13 (Random Options)

---

## 📖 What Are Bound Items?

### Real World Analogy

```
PERSONALIZED ITEMS:

Normal Item (Watch):
├─ Bought at store
├─ Can sell
├─ Can give as gift
└─ Transferable

Bound Item (Engraved Trophy):
├─ "To John - Champion 2024"
├─ CANNOT sell
├─ CANNOT give to others
└─ PERSONAL/NON-TRANSFERABLE

RAGNAROK = Same idea!
Bound items = Personal rewards
```

---

## 💡 Binding Types

### Binding System

```javascript
//═══════════════════════════════════════════════════════════
// BOUND TYPES (Binding Types)
//═══════════════════════════════════════════════════════════

/*
AVAILABLE TYPES:

┌──────────────────┬─────────────────────────────────────┐
│ BOUND_NONE   (0) │ No binding (normal item)            │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_ACCOUNT(1) │ Bound to ACCOUNT                    │
│                  │ └─ Shareable between chars          │
│                  │    of same account                  │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_GUILD  (2) │ Bound to GUILD                      │
│                  │ └─ Only guild members               │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_PARTY  (3) │ Bound to PARTY                      │
│                  │ └─ Only party members               │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_CHAR   (4) │ Bound to CHARACTER                  │
│                  │ └─ ONLY this char                   │
└──────────────────┴─────────────────────────────────────┘

RESTRICTIONS:

BOUND_ACCOUNT:
├─ ✓ Can use on other chars in account
├─ ✗ Cannot trade with other players
├─ ✗ Cannot sell in shops
└─ ✓ Can store in Kafra Storage

BOUND_GUILD:
├─ ✓ Guild members can use
├─ ✗ Leave guild = lose item
└─ ✓ Can store in Guild Storage

BOUND_PARTY:
├─ ✓ Party members can use
├─ ✗ Leave party = lose item
└─ ✗ Cannot store in storage

BOUND_CHAR:
├─ ✓ ONLY this character
├─ ✗ Never transferable
├─ ✗ Cannot store in storage
└─ ✗ Delete char = item lost

VISUALIZATION:

┌────────────────────────────────────────────┐
│ [Account Bound]                            │
│ Char 1 ←──────→ Char 2 ←──────→ Char 3   │
│     ✓              ✓              ✓       │
│                                            │
│ [Char Bound]                               │
│ Char 1           Char 2           Char 3   │
│     ✓              ✗              ✗       │
└────────────────────────────────────────────┘
*/
```

### Binding Commands

```javascript
//═══════════════════════════════════════════════════════════
// MAIN COMMANDS
//═══════════════════════════════════════════════════════════

// 1. getitembound
// Give item ALREADY bound

getitembound <item_id>, <amount>, <bound_type>;

// EXAMPLES:

getitembound 501, 10, BOUND_CHAR;
// 10x Red Potion bound to character

getitembound 1201, 1, BOUND_ACCOUNT;
// 1x Knife bound to account

getitembound 2301, 1, BOUND_GUILD;
// 1x Cotton Shirt bound to guild

/*
WHEN TO USE:
- Event rewards
- Quest items
- Special prizes
- Cash shop items
- Anti-farm measures
*/

//═══════════════════════════════════════════════════════════
// 2. countbound
// Count bound items in inventory
//═══════════════════════════════════════════════════════════

.@count = countbound(<bound_type>);

// EXAMPLES:

.@account_bounds = countbound(BOUND_ACCOUNT);
mes "Account-bound items: " + .@account_bounds;

.@char_bounds = countbound(BOUND_CHAR);
mes "Char-bound items: " + .@char_bounds;

.@guild_bounds = countbound(BOUND_GUILD);
mes "Guild-bound items: " + .@guild_bounds;

//═══════════════════════════════════════════════════════════
// 3. @inventorylist_bound
// Array containing bound type of each item
//═══════════════════════════════════════════════════════════

getinventorylist;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	if (@inventorylist_bound[.@i] > 0) {
		.@name$ = getitemname(@inventorylist_id[.@i]);
		
		switch (@inventorylist_bound[.@i]) {
		case BOUND_ACCOUNT:
			mes .@name$ + " ^777777[Account]^000000";
			break;
		case BOUND_GUILD:
			mes .@name$ + " ^FFD700[Guild]^000000";
			break;
		case BOUND_PARTY:
			mes .@name$ + " ^00FF00[Party]^000000";
			break;
		case BOUND_CHAR:
			mes .@name$ + " ^FF0000[Char]^000000";
			break;
		}
	}
}
```

---

## 🎓 Complete Project: Bound Manager System

```javascript
//═══════════════════════════════════════════════════════════
// BOUND MANAGER SYSTEM
// Complete bound items management system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Binding Manager	4_M_MANAGER	{
	
	mes "[Binding Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  BOUND ITEMS MANAGER     ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "I manage bound items!";
	next;
	
	while(1) {
		mes "[Manager]";
		mes "What do you want?";
		
		switch(select("View Bound Items:Bind Item:Unbind:Convert Bound:Statistics:Info:Exit")) {
		case 1:
			callsub(S_ViewBound);
			break;
		case 2:
			callsub(S_BindItem);
			break;
		case 3:
			callsub(S_UnbindItem);
			break;
		case 4:
			callsub(S_ConvertBound);
			break;
		case 5:
			callsub(S_Stats);
			break;
		case 6:
			callsub(S_BoundInfo);
			break;
		case 7:
			mes "[Manager]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: View Bound Items
//═══════════════════════════════════════════════════════════

S_ViewBound:
	mes "[Bound Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Count by type
	.@bound_account = countbound(BOUND_ACCOUNT);
	.@bound_char = countbound(BOUND_CHAR);
	.@bound_guild = countbound(BOUND_GUILD);
	.@bound_party = countbound(BOUND_PARTY);
	
	mes "^00FF00Summary by Type:^000000";
	mes "• ^0000FFAccount:^000000 " + .@bound_account;
	mes "• ^FF0000Character:^000000 " + .@bound_char;
	mes "• ^FFD700Guild:^000000 " + .@bound_guild;
	mes "• ^00FF00Party:^000000 " + .@bound_party;
	mes " ";
	mes "Total: ^FFD700" + (.@bound_account + .@bound_char + .@bound_guild + .@bound_party) + "^000000";
	next;
	
	// List items in detail
	getinventorylist;
	
	if (@inventorylist_count == 0) {
		mes "[Bound Items]";
		mes "^777777Empty inventory.^000000";
		next;
		return;
	}
	
	mes "[Detailed List]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	.@page = 1;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_bound[.@i] > 0) {
			.@id = @inventorylist_id[.@i];
			.@amount = @inventorylist_amount[.@i];
			.@name$ = getitemname(.@id);
			.@bound = @inventorylist_bound[.@i];
			
			// Color and type text
			switch (.@bound) {
			case BOUND_ACCOUNT:
				.@color$ = "^0000FF";
				.@type$ = "Account";
				break;
			case BOUND_GUILD:
				.@color$ = "^FFD700";
				.@type$ = "Guild";
				break;
			case BOUND_PARTY:
				.@color$ = "^00FF00";
				.@type$ = "Party";
				break;
			case BOUND_CHAR:
				.@color$ = "^FF0000";
				.@type$ = "Char";
				break;
			}
			
			mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
			mes "  " + .@color$ + "[" + .@type$ + "]^000000";
			
			.@shown++;
			
			// Paginate every 8 items
			if (.@shown % 8 == 0 && .@i < @inventorylist_count - 1) {
				next;
				mes "[Detailed List - Page " + (.@page + 1) + "]";
				mes "━━━━━━━━━━━━━━━━━━━━";
				mes " ";
				.@page++;
			}
		}
	}
	
	if (.@shown == 0) {
		mes "^777777No bound items.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Bind Item
//═══════════════════════════════════════════════════════════

S_BindItem:
	mes "[Bind Item]";
	mes "Bind an item to protect it!";
	mes " ";
	mes "^00FF00Advantages:^000000";
	mes "• Protection against theft";
	mes "• Impossible to trade accidentally";
	mes "• Permanent special items";
	next;
	
	mes "[Bind]";
	mes "Binding type:";
	
	switch(select("Account (50k):Character (30k):Guild (100k):Cancel")) {
	case 1:
		.@bind_type = BOUND_ACCOUNT;
		.@bind_name$ = "Account";
		.@cost = 50000;
		break;
	case 2:
		.@bind_type = BOUND_CHAR;
		.@bind_name$ = "Character";
		.@cost = 30000;
		break;
	case 3:
		// Validate guild
		if (getcharid(2) == 0) {
			mes "[Bind]";
			mes "^FF0000You are not in a guild!^000000";
			next;
			return;
		}
		.@bind_type = BOUND_GUILD;
		.@bind_name$ = "Guild";
		.@cost = 100000;
		break;
	case 4:
		next;
		return;
	}
	
	mes "[Bind]";
	mes "Enter item ID:";
	mes "^777777(ex: 501 = Red Potion)^000000";
	
	input .@item_id, 0, 65535;
	
	// Validate item
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Bind]";
		mes "^FF0000Invalid item!^000000";
		next;
		return;
	}
	
	// Check if has
	.@count = countitem(.@item_id);
	
	if (.@count == 0) {
		mes "[Bind]";
		mes "^FF0000You don't have this item!^000000";
		next;
		return;
	}
	
	mes "[Bind]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Binding: ^FFD700" + .@bind_name$ + "^000000";
	mes "Cost: ^FFD700" + .@cost + "z^000000";
	mes " ";
	mes "^FF0000WARNING:^000000";
	mes "Item cannot be traded!";
	next;
	
	mes "[Bind]";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@cost) {
		mes "[Bind]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Process
	Zeny -= .@cost;
	
	// Remove normal item
	delitem .@item_id, 1;
	
	// Give bound item
	getitembound .@item_id, 1, .@bind_type;
	
	mes "[Bind]";
	mes "^00FF00Item bound successfully!^000000";
	mes " ";
	mes "Type: " + .@bind_name$;
	
	specialeffect2 EF_ENCHANTARMS;
	
	// Statistics
	#total_bounds_created++;
	setd "#bounds_type_" + .@bind_type, getd("#bounds_type_" + .@bind_type) + 1;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Unbind Item
//═══════════════════════════════════════════════════════════

S_UnbindItem:
	mes "[Unbind]";
	mes "Removes binding from an item.";
	mes " ";
	mes "^FFD700Cost: 100,000z^000000";
	mes "^FF0000Success rate: 50%^000000";
	mes "^FF0000Failure destroys the item!^000000";
	next;
	
	mes "[Unbind]";
	mes "Enter item ID:";
	
	input .@item_id, 0, 65535;
	
	// Validate
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Unbind]";
		mes "^FF0000Invalid item!^000000";
		next;
		return;
	}
	
	// Check if has bound
	getinventorylist;
	
	.@has_bound = 0;
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_id[.@i] == .@item_id && @inventorylist_bound[.@i] > 0) {
			.@has_bound = 1;
			.@bound_type = @inventorylist_bound[.@i];
			break;
		}
	}
	
	if (!.@has_bound) {
		mes "[Unbind]";
		mes "^FF0000You don't have this bound item!^000000";
		next;
		return;
	}
	
	// Show info
	switch (.@bound_type) {
	case BOUND_ACCOUNT: .@type$ = "Account"; break;
	case BOUND_GUILD: .@type$ = "Guild"; break;
	case BOUND_PARTY: .@type$ = "Party"; break;
	case BOUND_CHAR: .@type$ = "Char"; break;
	}
	
	mes "[Unbind]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Bound: ^FFD700" + .@type$ + "^000000";
	mes " ";
	mes "Cost: 100,000z";
	mes "Rate: ^FF000050%^000000";
	mes " ";
	mes "^FF0000RISK: Item may be destroyed!^000000";
	next;
	
	mes "[Unbind]";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < 100000) {
		mes "[Unbind]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Process
	Zeny -= 100000;
	
	mes "[Unbind]";
	mes "^FFD700*Unbinding energy...*^000000";
	next;
	
	.@roll = rand(1, 100);
	
	if (.@roll <= 50) {
		// SUCCESS!
		mes "[Unbind]";
		mes "^00FF00SUCCESS!^000000";
		mes " ";
		mes "The item was unbound!";
		
		// Remove bound (simulation - remove and give normal)
		delitem .@item_id, 1;
		getitem .@item_id, 1;
		
		specialeffect2 EF_STEAL;
		
	}
	else {
		// FAILED!
		mes "[Unbind]";
		mes "^FF0000FAILED!^000000";
		mes " ";
		mes "^FF0000The item was destroyed!^000000";
		
		delitem .@item_id, 1;
		
		specialeffect2 EF_SUI_EXPLOSION;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Convert Bound Type
//═══════════════════════════════════════════════════════════

S_ConvertBound:
	mes "[Convert Bound]";
	mes "Converts one bound type to another!";
	mes " ";
	mes "^FFD700Example:^000000";
	mes "Account Bound → Char Bound";
	mes " ";
	mes "Cost: ^FFD70075,000z^000000";
	next;
	
	mes "[Convert]";
	mes "^777777Advanced system^000000";
	mes " ";
	mes "Allows changing binding type";
	mes "without removing bound!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Statistics
//═══════════════════════════════════════════════════════════

S_Stats:
	mes "[Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Personal History:^000000";
	mes "• Total bound: " + #total_bounds_created;
	mes " ";
	mes "^FFD700By Type:^000000";
	mes "• Account: " + getd("#bounds_type_1");
	mes "• Guild: " + getd("#bounds_type_2");
	mes "• Party: " + getd("#bounds_type_3");
	mes "• Char: " + getd("#bounds_type_4");
	next;
	
	mes "[Statistics]";
	mes "^0000FFCurrent:^000000";
	mes "• Active bounds: " + (countbound(BOUND_ACCOUNT) + countbound(BOUND_GUILD) + countbound(BOUND_PARTY) + countbound(BOUND_CHAR));
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_BoundInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Bound Items^000000";
	mes " ";
	mes "Bound items have restrictions";
	mes "that protect against loss!";
	next;
	
	mes "[Info]";
	mes "^FFD700Binding Types:^000000";
	mes " ";
	mes "^0000FF• Account Bound^000000";
	mes "  └─ Shareable between";
	mes "     account characters";
	mes " ";
	mes "^FF0000• Char Bound^000000";
	mes "  └─ Only THIS character";
	next;
	
	mes "[Info]";
	mes "^FFD700• Guild Bound^000000";
	mes "  └─ Guild members can use";
	mes "  └─ Leave guild = lose item";
	mes " ";
	mes "^00FF00• Party Bound^000000";
	mes "  └─ Party members can use";
	mes "  └─ Leave party = lose item";
	next;
	
	mes "[Info]";
	mes "^0000FFRestrictions:^000000";
	mes " ";
	mes "Bound items CANNOT:";
	mes "• Be traded with others";
	mes "• Be sold in shops";
	mes "• Be dropped (depends on type)";
	next;
	
	mes "[Info]";
	mes "^00FF00When to Use:^000000";
	mes " ";
	mes "• Event rewards";
	mes "• Special quest items";
	mes "• Cash shop prizes";
	mes "• Anti-farm/anti-exploit";
	mes "• Protect valuable items";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Binding types** - Account, Guild, Party, Char  
✅ **getitembound** - Give bound items  
✅ **countbound** - Count bounds by type  
✅ **@inventorylist_bound** - Bounds array  
✅ **Restrictions** - Trade, sale, drop  
✅ **Conversion** - Change bound type  
✅ **Unbind** - Remove binding (with risk)  
✅ **Protection** - Anti-exploit and security  

### Mastery Checklist

- [ ] Do I understand the 4 binding types?
- [ ] Do I know when to use each type?
- [ ] Do I implement bind/unbind system?
- [ ] Do I validate restrictions correctly?
- [ ] Do I use bounds to protect economy?
- [ ] Do I create clear feedback for players?

### Common Errors

```javascript
// ❌ ERROR 1: Give bound without validating guild
getitembound 1201, 1, BOUND_GUILD;
// If player has no guild, item is lost!

// ✅ CORRECT:
if (getcharid(2) == 0) {
	mes "You are not in a guild!";
	close;
}
getitembound 1201, 1, BOUND_GUILD;

// ❌ ERROR 2: Not explaining to player
getitembound 501, 10, BOUND_CHAR;
mes "Here are your potions!";
// Player doesn't know they're bound!

// ✅ CORRECT:
getitembound 501, 10, BOUND_CHAR;
mes "You received 10 Red Potions!";
mes "^FF0000[Bound to character]^000000";
mes "Cannot be traded!";

// ❌ ERROR 3: Using wrong bound type
// Event reward that should be unique:
getitembound 7227, 1, BOUND_ACCOUNT;
// Player can pass to other chars!

// ✅ CORRECT:
getitembound 7227, 1, BOUND_CHAR;
// Only this char can use!
```

---

**[→ Next Lesson: Item Combos](lesson-15-combos.md)**

[← Previous Lesson](lesson-13-random-options.md) | [Back to Module](README.md)
