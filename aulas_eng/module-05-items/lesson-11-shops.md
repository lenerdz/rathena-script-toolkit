# Lesson 11: Shops and Commerce Systems

## 🎯 Lesson Objective

Master rAthena's shop systems completely, from simple shops to advanced dynamic systems with progressive discounts, VIP programs, daily deals, and custom buy/sell events, creating immersive and profitable commerce experiences.

**Estimated duration:** 2h30  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lesson 10 (Storage)

---

## 📖 Types of Shops

### Real World Analogy

```
TYPES OF STORES:

1. Simple Store (shop)
   └─ Fixed price, no interaction
   └─ Like vending machine

2. Dynamic Store (callshop)
   └─ Prices can change
   └─ With interactive seller

3. Cash Shop (cashshop)
   └─ Premium currency
   └─ Like microtransactions

RAGNAROK = All types!
```

---

## 💡 Simple Shop

### Basic Syntax

```javascript
//═══════════════════════════════════════════════════════════
// BASIC SHOP
// Format: map,x,y,facing	shop	Name	Sprite,ItemID:Price,...
//═══════════════════════════════════════════════════════════

prontera,150,150,4	shop	Potion Seller	4_F_01,501:50,502:200,503:500

/*
ANATOMY:
┌──────────────────────────────────────────────────────────┐
│ prontera,150,150,4                                       │
│ └─ Location and direction                                │
├──────────────────────────────────────────────────────────┤
│ shop                                                     │
│ └─ Type (shop, cashshop, etc)                           │
├──────────────────────────────────────────────────────────┤
│ Potion Seller                                            │
│ └─ NPC name                                              │
├──────────────────────────────────────────────────────────┤
│ 4_F_01                                                   │
│ └─ Sprite                                                │
├──────────────────────────────────────────────────────────┤
│ 501:50,502:200,503:500                                   │
│ └─ ItemID:Price                                          │
│    ├─ 501 (Red Potion): 50z                             │
│    ├─ 502 (Orange Potion): 200z                         │
│    └─ 503 (Yellow Potion): 500z                         │
└──────────────────────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE: Equipment Shop
//═══════════════════════════════════════════════════════════

prontera,155,150,4	shop	Weapon Shop	4_M_01,1201:500,1101:300,1701:400

// 1201 = Knife (500z)
// 1101 = Sword (300z)
// 1701 = Bow (400z)

//═══════════════════════════════════════════════════════════
// EXAMPLE: Material Shop
//═══════════════════════════════════════════════════════════

prontera,160,150,4	shop	Material Shop	4_M_BARBER,909:10,914:5,938:20,7053:100

/*
NOTES:
- Interface opens automatically on click
- FIXED prices (don't change)
- Player can buy/sell
- No custom validations
- No dialog before opening
*/
```

### Cash Shop

```javascript
//═══════════════════════════════════════════════════════════
// CASHSHOP
// Format: ItemID:CashPrice#ItemID:PointPrice
//═══════════════════════════════════════════════════════════

prontera,165,150,4	cashshop	Premium Shop	4_F_KAFRA1,501:10#700:5,502:20#701:10

/*
FORMAT:
ItemID:CashPrice#ItemID:PointPrice

Example: 501:10#700:5
├─ 501 = Red Potion
├─ 10 = Price in Cash Points
├─ 700 = Alternative item (Red Gem)
└─ 5 = Price in Kafra Points

Player can buy with:
- Cash Points OR
- Kafra Points (if configured)
*/

//═══════════════════════════════════════════════════════════
// COMPLETE CASHSHOP
//═══════════════════════════════════════════════════════════

prontera,165,150,4	cashshop	VIP Shop	4_F_KAFRA2,
	// Consumables
	501:5,    // Red Potion - 5 cash
	502:10,   // Orange Potion - 10 cash
	503:20,   // Yellow Potion - 20 cash
	// Equipment
	5001:100, // Headgear - 100 cash
	5002:150, // Wings - 150 cash
	// Special
	7227:50;  // Key - 50 cash
```

---

## 🔄 Dynamic Shop

### callshop and npcshopattach

