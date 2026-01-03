# Lesson 18: Rental System (Item Rental)

## 🎯 Lesson Objective

Master time-limited item rental systems, implementing rental shops, time extensions, advanced rental tracking, expiration notifications, and creating rental economies that offer accessible alternatives to expensive equipment and testing before buying.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lesson 17 (Trade Systems)

---

## 📖 What Is a Rental System?

### Real World Analogy

```
BUY vs RENT:

BUY:
├─ Cost: 1,000,000z
├─ Permanent
├─ Can resell
└─ High investment

RENT:
├─ Cost: 50,000z / day
├─ Temporary
├─ Auto-removes on expiration
└─ Test before buying!

WHEN TO RENT?
├─ Test equipment
├─ Temporary event
├─ Don't have total Zeny
├─ Rare item for MVP
└─ = FLEXIBILITY!

RAGNAROK = Rental with rentitem!
```

---

## 💡 rentitem Command

### Syntax and Behavior

```javascript
//═══════════════════════════════════════════════════════════
// COMMAND: rentitem
//═══════════════════════════════════════════════════════════

rentitem <item_id>, <time_in_seconds>;

/*
PARAMETERS:
- item_id: Item ID to rent
- time_in_seconds: Time in seconds

BEHAVIOR:
1. Item is added to inventory
2. Internal timer starts counting
3. When time expires, item is REMOVED
4. Even if equipped, it's removed!
5. Even if offline, time counts!
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Basic
//═══════════════════════════════════════════════════════════

// Rent Knife for 1 hour (3600 seconds)
rentitem 1201, 3600;

dispbottom "Knife rented for 1 hour!";

/*
FLOW:
┌────────────────┐
│ rentitem 1201  │
│   (3600s)      │
└────────┬───────┘
         │
    [Timer Start]
         │
    ┌────▼────┐
    │  3599s  │
    │  3598s  │
    │   ...   │
    │    1s   │
    │    0s   │
    └────┬────┘
         │
  [Item Removed]
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: With Validation
//═══════════════════════════════════════════════════════════

.@item_id = 1201;  // Knife
.@time = 3600;     // 1 hour
.@cost = 5000;     // 5k zeny

// Validate Zeny
if (Zeny < .@cost) {
	mes "Insufficient Zeny!";
	close;
}

// Validate weight
if (!checkweight(.@item_id, 1)) {
	mes "Insufficient weight!";
	close;
}

// Charge
Zeny -= .@cost;

// Rent
rentitem .@item_id, .@time;

// Feedback
mes "Item rented!";
dispbottom "Expires in: " + (.@time / 60) + " minutes";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Multiple Times
//═══════════════════════════════════════════════════════════

mes "Choose duration:";

switch(select("1 hour - 5k:3 hours - 12k:1 day - 30k")) {
case 1:
	.@time = 3600;    // 1h
	.@cost = 5000;
	break;
case 2:
	.@time = 10800;   // 3h
	.@cost = 12000;
	break;
case 3:
	.@time = 86400;   // 24h
	.@cost = 30000;
	break;
}

Zeny -= .@cost;
rentitem 1201, .@time;

dispbottom "Rented for " + (.@time / 3600) + " hour(s)!";

//═══════════════════════════════════════════════════════════
// IMPORTANT: Differences from getitem2
//═══════════════════════════════════════════════════════════

/*
rentitem vs getitem2:

getitem2:
- Permanent item
- Can have refine/cards
- Can trade/sell
- Stays in inventory always

rentitem:
- Temporary item
- No refine/cards (base item)
- CANNOT trade/sell
- Is REMOVED automatically

VISUAL IN INVENTORY:
Rented items appear with clock/time icon!
*/
```

---

## 🎓 Complete Project: Rental Shop Master

