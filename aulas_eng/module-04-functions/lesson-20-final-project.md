# Lesson 20: Final Project - Complete Economy System

## 🎯 Lesson Objective

Create a complete economy system integrating EVERYTHING we learned in the previous 19 lessons: functions, time, probability, strings, arrays, mathematics, validation, error handling, debug, performance, patterns, and refactoring.

**Estimated duration:** 4h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-19

---

## 📖 Project Overview

### What Will We Build?

**Dynamic Economy System** with:

- ✅ Shop with dynamic prices (supply/demand)
- ✅ Bank with interest and investments
- ✅ Item auction between players
- ✅ Stock market
- ✅ Credit/loan system
- ✅ Statistics and reports
- ✅ Random economic events

### Architecture

```
ECONOMY SYSTEM
═══════════════════

┌─────────────────────────────────────┐
│         ECONOMY CORE                │
│  (Central management)               │
├─────────────────────────────────────┤
│  • Dynamic prices                   │
│  • Interest rate                    │
│  • Inflation/Deflation              │
│  • Economic events                  │
└─────────────────────────────────────┘
         │
         ├──────┬──────┬──────┬──────┐
         │      │      │      │      │
     ┌───▼───┐ ┌▼────┐ ┌▼────┐ ┌▼────┐
     │ Shop  │ │Bank │ │Auction│ │Stocks│
     └───────┘ └─────┘ └──────┘ └──────┘
```

---

## 💡 Part 1: Economy Core

