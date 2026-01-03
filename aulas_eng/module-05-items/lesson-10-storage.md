# Lesson 10: Storage Systems

## 🎯 Lesson Objective

Master rAthena's storage systems completely, including personal storage (storage), guild storage (guild storage), and create custom storage systems using variables to expand possibilities beyond server limits.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lesson 09 (Crafting)

---

## 📖 What Is Storage?

### Real World Analogy

```
BANK/VAULT:

You have:
├─ Wallet (inventory - limited)
├─ Bank account (storage - more space)
├─ Corporate vault (guild storage - shared)
└─ Home safe (custom storage - variables)

RAGNAROK = Same idea!
├─ Inventory: 100 slots
├─ Storage: 600 slots
├─ Guild Storage: shared
└─ Custom Storage: unlimited (with code)
```

---

## 💡 Official Storage

### openstorage - Personal Storage

```javascript
//═══════════════════════════════════════════════════════════
// OPENSTORAGE
// Opens the player's PERSONAL storage
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Storage	4_F_KAFRA1	{
	mes "[Kafra]";
	mes "Welcome to Kafra Corporation!";
	next;
	
	mes "[Kafra]";
	mes "Would you like to use storage?";
	mes " ";
	mes "^777777Capacity: 600 items^000000";
	
	if (select("Yes:No") == 2) {
		mes "[Kafra]";
		mes "Come back anytime!";
		close;
	}
	
	mes "[Kafra]";
	mes "Opening storage...";
	close2;  // Closes dialog but keeps NPC active
	
	openstorage;
	// Storage interface opens automatically
	
	end;
}

/*
IMPORTANT:
- openstorage opens NATIVE client interface
- Player can add/remove items freely
- No commands to manipulate DIRECTLY (without opening)
- Use close2 to close dialog but keep script active
*/

//═══════════════════════════════════════════════════════════
// OPENSTORAGE WITH COST
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Premium	4_F_KAFRA2	{
	mes "[Kafra Premium]";
	mes "Premium storage service!";
	mes " ";
	mes "Cost: ^FFD70060z^000000";
	next;
	
	if (select("Open Storage:Cancel") == 2) {
		close;
	}
	
	// Validate Zeny
	if (Zeny < 60) {
		mes "[Kafra]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	// Charge
	Zeny -= 60;
	
	mes "[Kafra]";
	mes "^00FF00Payment received!^000000";
	mes "Opening storage...";
	close2;
	
	openstorage;
	end;
}

//═══════════════════════════════════════════════════════════
// OPENSTORAGE WITH LOCATION
// (Only in cities, not in dungeons)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Safe	4_F_KAFRA3	{
	mes "[Kafra]";
	mes "Storage service!";
	next;
	
	// Check if in safe location
	.@map$ = strcharinfo(3);
	
	// List of allowed maps
	setarray .@safe_maps$[0],
		"prontera",
		"geffen",
		"morocc",
		"payon",
		"alberta",
		"izlude";
	
	.@is_safe = 0;
	for (.@i = 0; .@i < getarraysize(.@safe_maps$); .@i++) {
		if (.@map$ == .@safe_maps$[.@i]) {
			.@is_safe = 1;
			break;
		}
	}
	
	if (!.@is_safe) {
		mes "[Kafra]";
		mes "^FF0000This location is not safe!^000000";
		mes "I cannot open storage here.";
		close;
	}
	
	mes "[Kafra]";
	mes "Opening storage...";
	close2;
	
	openstorage;
	end;
}
```

### guildopenstorage - Guild Storage