```javascript
//═══════════════════════════════════════════════════════════
// DYNAMIC SHOP
// Allows interaction BEFORE opening and events DURING purchase
//═══════════════════════════════════════════════════════════

// STEP 1: Create "invisible" shop (no location)
-	shop	MyDynamicShop	-1,501:50,502:200,503:500

// STEP 2: Create NPC that opens the shop
prontera,150,150,4	script	Dynamic Seller	4_M_MERCHANT	{
	mes "[Seller]";
	mes "Welcome to my store!";
	mes " ";
	mes "Special offers today!";
	next;
	
	mes "[Seller]";
	mes "Would you like to see the products?";
	
	if (select("Yes:No") == 2) {
		mes "[Seller]";
		mes "Come back anytime!";
		close;
	}
	
	mes "[Seller]";
	mes "Opening store...";
	close2;
	
	// Open shop
	callshop "MyDynamicShop", 0;
	// 0 = buy mode, 1 = sell mode
	
	// Attach to receive events
	npcshopattach "MyDynamicShop";
	
	end;

//═══════════════════════════════════════════════════════════
// SHOP EVENTS
//═══════════════════════════════════════════════════════════

OnBuyItem:
	// Executed AFTER successful purchase
	
	mes "[Seller]";
	mes "Thank you for your purchase!";
	close;

OnSellItem:
	// Executed AFTER successful sale
	
	mes "[Seller]";
	mes "Thank you for selling!";
	close;
}

//═══════════════════════════════════════════════════════════
// PURCHASE ARRAYS
// Available in OnBuyItem
//═══════════════════════════════════════════════════════════

/*
@bought_nameid[]    = IDs of purchased items
@bought_quantity[]  = Quantities
@bought_amount      = Number of different types purchased

Example:
Player buys:
- 10x Red Potion (501)
- 5x Orange Potion (502)

Result:
@bought_nameid[0] = 501
@bought_quantity[0] = 10
@bought_nameid[1] = 502
@bought_quantity[1] = 5
@bought_amount = 2
*/
```

---

## 🎓 Complete Project: Advanced Merchant System

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED MERCHANT SYSTEM
// Shop with VIP, discounts, daily deals and statistics
//═══════════════════════════════════════════════════════════

// Base shop
-	shop	AdvancedShop	-1,501:50,502:200,503:500,505:1000,909:10,914:5,984:2500,985:2000

// Daily deals shop
-	shop	DailyDealsShop	-1,501:35,502:140,503:350,909:7