```javascript
//═══════════════════════════════════════════════════════════
// ECONOMY CORE - CENTRAL SYSTEM
//═══════════════════════════════════════════════════════════

-	script	EconomyCore	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// INITIAL SETTINGS
	// ══════════════════════════════════════════════════════
	
	// Base interest rate (1% per day)
	$economy_interest_rate = 100;  // 1.00% (base 10000)
	
	// Current inflation (0%)
	$economy_inflation = 0;
	
	// Tracked items (base price and stock)
	setarray $economy_items[0], 501, 502, 503, 504, 505;
	setarray $economy_base_price[0], 50, 200, 500, 1200, 2000;
	setarray $economy_stock[0], 100, 100, 100, 100, 100;
	setarray $economy_demand[0], 50, 50, 50, 50, 50;  // 0-100
	
	$economy_total_items = 5;
	
	// Stock market
	setarray $stock_names$[0], "MineralCorp", "PotionInc", "WeaponWorks";
	setarray $stock_price[0], 1000, 1500, 2000;
	setarray $stock_trend[0], 0, 0, 0;  // -1 down, 0 stable, 1 up
	
	$total_stocks = 3;
	
	// Initialize
	announce "Economy System initialized!", bc_all;
	
	// Main loop
	donpcevent "EconomyCore::OnUpdate";
	
	end;

OnUpdate:
	// ══════════════════════════════════════════════════════
	// PERIODIC UPDATE (EVERY HOUR)
	// ══════════════════════════════════════════════════════
	
	// Update prices based on supply/demand
	callsub(L_UpdatePrices);
	
	// Update stock market
	callsub(L_UpdateStocks);
	
	// Random events
	callsub(L_RandomEvents);
	
	// Next update in 1 hour
	sleep 3600000;
	donpcevent "EconomyCore::OnUpdate";
	
	end;

L_UpdatePrices:
	// ══════════════════════════════════════════════════════
	// UPDATE DYNAMIC PRICES
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		// Formula: Price = Base * (Demand / Stock)
		.@base = $economy_base_price[.@i];
		.@stock = $economy_stock[.@i];
		.@demand = $economy_demand[.@i];
		
		// Avoid division by zero
		if (.@stock < 1) .@stock = 1;
		
		// Calculate multiplier (0.5x to 2.0x)
		.@multiplier = (100 + .@demand) / (100 + .@stock);
		
		// Limit variation
		if (.@multiplier < 50) .@multiplier = 50;   // Min 0.5x
		if (.@multiplier > 200) .@multiplier = 200; // Max 2.0x
		
		// Apply
		$economy_current_price[.@i] = (.@base * .@multiplier) / 100;
	}
	
	return;

L_UpdateStocks:
	// ══════════════════════════════════════════════════════
	// UPDATE STOCK MARKET
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		// Random change (-5% to +5%)
		.@change = rand(-5, 5);
		
		// Apply trend
		if ($stock_trend[.@i] == 1) {
			.@change += rand(0, 3);  // Upward trend
		}
		else if ($stock_trend[.@i] == -1) {
			.@change -= rand(0, 3);  // Downward trend
		}
		
		// Apply change
		.@new_price = $stock_price[.@i] + (($stock_price[.@i] * .@change) / 100);
		
		// Ensure minimum
		if (.@new_price < 100) .@new_price = 100;
		
		$stock_price[.@i] = .@new_price;
		
		// Change trend randomly
		if (rand(100) < 10) {  // 10% chance
			$stock_trend[.@i] = rand(-1, 1);
		}
	}
	
	return;

L_RandomEvents:
	// ══════════════════════════════════════════════════════
	// RANDOM ECONOMIC EVENTS
	// ══════════════════════════════════════════════════════
	
	.@event_chance = rand(100);
	
	if (.@event_chance < 5) {
		// 5% - Economic Boom
		callsub(L_EventBoom);
	}
	else if (.@event_chance < 10) {
		// 5% - Recession
		callsub(L_EventRecession);
	}
	else if (.@event_chance < 15) {
		// 5% - Item Scarcity
		callsub(L_EventScarcity);
	}
	
	return;

L_EventBoom:
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  ECONOMIC BOOM!                  ║", bc_all;
	announce "║  All prices dropped 20%!         ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	// Temporarily reduce base prices
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		$economy_base_price[.@i] = ($economy_base_price[.@i] * 80) / 100;
	}
	
	return;

L_EventRecession:
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  RECESSION!                      ║", bc_all;
	announce "║  Interest rates increased!       ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	$economy_interest_rate += 50;  // +0.5%
	
	return;

L_EventScarcity:
	.@item_idx = rand($economy_total_items);
	.@item_id = $economy_items[.@item_idx];
	
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  ITEM SCARCITY!                  ║", bc_all;
	announce "║  " + getitemname(.@item_id) + " is scarce!     ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	// Drastically reduce stock
	$economy_stock[.@item_idx] = $economy_stock[.@item_idx] / 2;
	
	return;
}

// ═══════════════════════════════════════════════════════════
// PUBLIC FUNCTIONS
// ═══════════════════════════════════════════════════════════

function	script	GetItemPrice	{
	.@item_id = getarg(0);
	
	// Find index
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			return $economy_current_price[.@i];
		}
	}
	
	return 0;  // Item not found
}

function	script	BuyFromEconomy	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	
	// Find index
	.@idx = -1;
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) return 0;
	
	// Check stock
	if ($economy_stock[.@idx] < .@quantity) return 0;
	
	// Calculate cost
	.@price = $economy_current_price[.@idx];
	.@total_cost = .@price * .@quantity;
	
	// Check Zeny
	if (Zeny < .@total_cost) return 0;
	
	// Execute transaction
	Zeny -= .@total_cost;
	getitem .@item_id, .@quantity;
	
	// Update stock and demand
	$economy_stock[.@idx] -= .@quantity;
	$economy_demand[.@idx] += (.@quantity / 10);  // Increase demand
	
	// Limit demand
	if ($economy_demand[.@idx] > 100) $economy_demand[.@idx] = 100;
	
	return 1;
}

function	script	SellToEconomy	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	
	// Find index
	.@idx = -1;
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) return 0;
	
	// Check if has item
	if (countitem(.@item_id) < .@quantity) return 0;
	
	// Calculate sell value (70% of price)
	.@price = $economy_current_price[.@idx];
	.@sell_price = (.@price * 70) / 100;
	.@total_value = .@sell_price * .@quantity;
	
	// Execute transaction
	delitem .@item_id, .@quantity;
	Zeny += .@total_value;
	
	// Update stock and demand
	$economy_stock[.@idx] += .@quantity;
	$economy_demand[.@idx] -= (.@quantity / 10);  // Decrease demand
	
	// Limit demand
	if ($economy_demand[.@idx] < 0) $economy_demand[.@idx] = 0;
	
	return 1;
}
```

---

## 📊 Part 2: Dynamic Shop