```javascript
//═══════════════════════════════════════════════════════════
// GUILDOPENSTORAGE
// Opens the guild's SHARED storage
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Guild Storage	4_M_MANAGER	{
	mes "[Guild Manager]";
	mes "Guild Storage!";
	next;
	
	// ════════════════════════════════════
	// VALIDATION 1: In a guild?
	// ════════════════════════════════════
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Manager]";
		mes "^FF0000You are not in a guild!^000000";
		close;
	}
	
	// ════════════════════════════════════
	// VALIDATION 2: Has permission?
	// ════════════════════════════════════
	
	// Check permission (simplified)
	// In production, use guild permission system
	
	.@position = getguildmaster(getcharid(2));
	
	// If not master, check position
	if (strcharinfo(0) != .@position) {
		// Here you would check specific permissions
		// For simplicity, we'll allow everyone
	}
	
	mes "[Manager]";
	mes "Opening guild storage...";
	close2;
	
	guildopenstorage;
	// Interface opens for player
	
	end;
}

/*
DIFFERENCES: Storage vs Guild Storage

┌─────────────────┬──────────────────────────────┐
│ Storage         │ Guild Storage                │
├─────────────────┼──────────────────────────────┤
│ Personal        │ Shared                       │
│ 600 items       │ Depends on guild level       │
│ Always accessible│ Requires permission         │
│ openstorage     │ guildopenstorage             │
└─────────────────┴──────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// GUILD STORAGE WITH LOG
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Guild Storage Pro	4_M_MANAGER	{
	mes "[Guild Manager Pro]";
	mes "Guild Storage with logs!";
	next;
	
	// Validate guild
	if (getcharid(2) == 0) {
		mes "[Manager]";
		mes "^FF0000No guild!^000000";
		close;
	}
	
	mes "[Manager]";
	mes "When using guild storage,";
	mes "your actions will be logged.";
	mes " ";
	mes "Continue?";
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	// Log access
	.@guild_id = getcharid(2);
	.@guild_name$ = getguildname(.@guild_id);
	.@player_name$ = strcharinfo(0);
	.@timestamp = gettimetick(2);
	
	// Log (in production, save to SQL)
	announce "[Guild Storage] " + .@player_name$ + " accessed " + .@guild_name$ + " storage", bc_self;
	
	mes "[Manager]";
	mes "Opening storage...";
	close2;
	
	guildopenstorage;
	end;
}
```

---