```javascript
//═══════════════════════════════════════════════════════════
// RENTAL SHOP MASTER
// Complete rental system with tracking and extensions
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Rental Master	4_M_MERCHANT	{
	
	mes "[Rental Master]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  RENTAL SHOP             ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Rent powerful equipment!";
	next;
	
	while(1) {
		mes "[Rental Master]";
		mes "What do you want?";
		
		switch(select("Rent Item:My Rentals:Extend Time:Catalog:Info:Exit")) {
		case 1:
			callsub(S_RentItem);
			break;
		case 2:
			callsub(S_MyRentals);
			break;
		case 3:
			callsub(S_ExtendRental);
			break;
		case 4:
			callsub(S_Catalog);
			break;
		case 5:
			callsub(S_RentalInfo);
			break;
		case 6:
			mes "[Rental Master]";
			mes "Come back anytime!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Rent Item
//═══════════════════════════════════════════════════════════

S_RentItem:
	mes "[Rent Item]";
	mes "Choose a category:";
	
	switch(select("Weapons:Armors:Accessories:Back")) {
	case 1:
		callsub(S_RentWeapons);
		break;
	case 2:
		callsub(S_RentArmors);
		break;
	case 3:
		callsub(S_RentAccessories);
		break;
	case 4:
		return;
	}
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Rent Weapons
//───────────────────────────────────────────────────────────

S_RentWeapons:
	mes "[Weapons for Rent]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Choose a weapon:^000000";
	
	.@choice = select(
		"Knife [1h - 5k]",
		"Sword [3h - 12k]",
		"Katana [6h - 20k]",
		"Claymore [12h - 35k]",
		"Holy Avenger [1d - 100k]",
		"Back"
	);
	
	switch(.@choice) {
	case 1:  // Knife
		.@item_id = 1201;
		.@time = 3600;     // 1h
		.@cost = 5000;
		.@name$ = "Knife";
		break;
	case 2:  // Sword
		.@item_id = 1101;
		.@time = 10800;    // 3h
		.@cost = 12000;
		.@name$ = "Sword";
		break;
	case 3:  // Katana
		.@item_id = 1151;
		.@time = 21600;    // 6h
		.@cost = 20000;
		.@name$ = "Katana";
		break;
	case 4:  // Claymore
		.@item_id = 1163;
		.@time = 43200;    // 12h
		.@cost = 35000;
		.@name$ = "Claymore";
		break;
	case 5:  // Holy Avenger
		.@item_id = 1187;
		.@time = 86400;    // 24h
		.@cost = 100000;
		.@name$ = "Holy Avenger";
		break;
	case 6:
		return;
	}
	
	// Process rental
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Rent Armors
//───────────────────────────────────────────────────────────

S_RentArmors:
	mes "[Armors for Rent]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Choose an armor:^000000";
	
	.@choice = select(
		"Cotton Shirt [1h - 3k]",
		"Full Plate [3h - 10k]",
		"Saint Robe [6h - 18k]",
		"Glittering Clothes [12h - 30k]",
		"Back"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2301;
		.@time = 3600;
		.@cost = 3000;
		.@name$ = "Cotton Shirt";
		break;
	case 2:
		.@item_id = 2302;
		.@time = 10800;
		.@cost = 10000;
		.@name$ = "Full Plate";
		break;
	case 3:
		.@item_id = 2305;
		.@time = 21600;
		.@cost = 18000;
		.@name$ = "Saint Robe";
		break;
	case 4:
		.@item_id = 2307;
		.@time = 43200;
		.@cost = 30000;
		.@name$ = "Glittering Clothes";
		break;
	case 5:
		return;
	}
	
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Rent Accessories
//───────────────────────────────────────────────────────────

S_RentAccessories:
	mes "[Accessories for Rent]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Choose an accessory:^000000";
	
	.@choice = select(
		"Ring [1h - 2k]",
		"Earring [3h - 8k]",
		"Necklace [6h - 15k]",
		"Glove [12h - 25k]",
		"Back"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2601;
		.@time = 3600;
		.@cost = 2000;
		.@name$ = "Ring";
		break;
	case 2:
		.@item_id = 2602;
		.@time = 10800;
		.@cost = 8000;
		.@name$ = "Earring";
		break;
	case 3:
		.@item_id = 2603;
		.@time = 21600;
		.@cost = 15000;
		.@name$ = "Necklace";
		break;
	case 4:
		.@item_id = 2604;
		.@time = 43200;
		.@cost = 25000;
		.@name$ = "Glove";
		break;
	case 5:
		return;
	}
	
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Process Rental
//───────────────────────────────────────────────────────────

S_ProcessRental:
	.@item_id = getarg(0);
	.@time = getarg(1);
	.@cost = getarg(2);
	.@name$ = getarg(3);
	
	mes "[Confirm Rental]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Item:^000000 " + .@name$;
	mes "^FFD700Time:^000000 " + callfunc("F_FormatTime", .@time);
	mes "^FF8C00Cost:^000000 " + callfunc("F_FormatNumber", .@cost) + "z";
	mes " ";
	mes "^FF0000Item will be removed^000000";
	mes "^FF0000automatically on expiration!^000000";
	next;
	
	mes "[Confirm]";
	mes "Would you like to rent?";
	
	if (select("Yes:No") == 2) {
		mes "[Rental Master]";
		mes "Cancelled.";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// VALIDATIONS
	// ═══════════════════════════════
	
	// Validate Zeny
	if (Zeny < .@cost) {
		mes "[Rental Master]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: " + .@cost + "z";
		mes "You have: " + Zeny + "z";
		next;
		return;
	}
	
	// Validate weight
	if (!checkweight(.@item_id, 1)) {
		mes "[Rental Master]";
		mes "^FF0000Insufficient weight!^000000";
		mes " ";
		mes "Item weight: " + (getiteminfo(.@item_id, 6) / 10) + "";
		mes "Free space: " + ((MaxWeight - Weight) / 10) + "";
		next;
		return;
	}
	
	// Validate inventory slots
	if (!checkweight(.@item_id, 1)) {
		mes "[Rental Master]";
		mes "^FF0000Inventory full!^000000";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// PROCESS RENTAL
	// ═══════════════════════════════
	
	// Charge
	Zeny -= .@cost;
	
	// Rent
	rentitem .@item_id, .@time;
	
	// Save rental information
	.@rental_id = #rental_count;
	#rental_count++;
	
	setd "#rental_item_" + .@rental_id, .@item_id;
	setd "#rental_name_" + .@rental_id + "$", .@name$;
	setd "#rental_start_" + .@rental_id, gettimetick(2);
	setd "#rental_expire_" + .@rental_id, gettimetick(2) + .@time;
	setd "#rental_cost_" + .@rental_id, .@cost;
	
	// Statistics
	#total_rentals++;
	#total_rental_spent += .@cost;
	
	// ═══════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════
	
	mes "[Rental Master]";
	mes "^00FF00Item rented successfully!^000000";
	mes " ";
	mes "Item: " + .@name$;
	mes "Expires in: " + callfunc("F_FormatTime", .@time);
	mes " ";
	mes "^FFD700You can extend time^000000";
	mes "^FFD700before it expires!^000000";
	
	dispbottom "═════════════════════════════";
	dispbottom "Item rented: " + .@name$;
	dispbottom "Time: " + callfunc("F_FormatTime", .@time);
	dispbottom "═════════════════════════════";
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: My Rentals
//═══════════════════════════════════════════════════════════

S_MyRentals:
	mes "[My Rentals]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@active = 0;
	.@expired = 0;
	.@current_time = gettimetick(2);
	
	// Count and display active rentals
	for (.@i = 0; .@i < #rental_count; .@i++) {
		.@expire_time = getd("#rental_expire_" + .@i);
		
		if (.@expire_time > .@current_time) {
			.@item_id = getd("#rental_item_" + .@i);
			.@name$ = getd("#rental_name_" + .@i + "$");
			.@remaining = .@expire_time - .@current_time;
			
			// Calculate remaining time
			.@days = .@remaining / 86400;
			.@hours = (.@remaining % 86400) / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			
			mes "^FFD700• " + .@name$ + "^000000";
			
			if (.@days > 0) {
				mes "  Expires: ^00FF00" + .@days + "d " + .@hours + "h " + .@minutes + "m^000000";
			}
			else if (.@hours > 0) {
				mes "  Expires: ^00FF00" + .@hours + "h " + .@minutes + "m^000000";
			}
			else {
				mes "  Expires: ^FF0000" + .@minutes + "m^000000 (URGENT!)";
			}
			
			mes " ";
			.@active++;
		}
		else if (.@expire_time > 0) {
			.@expired++;
		}
	}
	
	if (.@active == 0) {
		mes "^777777No active rentals.^000000";
	}
	else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Total active: ^00FF00" + .@active + " item(s)^000000";
		
		if (.@expired > 0) {
			mes "Expired: ^777777" + .@expired + "^000000";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Extend Time
//═══════════════════════════════════════════════════════════

S_ExtendRental:
	mes "[Extend Rental]";
	mes "Extend an item's time!";
	mes " ";
	mes "^FFD700Cost: 50% of original value^000000";
	mes "^FFD700Additional time: +50% of original time^000000";
	next;
	
	// List active rentals
	cleararray .@active_rentals[0], 0, 100;
	.@count = 0;
	.@current_time = gettimetick(2);
	
	for (.@i = 0; .@i < #rental_count; .@i++) {
		.@expire_time = getd("#rental_expire_" + .@i);
		
		if (.@expire_time > .@current_time) {
			.@active_rentals[.@count] = .@i;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Extend]";
		mes "^FF0000You have no active rentals!^000000";
		next;
		return;
	}
	
	// Build menu
	mes "[Extend]";
	mes "Choose which item to extend:";
	
	.@menu$ = "";
	for (.@i = 0; .@i < .@count; .@i++) {
		.@rental_id = .@active_rentals[.@i];
		.@name$ = getd("#rental_name_" + .@rental_id + "$");
		.@menu$ += .@name$ + ":";
	}
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Process extension
	.@rental_id = .@active_rentals[.@choice];
	.@name$ = getd("#rental_name_" + .@rental_id + "$");
	.@original_cost = getd("#rental_cost_" + .@rental_id);
	.@extend_cost = .@original_cost / 2;
	
	// Calculate time to add (50% of total time)
	.@start_time = getd("#rental_start_" + .@rental_id);
	.@expire_time = getd("#rental_expire_" + .@rental_id);
	.@total_time = .@expire_time - .@start_time;
	.@extend_time = .@total_time / 2;
	
	mes "[Extend]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Cost: ^FFD700" + .@extend_cost + "z^000000";
	mes "Additional time: ^00FF00" + callfunc("F_FormatTime", .@extend_time) + "^000000";
	mes " ";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@extend_cost) {
		mes "[Extend]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Charge
	Zeny -= .@extend_cost;
	
	// Extend time
	.@new_expire = getd("#rental_expire_" + .@rental_id) + .@extend_time;
	setd "#rental_expire_" + .@rental_id, .@new_expire;
	
	// Feedback
	mes "[Extend]";
	mes "^00FF00Time extended successfully!^000000";
	mes " ";
	mes "New expiration:";
	mes callfunc("F_FormatTime", .@new_expire - gettimetick(2));
	
	dispbottom "Rental of " + .@name$ + " extended!";
	specialeffect2 EF_BLESSING;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Catalog
//═══════════════════════════════════════════════════════════

S_Catalog:
	mes "[Item Catalog]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00All available items:^000000";
	next;
	
	mes "[Weapons]";
	mes "• Knife (1h - 5k)";
	mes "• Sword (3h - 12k)";
	mes "• Katana (6h - 20k)";
	mes "• Claymore (12h - 35k)";
	mes "• Holy Avenger (1d - 100k)";
	next;
	
	mes "[Armors]";
	mes "• Cotton Shirt (1h - 3k)";
	mes "• Full Plate (3h - 10k)";
	mes "• Saint Robe (6h - 18k)";
	mes "• Glittering Clothes (12h - 30k)";
	next;
	
	mes "[Accessories]";
	mes "• Ring (1h - 2k)";
	mes "• Earring (3h - 8k)";
	mes "• Necklace (6h - 15k)";
	mes "• Glove (12h - 25k)";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_RentalInfo:
	mes "[Rental Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Rental System^000000";
	mes " ";
	mes "Rent powerful equipment";
	mes "for an affordable price!";
	next;
	
	mes "[Info]";
	mes "^FFD700How it works:^000000";
	mes "1. Choose an item";
	mes "2. Choose duration";
	mes "3. Pay rental fee";
	mes "4. Use normally";
	mes "5. Item disappears on expiration";
	next;
	
	mes "[Info]";
	mes "^0000FFAdvantages:^000000";
	mes "• Much cheaper than buying";
	mes "• Test before investing";
	mes "• Ideal for temporary events";
	mes "• No need to resell";
	mes "• Access to rare items";
	next;
	
	mes "[Info]";
	mes "^FF0000Warning:^000000";
	mes "• Item is removed AUTOMATICALLY";
	mes "• Cannot be traded/sold";
	mes "• Cannot refine rented item";
	mes "• Time counts even offline";
	mes "• No refund if not used";
	next;
	
	mes "[Info]";
	mes "^FFD700Tips:^000000";
	mes "• Track remaining time";
	mes "• Extend before expiration";
	mes "• Rent to test builds";
	mes "• Use for specific MVPs";
	next;
	
	mes "[Info]";
	mes "^00FF00Your Statistics:^000000";
	mes "• Total rented: " + #total_rentals + " times";
	mes "• Zeny spent: " + #total_rental_spent + "z";
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// AUXILIARY FUNCTIONS
//═══════════════════════════════════════════════════════════

function	script	F_FormatTime	{
	// Format seconds into readable string
	.@seconds = getarg(0);
	
	.@days = .@seconds / 86400;
	.@hours = (.@seconds % 86400) / 3600;
	.@minutes = (.@seconds % 3600) / 60;
	.@secs = .@seconds % 60;
	
	.@result$ = "";
	
	if (.@days > 0)
		.@result$ += .@days + "d ";
	if (.@hours > 0)
		.@result$ += .@hours + "h ";
	if (.@minutes > 0)
		.@result$ += .@minutes + "m ";
	if (.@secs > 0 || .@result$ == "")
		.@result$ += .@secs + "s";
	
	return .@result$;
}

function	script	F_FormatNumber	{
	// Format number with separators
	.@num = getarg(0);
	.@num$ = "" + .@num;
	
	// Simplified - return directly
	return .@num$;
}
```

---

## 📚 Summary

You learned:

✅ **rentitem** - Rent items with time limit  
✅ **Validations** - Zeny, weight, inventory  
✅ **Tracking** - Monitor active rentals  
✅ **Extension** - Extend time before expiration  
✅ **Auto-removal** - Automatic system  
✅ **Feedback** - Notifications and warnings  
✅ **Statistics** - Rental history  
✅ **Economy** - Accessible alternative  

### Mastery Checklist

- [ ] Do I implement rentitem correctly?
- [ ] Do I validate all conditions?
- [ ] Do I maintain rental tracking?
- [ ] Do I allow time extension?
- [ ] Do I provide adequate feedback?
- [ ] Do I balance rental prices?

---

**[→ Next Lesson: Production and Manufacturing](lesson-19-producao.md)**

[← Previous Lesson](lesson-17-trade-systems.md) | [Back to Module](README.md)