```javascript
//═══════════════════════════════════════════════════════════
// SHOP WITH DYNAMIC PRICES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dynamic Shop	4_M_MERCHANT	{
	
	mes "[Dynamic Shop]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   DYNAMIC SHOP             ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Prices change based on";
	mes "supply and demand!";
	next;
	
L_Menu:
	mes "[Dynamic Shop]";
	mes "What would you like to do?";
	next;
	
	switch(select("View Prices:Buy:Sell:Trends:Exit")) {
		case 1: callsub(L_ViewPrices); break;
		case 2: callsub(L_Buy); break;
		case 3: callsub(L_Sell); break;
		case 4: callsub(L_Trends); break;
		case 5: close;
	}
	
	goto L_Menu;

L_ViewPrices:
	// ══════════════════════════════════════════════════════
	// SHOW CURRENT PRICES
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Current Prices:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = $economy_current_price[.@i];
		.@stock = $economy_stock[.@i];
		
		.@name$ = getitemname(.@item_id);
		
		// Stock indicator
		.@stock_indicator$ = "";
		if (.@stock < 20) .@stock_indicator$ = " ^FF0000[LOW]^000000";
		else if (.@stock > 80) .@stock_indicator$ = " ^00FF00[HIGH]^000000";
		
		mes ((.@i + 1) + ". ^FFD700" + .@name$ + "^000000");
		mes "   Price: " + .@price + "z" + .@stock_indicator$;
		mes "   Stock: " + .@stock;
	}
	
	next;
	return;

L_Buy:
	// ══════════════════════════════════════════════════════
	// BUY ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Choose item:";
	next;
	
	// Build menu
	.@menu$ = "";
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = $economy_current_price[.@i];
		.@name$ = getitemname(.@item_id);
		
		.@menu$ += .@name$ + " (" + .@price + "z)";
		if (.@i < $economy_total_items - 1) .@menu$ += ":";
	}
	.@menu$ += ":Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= $economy_total_items) {
		return;
	}
	
	.@item_id = $economy_items[.@choice];
	.@price = $economy_current_price[.@choice];
	
	mes "[Dynamic Shop]";
	mes "Quantity? (1-99)";
	next;
	
	input .@quantity, 1, 99;
	
	// Validate and execute purchase
	if (!callfunc("BuyFromEconomy", .@item_id, .@quantity)) {
		mes "[Dynamic Shop]";
		mes "^FF0000Purchase failed!^000000";
		mes " ";
		mes "Check:";
		mes "• Enough Zeny?";
		mes "• Stock available?";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "^00FF00Purchase complete!^000000";
	mes " ";
	mes "Item: " + getitemname(.@item_id);
	mes "Quantity: " + .@quantity;
	mes "Total: " + (.@price * .@quantity) + "z";
	
	next;
	return;

L_Sell:
	// ══════════════════════════════════════════════════════
	// SELL ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Sell which item?";
	mes "^777777(We pay 70% of price)^000000";
	next;
	
	// Menu similar to L_Buy
	.@menu$ = "";
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = ($economy_current_price[.@i] * 70) / 100;
		.@name$ = getitemname(.@item_id);
		.@has = countitem(.@item_id);
		
		.@menu$ += .@name$ + " (" + .@price + "z) [" + .@has + "]";
		if (.@i < $economy_total_items - 1) .@menu$ += ":";
	}
	.@menu$ += ":Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= $economy_total_items) {
		return;
	}
	
	.@item_id = $economy_items[.@choice];
	.@sell_price = ($economy_current_price[.@choice] * 70) / 100;
	.@has = countitem(.@item_id);
	
	if (.@has == 0) {
		mes "[Dynamic Shop]";
		mes "^FF0000You don't have this item!^000000";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "Quantity? (1-" + .@has + ")";
	next;
	
	input .@quantity, 1, .@has;
	
	// Execute sale
	if (!callfunc("SellToEconomy", .@item_id, .@quantity)) {
		mes "[Dynamic Shop]";
		mes "^FF0000Sale failed!^000000";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "^00FF00Sale complete!^000000";
	mes " ";
	mes "Item: " + getitemname(.@item_id);
	mes "Quantity: " + .@quantity;
	mes "Total received: " + (.@sell_price * .@quantity) + "z";
	
	next;
	return;

L_Trends:
	// ══════════════════════════════════════════════════════
	// SHOW TRENDS
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Market Analysis:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@stock = $economy_stock[.@i];
		.@demand = $economy_demand[.@i];
		
		.@name$ = getitemname(.@item_id);
		
		// Analysis
		.@trend$ = "Stable";
		if (.@demand > 70) .@trend$ = "^00FF00High demand^000000";
		else if (.@demand < 30) .@trend$ = "^FF0000Low demand^000000";
		
		if (.@stock < 30) .@trend$ += " / ^FF0000Scarce^000000";
		else if (.@stock > 80) .@trend$ += " / ^00FF00Abundant^000000";
		
		mes "• ^FFD700" + .@name$ + "^000000";
		mes "  " + .@trend$;
	}
	
	mes " ";
	mes "^777777Tip: Buy when abundant,^000000";
	mes "^777777sell when scarce!^000000";
	
	next;
	return;
}
```

---

## 🔢 Part 3: Bank System