## 🏦 Complete Storage Manager

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED STORAGE MANAGER
// Complete system with multiple functionalities
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Storage Manager	4_M_MANAGER	{
	
	mes "[Storage Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  STORAGE SERVICES        ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Welcome to the storage center!";
	next;
	
	while(1) {
		mes "[Manager]";
		mes "Which service do you want?";
		
		.@menu$ = "Personal Storage:";
		
		// Add Guild Storage if applicable
		if (getcharid(2) > 0) {
			.@menu$ += "Guild Storage:";
		}
		
		.@menu$ += "Status:Organize:Info:Exit";
		
		.@choice = select(.@menu$);
		
		// Adjust choice based on guild
		.@has_guild = (getcharid(2) > 0) ? 1 : 0;
		
		switch (.@choice) {
		case 1:  // Personal Storage
			callsub(S_OpenPersonalStorage);
			break;
		case 2:
			if (.@has_guild) {
				callsub(S_OpenGuildStorage);
			}
			else {
				callsub(S_ShowStatus);
			}
			break;
		case 3:
			if (.@has_guild) {
				callsub(S_ShowStatus);
			}
			else {
				callsub(S_OrganizeTips);
			}
			break;
		case 4:
			if (.@has_guild) {
				callsub(S_OrganizeTips);
			}
			else {
				callsub(S_Info);
			}
			break;
		case 5:
			if (.@has_guild) {
				callsub(S_Info);
			}
			else {
				mes "[Manager]";
				mes "See you!";
				close;
			}
			break;
		case 6:
			mes "[Manager]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Open Personal Storage
//═══════════════════════════════════════════════════════════

S_OpenPersonalStorage:
	mes "[Manager]";
	mes "^00FF00Personal Storage^000000";
	mes " ";
	mes "Capacity: 600 items";
	mes "Cost: ^FFD70050z^000000";
	next;
	
	if (select("Open:Cancel") == 2) {
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < 50) {
		mes "[Manager]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Charge
	Zeny -= 50;
	
	// Increment usage
	#storage_uses++;
	
	mes "[Manager]";
	mes "Opening storage...";
	close2;
	
	openstorage;
	end;

//═══════════════════════════════════════════════════════════
// SUB: Open Guild Storage
//═══════════════════════════════════════════════════════════

S_OpenGuildStorage:
	.@guild_id = getcharid(2);
	.@guild_name$ = getguildname(.@guild_id);
	
	mes "[Manager]";
	mes "^FFD700Guild Storage^000000";
	mes " ";
	mes "Guild: " + .@guild_name$;
	mes "Cost: ^FFD700100z^000000";
	next;
	
	if (select("Open:Cancel") == 2) {
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < 100) {
		mes "[Manager]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Charge
	Zeny -= 100;
	
	mes "[Manager]";
	mes "Opening guild storage...";
	close2;
	
	guildopenstorage;
	end;

//═══════════════════════════════════════════════════════════
// SUB: Status
//═══════════════════════════════════════════════════════════

S_ShowStatus:
	mes "[Storage Status]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Personal Storage^000000";
	mes "• Capacity: 600 items";
	mes "• Uses: " + #storage_uses + "x";
	mes " ";
	
	if (getcharid(2) > 0) {
		.@guild_name$ = getguildname(getcharid(2));
		mes "^FFD700Guild Storage^000000";
		mes "• Guild: " + .@guild_name$;
		mes "• Available!";
	}
	else {
		mes "^777777Guild Storage^000000";
		mes "• Not available (no guild)";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Organization Tips
//═══════════════════════════════════════════════════════════

S_OrganizeTips:
	mes "[Organization Tips]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00How to organize your storage:^000000";
	next;
	
	mes "[Tips]";
	mes "^FFD7001. Separate by Type^000000";
	mes " ";
	mes "Dedicate areas for:";
	mes "• Consumables (1-100)";
	mes "• Equipment (101-200)";
	mes "• Materials (201-300)";
	mes "• Cards (301-400)";
	mes "• Etc (401-600)";
	next;
	
	mes "[Tips]";
	mes "^FFD7002. Rare Items in Highlight^000000";
	mes " ";
	mes "Place valuable items";
	mes "in first slots for";
	mes "easy viewing!";
	next;
	
	mes "[Tips]";
	mes "^FFD7003. Regular Cleanup^000000";
	mes " ";
	mes "Sell unnecessary items";
	mes "periodically to free";
	mes "space!";
	next;
	
	mes "[Tips]";
	mes "^FFD7004. Use Guild Storage^000000";
	mes " ";
	mes "For shareable items,";
	mes "use guild storage!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Storage System^000000";
	mes " ";
	mes "Expands your inventory with";
	mes "600 additional slots!";
	next;
	
	mes "[Info]";
	mes "^FFD700Storage Types:^000000";
	mes " ";
	mes "• ^00FF00Personal^000000";
	mes "  └─ Only you access";
	mes " ";
	mes "• ^FFD700Guild^000000";
	mes "  └─ Guild members";
	next;
	
	mes "[Info]";
	mes "^0000FFImportant:^000000";
	mes " ";
	mes "• Storage is GLOBAL";
	mes "  (accessible from any Kafra)";
	mes " ";
	mes "• Guild Storage requires";
	mes "  specific permission";
	next;
	
	return;
}
```

---

## 🔧 Custom Storage System

### Simulated Storage with Variables

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM STORAGE SYSTEM
// Storage system using account variables
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Personal Vault	4_TREASURE_BOX	{
	
	mes "[Personal Vault]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  PERSONAL VAULT          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Private storage system!";
	mes " ";
	mes "^00FF00Capacity: 10 slots^000000";
	next;
	
	while(1) {
		mes "[Vault]";
		mes "What do you want to do?";
		
		switch(select("View Contents:Store Item:Retrieve Item:Clear Vault:Info:Exit")) {
		case 1:
			callsub(S_ViewVault);
			break;
		case 2:
			callsub(S_StoreItem);
			break;
		case 3:
			callsub(S_RetrieveItem);
			break;
		case 4:
			callsub(S_ClearVault);
			break;
		case 5:
			callsub(S_VaultInfo);
			break;
		case 6:
			mes "[Vault]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: View Contents
//═══════════════════════════════════════════════════════════

S_ViewVault:
	mes "[Vault Contents]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@empty = 1;
	.@total_value = 0;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@item_id = getd("#vault_item_" + .@i);
		.@amount = getd("#vault_amount_" + .@i);
		
		if (.@item_id > 0 && .@amount > 0) {
			.@name$ = getitemname(.@item_id);
			mes "^FFD700Slot " + .@i + ":^000000 " + .@name$ + " ^00FF00x" + .@amount + "^000000";
			
			// Calculate value
			.@price = getiteminfo(.@item_id, 0);  // Buy price
			.@total_value += (.@price * .@amount);
			
			.@empty = 0;
		}
	}
	
	if (.@empty) {
		mes "^777777Vault empty.^000000";
	}
	else {
		mes " ";
		mes "Estimated value: ^FFD700" + .@total_value + "z^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Store Item
//═══════════════════════════════════════════════════════════

S_StoreItem:
	// Find empty slot
	.@free_slot = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (getd("#vault_item_" + .@i) == 0) {
			.@free_slot = .@i;
			break;
		}
	}
	
	if (.@free_slot == -1) {
		mes "[Vault]";
		mes "^FF0000Vault full!^000000";
		mes " ";
		mes "Free up space by retrieving";
		mes "some items first.";
		next;
		return;
	}
	
	mes "[Store Item]";
	mes "Enter item ID:";
	mes "^777777(ex: 501 = Red Potion)^000000";
	
	input .@item_id, 0, 65535;
	
	// Validate item
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Store]";
		mes "^FF0000Invalid item!^000000";
		next;
		return;
	}
	
	mes "[Store]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Quantity:";
	
	input .@amount, 1, 30000;
	
	// Check if has
	.@has = countitem(.@item_id);
	
	if (.@has < .@amount) {
		mes "[Store]";
		mes "^FF0000You don't have that quantity!^000000";
		mes " ";
		mes "You have: ^FFD700" + .@has + "^000000";
		mes "Tried to store: " + .@amount;
		next;
		return;
	}
	
	mes "[Store]";
	mes "Store in slot ^FFD700" + .@free_slot + "^000000?";
	mes " ";
	mes "Item: " + .@name$;
	mes "Quantity: " + .@amount;
	
	if (select("Confirm:Cancel") == 2) {
		next;
		return;
	}
	
	// Process
	delitem .@item_id, .@amount;
	setd "#vault_item_" + .@free_slot, .@item_id;
	setd "#vault_amount_" + .@free_slot, .@amount;
	
	mes "[Store]";
	mes "^00FF00Item stored successfully!^000000";
	mes " ";
	mes "Slot: ^FFD700" + .@free_slot + "^000000";
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Retrieve Item
//═══════════════════════════════════════════════════════════

S_RetrieveItem:
	mes "[Retrieve Item]";
	mes "Which slot to retrieve?";
	mes "^777777(0-9)^000000";
	
	input .@slot, 0, 9;
	
	// Check slot
	.@item_id = getd("#vault_item_" + .@slot);
	.@amount = getd("#vault_amount_" + .@slot);
	
	if (.@item_id == 0 || .@amount == 0) {
		mes "[Retrieve]";
		mes "^FF0000Empty slot!^000000";
		next;
		return;
	}
	
	.@name$ = getitemname(.@item_id);
	
	mes "[Retrieve]";
	mes "Slot ^FFD700" + .@slot + "^000000:";
	mes "• " + .@name$ + " ^00FF00x" + .@amount + "^000000";
	mes " ";
	mes "What to do?";
	
	switch(select("Retrieve All:Specific Quantity:Cancel")) {
	case 1:
		.@retrieve_amount = .@amount;
		break;
	case 2:
		mes "[Retrieve]";
		mes "Quantity? (1-" + .@amount + ")";
		input .@retrieve_amount, 1, .@amount;
		break;
	case 3:
		next;
		return;
	}
	
	// Validate weight
	if (!checkweight(.@item_id, .@retrieve_amount)) {
		mes "[Retrieve]";
		mes "^FF0000Insufficient weight!^000000";
		next;
		return;
	}
	
	// Process
	getitem .@item_id, .@retrieve_amount;
	
	.@new_amount = .@amount - .@retrieve_amount;
	
	if (.@new_amount <= 0) {
		// Clear slot
		setd "#vault_item_" + .@slot, 0;
		setd "#vault_amount_" + .@slot, 0;
		
		mes "[Retrieve]";
		mes "^00FF00Item retrieved!^000000";
		mes "Slot freed.";
	}
	else {
		// Update quantity
		setd "#vault_amount_" + .@slot, .@new_amount;
		
		mes "[Retrieve]";
		mes "^00FF00Item retrieved!^000000";
		mes "Remaining: " + .@new_amount;
	}
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Clear Vault
//═══════════════════════════════════════════════════════════

S_ClearVault:
	mes "[Clear Vault]";
	mes "^FF0000WARNING!^000000";
	mes " ";
	mes "This will return ALL items";
	mes "to your inventory!";
	next;
	
	mes "[Clear]";
	mes "Are you sure?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Check space
	.@total_items = 0;
	for (.@i = 0; .@i < 10; .@i++) {
		if (getd("#vault_item_" + .@i) > 0) {
			.@total_items++;
		}
	}
	
	if (.@total_items == 0) {
		mes "[Clear]";
		mes "Vault is already empty!";
		next;
		return;
	}
	
	mes "[Clear]";
	mes "Returning items...";
	next;
	
	.@returned = 0;
	.@failed = 0;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@item_id = getd("#vault_item_" + .@i);
		.@amount = getd("#vault_amount_" + .@i);
		
		if (.@item_id > 0 && .@amount > 0) {
			if (checkweight(.@item_id, .@amount)) {
				getitem .@item_id, .@amount;
				setd "#vault_item_" + .@i, 0;
				setd "#vault_amount_" + .@i, 0;
				.@returned++;
			}
			else {
				.@failed++;
			}
		}
	}
	
	mes "[Clear]";
	if (.@returned > 0) {
		mes "^00FF00Items returned: " + .@returned + "^000000";
	}
	if (.@failed > 0) {
		mes "^FF0000Failed (weight): " + .@failed + "^000000";
		mes "Free up space and try again!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_VaultInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Personal Vault^000000";
	mes " ";
	mes "Private storage system";
	mes "with 10 slots.";
	next;
	
	mes "[Info]";
	mes "^FFD700Advantages:^000000";
	mes "• Free";
	mes "• Always accessible";
	mes "• Independent of storage";
	next;
	
	mes "[Info]";
	mes "^0000FFLimitations:^000000";
	mes "• Only 10 slots";
	mes "• Manual (no interface)";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **openstorage** - Personal storage (600 slots)  
✅ **guildopenstorage** - Guild storage (shared)  
✅ **close2** - Close dialog but keep NPC active  
✅ **Custom storage** - System with variables  
✅ **Validations** - Permissions, weight, space  
✅ **Costs** - Charge for service  
✅ **Logs** - Track usage  
✅ **Organization** - Tips for players  

### Mastery Checklist

- [ ] Do I understand the difference between storage and guild storage?
- [ ] Can I validate guild permissions?
- [ ] Do I use close2 correctly?
- [ ] Do I create custom systems with variables?
- [ ] Do I implement weight validations?
- [ ] Do I add adequate feedback?

### Common Errors

```javascript
// ❌ ERROR 1: Using close instead of close2
mes "Opening storage...";
close;  // Closes everything!
openstorage;  // Never executes!

// ✅ CORRECT:
mes "Opening storage...";
close2;  // Closes dialog but continues
openstorage;

// ❌ ERROR 2: Not validating guild
guildopenstorage;
// Error if player has no guild!

// ✅ CORRECT:
if (getcharid(2) == 0) {
	mes "No guild!";
	close;
}
guildopenstorage;

// ❌ ERROR 3: Custom storage without validating weight
getitem .@item_id, .@amount;
// Can cause overweight!

// ✅ CORRECT:
if (checkweight(.@item_id, .@amount)) {
	getitem .@item_id, .@amount;
}
```

---

**[→ Next Lesson: Shops and Commerce](lesson-11-shops.md)**

[← Previous Lesson](lesson-09-crafting.md) | [Back to Module](README.md)