prontera,150,150,4	script	Advanced Merchant	4_M_MERCHANT	{
	
	mes "[Advanced Merchant]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  PREMIUM TRADING POST    ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Special offers and VIP program!";
	next;
	
	while(1) {
		mes "[Merchant]";
		mes "What do you want?";
		
		.@menu$ = "View Store:Daily Deals:";
		
		if (#merchant_vip) {
			.@menu$ += "VIP Status:";
		}
		else {
			.@menu$ += "VIP Program:";
		}
		
		.@menu$ += "Statistics:Info:Exit";
		
		switch(select(.@menu$)) {
		case 1:
			callsub(S_OpenShop);
			break;
		case 2:
			callsub(S_DailyDeals);
			break;
		case 3:
			if (#merchant_vip) {
				callsub(S_VIPStatus);
			}
			else {
				callsub(S_BecomeVIP);
			}
			break;
		case 4:
			callsub(S_Stats);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Merchant]";
			mes "Come back anytime!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Open Shop
//═══════════════════════════════════════════════════════════

S_OpenShop:
	mes "[Main Store]";
	
	// Calculate VIP discount
	.@discount = 0;
	
	if (#merchant_vip) {
		// VIP Level (1-5)
		.@vip_level = (#merchant_vip_exp / 1000) + 1;
		if (.@vip_level > 5) .@vip_level = 5;
		
		// 5% per level
		.@discount = .@vip_level * 5;
		
		mes "^FFD700★ VIP Level " + .@vip_level + "^000000";
		mes "^00FF00Discount: " + .@discount + "%^000000";
		mes " ";
	}
	
	mes "Opening store...";
	close2;
	
	// Note: Discounts in native shops require
	// source modification. This is a conceptual example.
	// In production, use custom purchase system
	// or source plugins.
	
	callshop "AdvancedShop", 0;
	npcshopattach "AdvancedShop";
	
	end;

//═══════════════════════════════════════════════════════════
// SUB: Daily Deals
//═══════════════════════════════════════════════════════════

S_DailyDeals:
	mes "[Daily Deals]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Generate deals based on day of month
	.@day = gettime(GETTIME_DAYOFMONTH);
	.@seed = .@day % 3;  // 0, 1 or 2
	
	switch (.@seed) {
	case 0:  // Potion Day
		mes "^00FF00★ POTION DAY! ★^000000";
		mes " ";
		mes "All potions with ^FFD70030% OFF^000000!";
		mes " ";
		mes "• Red Potion: ^00FF0035z^000000 ^777777(50z)^000000";
		mes "• Orange Potion: ^00FF00140z^000000 ^777777(200z)^000000";
		mes "• Yellow Potion: ^00FF00350z^000000 ^777777(500z)^000000";
		break;
		
	case 1:  // Material Day
		mes "^0000FF★ MATERIAL DAY! ★^000000";
		mes " ";
		mes "Materials with ^FFD70030% OFF^000000!";
		mes " ";
		mes "• Jellopy: ^00FF007z^000000 ^777777(10z)^000000";
		mes "• Fluff: ^00FF003z^000000 ^777777(5z)^000000";
		break;
		
	case 2:  // Equipment Day
		mes "^FF00FF★ EQUIPMENT DAY! ★^000000";
		mes " ";
		mes "Basic equipment with ^FFD70025% OFF^000000!";
		mes " ";
		mes "• Knife: ^00FF00300z^000000 ^777777(400z)^000000";
		mes "• Cotton Shirt: ^00FF0075z^000000 ^777777(100z)^000000";
		break;
	}
	
	next;
	
	mes "[Deals]";
	mes "Would you like to see the deals store?";
	
	if (select("Yes:No") == 1) {
		mes "[Deals]";
		mes "Opening special store...";
		close2;
		
		callshop "DailyDealsShop", 0;
		npcshopattach "DailyDealsShop";
		end;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Become VIP
//═══════════════════════════════════════════════════════════

S_BecomeVIP:
	mes "[VIP Program]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700VIP Benefits:^000000";
	mes " ";
	mes "• Progressive discounts";
	mes "  └─ 5% per level (max 25%)";
	mes " ";
	mes "• Earn EXP by buying";
	mes "  └─ 1 EXP per 1k Zeny spent";
	mes " ";
	mes "• Access to exclusive items";
	mes " ";
	mes "• Priority in events";
	next;
	
	mes "[VIP Program]";
	mes "^FFD700One-time cost: 100,000 Zeny^000000";
	mes " ";
	mes "Would you like to become VIP?";
	
	if (select("Yes:No") == 2) {
		mes "[VIP Program]";
		mes "Think about it!";
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < 100000) {
		mes "[VIP Program]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: 100,000z";
		mes "You have: " + Zeny + "z";
		next;
		return;
	}
	
	// Process
	Zeny -= 100000;
	#merchant_vip = 1;
	#merchant_vip_exp = 0;
	
	mes "[VIP Program]";
	mes "^00FF00WELCOME TO VIP!^000000";
	mes " ";
	mes "You now have ^FFD7005% discount^000000!";
	mes " ";
	mes "Buy more to level up!";
	
	announce strcharinfo(0) + " became VIP at Advanced Merchant!", bc_self;
	specialeffect2 EF_ANGEL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: VIP Status
//═══════════════════════════════════════════════════════════

S_VIPStatus:
	.@level = (#merchant_vip_exp / 1000) + 1;
	if (.@level > 5) .@level = 5;
	
	.@discount = .@level * 5;
	.@next_level_exp = .@level * 1000;
	.@exp_in_level = #merchant_vip_exp - ((.@level - 1) * 1000);
	.@exp_needed = .@next_level_exp - #merchant_vip_exp;
	
	mes "[VIP Status]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700★ VIP Level " + .@level + "/5 ★^000000";
	mes " ";
	mes "Current discount: ^00FF00" + .@discount + "%^000000";
	mes "EXP: " + #merchant_vip_exp;
	
	if (.@level < 5) {
		mes "Next level: " + .@exp_needed + " EXP";
		mes " ";
		
		// Progress bar
		.@percent = (.@exp_in_level * 100) / 1000;
		.@bars = .@percent / 10;
		
		.@bar$ = "[";
		for (.@i = 0; .@i < 10; .@i++) {
			.@bar$ += (.@i < .@bars) ? "█" : "░";
		}
		.@bar$ += "]";
		
		mes .@bar$ + " " + .@percent + "%";
	}
	else {
		mes " ";
		mes "^FFD700MAX LEVEL!^000000";
		mes "Maximum discount reached!";
	}
	
	next;
	
	mes "[VIP Status]";
	mes "^0000FFHow to earn EXP:^000000";
	mes " ";
	mes "Buy from the store!";
	mes "• 1,000z spent = 1 EXP";
	mes "• 1,000 EXP = +1 Level";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Statistics
//═══════════════════════════════════════════════════════════

S_Stats:
	mes "[Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "Total spent: ^FFD700" + #merchant_total_spent + "z^000000";
	mes "Items bought: ^00FF00" + #merchant_items_bought + "^000000";
	mes "Purchases made: " + #merchant_purchase_count;
	mes " ";
	
	if (#merchant_vip) {
		.@level = (#merchant_vip_exp / 1000) + 1;
		if (.@level > 5) .@level = 5;
		
		mes "^FFD700VIP Level " + .@level + "^000000";
		mes "Total savings: ~" + (#merchant_total_spent * (.@level * 5) / 100) + "z";
	}
	else {
		mes "^777777Not VIP^000000";
		mes "Become VIP to save!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Advanced Commerce System^000000";
	mes " ";
	mes "We offer:";
	mes "• Complete main store";
	mes "• Rotating daily deals";
	mes "• VIP program with benefits";
	next;
	
	mes "[Info]";
	mes "^FFD700Daily Deals:^000000";
	mes " ";
	mes "Change daily!";
	mes "Visit every day to";
	mes "take advantage of special discounts!";
	next;
	
	mes "[Info]";
	mes "^0000FFVIP System:^000000";
	mes " ";
	mes "Earn EXP by buying and";
	mes "unlock bigger discounts!";
	mes " ";
	mes "Maximum: ^FFD70025% OFF^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// EVENT: OnBuyItem
//═══════════════════════════════════════════════════════════

OnBuyItem:
	// Calculate total cost
	.@total_cost = 0;
	.@total_items = 0;
	
	for (.@i = 0; .@i < getarraysize(@bought_nameid); .@i++) {
		.@item_id = @bought_nameid[.@i];
		.@amount = @bought_quantity[.@i];
		
		// Get base price
		.@price = getiteminfo(.@item_id, 0);  // Buy price
		.@total_cost += (.@price * .@amount);
		.@total_items += .@amount;
	}
	
	// Add to statistics
	#merchant_total_spent += .@total_cost;
	#merchant_items_bought += .@total_items;
	#merchant_purchase_count++;
	
	// Add VIP EXP
	if (#merchant_vip) {
		.@exp_gain = .@total_cost / 1000;  // 1 EXP per 1k Zeny
		
		if (.@exp_gain > 0) {
			.@old_level = (#merchant_vip_exp / 1000) + 1;
			
			#merchant_vip_exp += .@exp_gain;
			
			.@new_level = (#merchant_vip_exp / 1000) + 1;
			if (.@new_level > 5) .@new_level = 5;
			
			// Feedback
			dispbottom "VIP EXP: +" + .@exp_gain + " (Total: " + #merchant_vip_exp + ")";
			
			// Check level up
			if (.@new_level > .@old_level && .@new_level <= 5) {
				.@new_discount = .@new_level * 5;
				
				announce "Your VIP leveled up to " + .@new_level + "! Discount: " + .@new_discount + "%", bc_self | bc_blue;
				specialeffect2 EF_BLESSING;
			}
		}
	}
	
	end;

OnSellItem:
	// Player sold items
	dispbottom "Thank you for selling!";
	end;
}
```

---

## 🛒 Custom Buy/Sell System

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM TRADING SYSTEM
// Fully custom system (no native shop)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Custom Trader	4_F_MERCHANT	{
	
	mes "[Custom Trader]";
	mes "I buy and sell items!";
	next;
	
	while(1) {
		mes "[Trader]";
		mes "What do you want?";
		
		switch(select("Buy:Sell:Prices:Exit")) {
		case 1:
			callsub(S_BuyMenu);
			break;
		case 2:
			callsub(S_SellMenu);
			break;
		case 3:
			callsub(S_PriceList);
			break;
		case 4:
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Buy Menu
//═══════════════════════════════════════════════════════════

S_BuyMenu:
	mes "[Buy]";
	mes "What would you like to buy?";
	
	// Item list
	setarray .@items[0], 501, 502, 503;
	setarray .@prices[0], 50, 200, 500;
	setarray .@names$[0], "Red Potion", "Orange Potion", "Yellow Potion";
	
	.@menu$ = "";
	for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
		.@menu$ += .@names$[.@i] + " (" + .@prices[.@i] + "z):";
	}
	.@menu$ += "Back";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= getarraysize(.@items)) {
		next;
		return;
	}
	
	// Process purchase
	.@item = .@items[.@choice];
	.@price = .@prices[.@choice];
	.@name$ = .@names$[.@choice];
	
	mes "[Buy]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Price: ^FFD700" + .@price + "z^000000";
	mes " ";
	mes "Quantity? (max 100)";
	
	input .@amount, 1, 100;
	
	.@total = .@price * .@amount;
	
	mes "[Buy]";
	mes .@name$ + " x" + .@amount;
	mes "Total: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		next;
		return;
	}
	
	// Validations
	if (Zeny < .@total) {
		mes "[Buy]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	if (!checkweight(.@item, .@amount)) {
		mes "[Buy]";
		mes "^FF0000Insufficient weight!^000000";
		next;
		return;
	}
	
	// Transaction
	Zeny -= .@total;
	getitem .@item, .@amount;
	
	mes "[Buy]";
	mes "^00FF00Purchase completed!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Sell Menu
//═══════════════════════════════════════════════════════════

S_SellMenu:
	mes "[Sell]";
	mes "I buy the following items:";
	mes " ";
	
	// Purchase table
	setarray .@buy_items[0], 909, 914, 705;
	setarray .@buy_prices[0], 5, 3, 10;
	setarray .@buy_names$[0], "Jellopy", "Fluff", "Clover";
	
	for (.@i = 0; .@i < getarraysize(.@buy_items); .@i++) {
		mes "• " + .@buy_names$[.@i] + ": ^FFD700" + .@buy_prices[.@i] + "z^000000";
	}
	
	next;
	
	// Check what player has
	.@menu$ = "";
	cleararray .@available[0], 0, 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@buy_items); .@i++) {
		.@has = countitem(.@buy_items[.@i]);
		
		if (.@has > 0) {
			.@menu$ += .@buy_names$[.@i] + " (x" + .@has + "):";
			.@available[.@count] = .@i;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Sell]";
		mes "^FF0000You have nothing to sell!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	// Process sale
	.@idx = .@available[.@choice];
	.@item = .@buy_items[.@idx];
	.@price = .@buy_prices[.@idx];
	.@name$ = .@buy_names$[.@idx];
	.@has = countitem(.@item);
	
	mes "[Sell]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Price: ^FFD700" + .@price + "z^000000 each";
	mes "You have: " + .@has;
	mes " ";
	mes "Quantity?";
	
	input .@amount, 1, .@has;
	
	.@total = .@price * .@amount;
	
	mes "[Sell]";
	mes .@name$ + " x" + .@amount;
	mes "You'll receive: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		next;
		return;
	}
	
	// Transaction
	delitem .@item, .@amount;
	Zeny += .@total;
	
	mes "[Sell]";
	mes "^00FF00Sale completed!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Price List
//═══════════════════════════════════════════════════════════

S_PriceList:
	mes "[Price List]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00SELLING:^000000";
	mes "• Red Potion: 50z";
	mes "• Orange Potion: 200z";
	mes "• Yellow Potion: 500z";
	next;
	
	mes "[Price List]";
	mes "^FFD700BUYING:^000000";
	mes "• Jellopy: 5z";
	mes "• Fluff: 3z";
	mes "• Clover: 10z";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **shop** - Simple store with fixed prices  
✅ **cashshop** - Cash/premium points store  
✅ **callshop** - Open shop dynamically  
✅ **npcshopattach** - OnBuyItem/OnSellItem events  
✅ **@bought_nameid[]** - Purchase arrays  
✅ **VIP System** - Progressive discounts  
✅ **Daily deals** - Rotating offers  
✅ **Custom trading** - Fully custom system  

### Mastery Checklist

- [ ] Can I create simple shops?
- [ ] Do I understand the difference between shop and callshop?
- [ ] Do I use npcshopattach for events?
- [ ] Do I implement discount system?
- [ ] Do I create rotating daily deals?
- [ ] Do I make custom buy/sell system?

---

**[→ Next Lesson: Enchantment](lesson-12-enchantment.md)**

[← Previous Lesson](lesson-10-storage.md) | [Back to Module](README.md)