```javascript
//═══════════════════════════════════════════════════════════
// BANK WITH INTEREST
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Bank	4_M_MANAGER	{
	
	mes "[Bank]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   RAGNAROK BANK            ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Keep your Zeny safe";
	mes "and earn interest!";
	next;
	
L_Menu:
	mes "[Bank]";
	mes "Balance: ^FFD700" + #bank_balance + "z^000000";
	mes " ";
	mes "Interest rate: ^00FF00" + ($economy_interest_rate / 100) + "." + ($economy_interest_rate % 100) + "%^000000 per day";
	next;
	
	switch(select("Deposit:Withdraw:Invest:View Investments:Exit")) {
		case 1: callsub(L_Deposit); break;
		case 2: callsub(L_Withdraw); break;
		case 3: callsub(L_Invest); break;
		case 4: callsub(L_ViewInvestments); break;
		case 5: close;
	}
	
	goto L_Menu;

L_Deposit:
	// ══════════════════════════════════════════════════════
	// DEPOSIT
	// ══════════════════════════════════════════════════════
	
	mes "[Bank]";
	mes "How much to deposit?";
	mes " ";
	mes "You have: ^FFD700" + Zeny + "z^000000";
	next;
	
	input .@amount;
	
	// Validate
	if (.@amount <= 0) {
		mes "[Bank]";
		mes "^FF0000Invalid amount!^000000";
		next;
		return;
	}
	
	if (Zeny < .@amount) {
		mes "[Bank]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Execute
	Zeny -= .@amount;
	#bank_balance += .@amount;
	#bank_last_update = gettimetick(2);
	
	mes "[Bank]";
	mes "^00FF00Deposit complete!^000000";
	mes " ";
	mes "Amount: " + .@amount + "z";
	mes "New balance: ^FFD700" + #bank_balance + "z^000000";
	
	next;
	return;

L_Withdraw:
	// ══════════════════════════════════════════════════════
	// WITHDRAW (WITH INTEREST)
	// ══════════════════════════════════════════════════════
	
	// Calculate accumulated interest
	callsub(L_CalculateInterest);
	
	mes "[Bank]";
	mes "How much to withdraw?";
	mes " ";
	mes "Balance: ^FFD700" + #bank_balance + "z^000000";
	next;
	
	input .@amount;
	
	// Validate
	if (.@amount <= 0) {
		mes "[Bank]";
		mes "^FF0000Invalid amount!^000000";
		next;
		return;
	}
	
	if (#bank_balance < .@amount) {
		mes "[Bank]";
		mes "^FF0000Insufficient balance!^000000";
		next;
		return;
	}
	
	// Execute
	#bank_balance -= .@amount;
	Zeny += .@amount;
	
	mes "[Bank]";
	mes "^00FF00Withdrawal complete!^000000";
	mes " ";
	mes "Amount: " + .@amount + "z";
	mes "New balance: ^FFD700" + #bank_balance + "z^000000";
	
	next;
	return;

L_CalculateInterest:
	// ══════════════════════════════════════════════════════
	// CALCULATE INTEREST
	// ══════════════════════════════════════════════════════
	
	if (#bank_balance == 0) return;
	if (#bank_last_update == 0) {
		#bank_last_update = gettimetick(2);
		return;
	}
	
	.@now = gettimetick(2);
	.@elapsed = .@now - #bank_last_update;
	.@days = .@elapsed / 86400;  // Seconds → days
	
	if (.@days < 1) return;  // Less than 1 day
	
	// Calculate compound interest
	// Final_value = Initial_value * (1 + rate)^days
	.@interest_rate = $economy_interest_rate;  // Ex: 100 = 1.00%
	
	.@multiplier = 10000;  // Base for calculation
	
	for (.@i = 0; .@i < .@days; .@i++) {
		.@multiplier = (.@multiplier * (10000 + .@interest_rate)) / 10000;
	}
	
	.@new_balance = (#bank_balance * .@multiplier) / 10000;
	.@interest_earned = .@new_balance - #bank_balance;
	
	if (.@interest_earned > 0) {
		#bank_balance = .@new_balance;
		#bank_last_update = .@now;
		
		dispbottom "You earned " + .@interest_earned + "z in interest!";
	}
	
	return;

L_Invest:
	// ══════════════════════════════════════════════════════
	// INVEST IN STOCKS
	// ══════════════════════════════════════════════════════
	
	mes "[Bank - Investments]";
	mes "^FFD700Stock Market:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		.@name$ = $stock_names$[.@i];
		.@price = $stock_price[.@i];
		
		mes ((.@i + 1) + ". " + .@name$);
		mes "   Price: " + .@price + "z/share";
	}
	
	mes " ";
	mes "Choose a stock:";
	next;
	
	.@choice = select($stock_names$[0] + ":" + $stock_names$[1] + ":" + $stock_names$[2] + ":Cancel") - 1;
	
	if (.@choice >= $total_stocks) return;
	
	.@stock_price = $stock_price[.@choice];
	
	mes "[Bank - Investments]";
	mes "How many shares to buy?";
	mes " ";
	mes "Price: " + .@stock_price + "z/share";
	mes "Your Zeny: " + Zeny + "z";
	next;
	
	input .@quantity, 1, 100;
	
	.@total_cost = .@stock_price * .@quantity;
	
	// Validate
	if (Zeny < .@total_cost) {
		mes "[Bank - Investments]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Execute
	Zeny -= .@total_cost;
	
	// Store investment (simplified)
	#stock_owned[.@choice] += .@quantity;
	#stock_buy_price[.@choice] = .@stock_price;
	
	mes "[Bank - Investments]";
	mes "^00FF00Investment complete!^000000";
	mes " ";
	mes "Stock: " + $stock_names$[.@choice];
	mes "Quantity: " + .@quantity;
	mes "Total: " + .@total_cost + "z";
	
	next;
	return;

L_ViewInvestments:
	// ══════════════════════════════════════════════════════
	// VIEW INVESTMENTS
	// ══════════════════════════════════════════════════════
	
	mes "[Bank - Investments]";
	mes "^FFD700Your Investments:^000000";
	mes " ";
	
	.@total_value = 0;
	.@has_investments = 0;
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		if (#stock_owned[.@i] > 0) {
			.@has_investments = 1;
			
			.@name$ = $stock_names$[.@i];
			.@quantity = #stock_owned[.@i];
			.@buy_price = #stock_buy_price[.@i];
			.@current_price = $stock_price[.@i];
			
			.@value = .@current_price * .@quantity;
			.@profit = (.@current_price - .@buy_price) * .@quantity;
			
			.@total_value += .@value;
			
			mes "• ^FFD700" + .@name$ + "^000000";
			mes "  Quantity: " + .@quantity;
			mes "  Buy price: " + .@buy_price + "z";
			mes "  Current price: " + .@current_price + "z";
			mes "  Total value: " + .@value + "z";
			
			if (.@profit > 0) {
				mes "  Profit: ^00FF00+" + .@profit + "z^000000";
			}
			else if (.@profit < 0) {
				mes "  Loss: ^FF0000" + .@profit + "z^000000";
			}
			
			mes " ";
		}
	}
	
	if (!.@has_investments) {
		mes "You have no investments.";
	}
	else {
		mes "^FFD700Total value: " + .@total_value + "z^000000";
	}
	
	next;
	return;
}
```

---

## 📚 Final Summary

### What Was Implemented

✅ **Economy Core**
- Central economy system
- Dynamic prices (supply/demand)
- Random economic events
- Stock market
- Automatic updates

✅ **Dynamic Shop**
- Buy/sell items
- Real-time price changes
- Trend analysis
- Stock indicators

✅ **Bank**
- Deposit/withdrawal
- Compound interest
- Stock investments
- Portfolio tracking

### Concepts Applied

- ✅ Functions (local and global)
- ✅ Arrays (economy data)
- ✅ Loops (price updates)
- ✅ Mathematics (compound interest, multipliers)
- ✅ Time (gettimetick, cooldowns)
- ✅ Probability (random events)
- ✅ Validation (secure transactions)
- ✅ Strings (formatting)
- ✅ Patterns (Factory, Singleton)
- ✅ Error handling (atomic transactions)

### Possible Extensions

```
1. Auction System
   └─ Players auction items among themselves

2. Loans
   └─ Bank lends with interest

3. Insurance
   └─ Protect against item loss

4. Taxes
   └─ Fee on transactions

5. Black Market
   └─ Different prices, rare items

6. Economic Guilds
   └─ Market control

7. Advanced Statistics
   └─ Historical price charts

8. Merchant NPCs
   └─ Basic AI for trading
```

---

## 🎉 CONGRATULATIONS!

You completed **Module 4: Functions**!

You now master:
- ✅ Advanced functions
- ✅ Temporal systems
- ✅ Probability and RNG
- ✅ String and array manipulation
- ✅ Mathematics and calculations
- ✅ Validation and sanitization
- ✅ Error handling
- ✅ Debug and testing
- ✅ Performance and optimization
- ✅ Design patterns
- ✅ Refactoring
- ✅ Complex projects

**You're ready to create professional systems!** 🚀

---

**[→ Next Module: Module 5 - Items and Inventory](../module-05-items/README.md)**

[← Previous Lesson](lesson-19-refactoring.md) | [Back to Module](README.md)
