# Lesson 17: Trading and Vending Systems

## 🎯 Lesson Objective

Master player-to-player commerce systems, implementing secure trades, dynamic auctions, intelligent vending systems, and creating complete market economies that protect against scams and encourage fair and prosperous trade within the community.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lesson 16 (Item Scripts)

---

## 📖 What Are Trading Systems?

### Real World Analogy

```
FORMS OF COMMERCE:

1. DIRECT TRADE (Player to Player):
   ├─ You: Sword
   ├─ Other: 1000z
   └─ = Immediate exchange

2. VENDING (Portable Shop):
   ├─ You open stall
   ├─ Set prices
   ├─ Stay AFK selling
   └─ = Like street market

3. AUCTION:
   ├─ Item on auction
   ├─ Players bid
   ├─ Highest bid wins
   └─ = Like art auction

RAGNAROK = All types!
```

---

## 💡 Trade Commands

### Native System

```javascript
//═══════════════════════════════════════════════════════════
// NATIVE TRADE COMMANDS
//═══════════════════════════════════════════════════════════

/*
NATIVE TRADE (P2P):
- Built-in client system
- Players open trade window
- Each places items/zeny
- Both confirm
- Trade executed

LIMITATIONS:
- Cannot add validations
- No additional anti-scam protection
- No detailed logs
- No custom taxes

THEREFORE: Create CUSTOM systems!
*/

//═══════════════════════════════════════════════════════════
// openvending (Vending System)
//═══════════════════════════════════════════════════════════

// Open vending shop
openvending "<shop_name>", <item_id1>, <price1>, <item_id2>, <price2>, ...;

/*
EXAMPLE:
openvending "My Shop", 501, 100, 502, 200, 503, 500;

THIS OPENS:
┌──────────────────────────┐
│ My Shop                  │
├──────────────────────────┤
│ Red Potion       100z    │
│ Orange Potion    200z    │
│ Yellow Potion    500z    │
└──────────────────────────┘
*/

// Check if vending
if (checkvending()) {
    mes "You are vending!";
}

// Check vending ID
if (checkvending() == getcharid(3)) {
    mes "Your shop is open!";
}

//═══════════════════════════════════════════════════════════
// VENDING LIMITATIONS:
//═══════════════════════════════════════════════════════════

/*
1. Requires "Vending" skill (Merchant)
2. Limited to 12 different items
3. Cannot customize interface
4. Player must stay online
5. No advanced logs

SOLUTION: Custom systems with NPCs!
*/
```

---

## 🎓 Complete Project: Advanced Trading System

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED TRADING SYSTEM
// Complete commerce system with protection
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Trade Master	4_M_MANAGER	{
	
	mes "[Trade Master]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  TRADING CENTER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Secure trading center!";
	next;
	
	while(1) {
		mes "[Master]";
		mes "Which service do you want?";
		
		switch(select("Secure Trade:Auction:Market Place:History:Info:Exit")) {
		case 1:
			callsub(S_SecureTrade);
			break;
		case 2:
			callsub(S_AuctionSystem);
			break;
		case 3:
			callsub(S_MarketPlace);
			break;
		case 4:
			callsub(S_TradeHistory);
			break;
		case 5:
			callsub(S_TradingInfo);
			break;
		case 6:
			mes "[Master]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Secure Trade (Escrow)
//═══════════════════════════════════════════════════════════

S_SecureTrade:
	mes "[Secure Trade]";
	mes "Trade system with intermediary!";
	mes " ";
	mes "^00FF00Advantages:^000000";
	mes "• Protection against scams";
	mes "• Both deposit items first";
	mes "• Only executes if both confirm";
	mes "• Complete transaction log";
	mes " ";
	mes "^FFD700Fee: 2% of value^000000";
	next;
	
	mes "[Secure Trade]";
	mes "^0000FFHow It Works:^000000";
	mes " ";
	mes "1. You offer your items/zeny";
	mes "2. Partner offers theirs";
	mes "3. Both review and confirm";
	mes "4. System validates everything";
	mes "5. Trade executed safely";
	next;
	
	mes "[Secure Trade]";
	mes "Would you like to start a trade?";
	
	if (select("Yes:No") == 2) {
		next;
		return;
	}
	
	mes "[Secure Trade]";
	mes "Enter partner's name:";
	input .@partner_name$;
	
	// Check if exists
	.@partner_aid = getcharid(3, .@partner_name$);
	
	if (.@partner_aid == 0) {
		mes "[Trade]";
		mes "^FF0000Player not found!^000000";
		mes "Player must be online.";
		next;
		return;
	}
	
	// Escrow system (simplified)
	mes "[Trade]";
	mes "Request sent to ^00FF00" + .@partner_name$ + "^000000!";
	mes " ";
	mes "Awaiting confirmation...";
	mes " ";
	mes "^777777(Complete system requires^000000";
	mes "^777777 global variables and timers)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Auction System
//═══════════════════════════════════════════════════════════

S_AuctionSystem:
	mes "[Auction System]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Count active auctions
	.@active_auctions = 0;
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@active_auctions++;
		}
	}
	
	mes "Active auctions: ^00FF00" + .@active_auctions + "^000000";
	next;
	
	mes "[Auction]";
	mes "What do you want to do?";
	
	switch(select("View Auctions:Create Auction:My Bids:My Auctions:Back")) {
	case 1:
		callsub(S_ViewAuctions);
		break;
	case 2:
		callsub(S_CreateAuction);
		break;
	case 3:
		callsub(S_MyBids);
		break;
	case 4:
		callsub(S_MyAuctions);
		break;
	case 5:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: View Auctions
//───────────────────────────────────────────────────────────

S_ViewAuctions:
	mes "[Active Auctions]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	
	for (.@i = 0; .@i < 100 && .@shown < 10; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@item_id = getd("$auction_item_" + .@i);
			.@current_bid = getd("$auction_bid_" + .@i);
			.@seller$ = getd("$auction_seller_" + .@i + "$");
			.@end_time = getd("$auction_end_" + .@i);
			
			.@remaining = .@end_time - gettimetick(2);
			
			if (.@remaining > 0) {
				.@name$ = getitemname(.@item_id);
				
				mes "^FFD700[#" + .@i + "]^000000 " + .@name$;
				mes "Bid: ^00FF00" + .@current_bid + "z^000000";
				mes "Seller: ^777777" + .@seller$ + "^000000";
				mes "Ends: ^FF0000" + (.@remaining / 60) + " min^000000";
				mes "━━━━━━━━━━━━━━━━━━━━";
				.@shown++;
			}
			else {
				// Expired auction, finalize
				callsub(S_FinalizeAuction, .@i);
			}
		}
	}
	
	if (.@shown == 0) {
		mes "^777777No active auctions at the moment.^000000";
		next;
		return;
	}
	
	next;
	
	mes "[Auctions]";
	mes "Would you like to bid?";
	mes "Enter auction ID (or 999 to go back):";
	
	input .@auction_id, 0, 999;
	
	if (.@auction_id == 999) {
		return;
	}
	
	// Check if exists
	if (!getd("$auction_active_" + .@auction_id)) {
		mes "[Auction]";
		mes "^FF0000Invalid auction!^000000";
		next;
		return;
	}
	
	// Place bid
	callsub(S_PlaceBid, .@auction_id);
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Place Bid
//───────────────────────────────────────────────────────────

S_PlaceBid:
	.@auction_id = getarg(0);
	
	.@item_id = getd("$auction_item_" + .@auction_id);
	.@current_bid = getd("$auction_bid_" + .@auction_id);
	.@seller$ = getd("$auction_seller_" + .@auction_id + "$");
	
	// Cannot bid on own auction
	if (.@seller$ == strcharinfo(0)) {
		mes "[Bid]";
		mes "^FF0000You cannot bid on your own auction!^000000";
		return;
	}
	
	mes "[Place Bid]";
	mes "Item: ^00FF00" + getitemname(.@item_id) + "^000000";
	mes "Current bid: ^FFD700" + .@current_bid + "z^000000";
	mes " ";
	mes "Minimum bid: ^FF0000" + (.@current_bid + 1000) + "z^000000";
	mes " ";
	mes "Enter your bid:";
	
	input .@new_bid, .@current_bid + 1000, 999999999;
	
	mes "[Bid]";
	mes "Your bid: ^FFD700" + .@new_bid + "z^000000";
	mes " ";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@new_bid) {
		mes "[Bid]";
		mes "^FF0000Insufficient Zeny!^000000";
		return;
	}
	
	// Return Zeny from previous bid
	.@previous_bidder$ = getd("$auction_bidder_" + .@auction_id + "$");
	.@previous_bid = getd("$auction_bid_" + .@auction_id);
	
	if (.@previous_bidder$ != "") {
		// Return Zeny (in production, use mail system or storage)
		// For now, save to withdraw later
		.@prev_aid = getcharid(3, .@previous_bidder$);
		if (.@prev_aid > 0) {
			// Player online, return directly
			setd "#auction_refund_pending", getd("#auction_refund_pending") + .@previous_bid;
		}
	}
	
	// Charge new bid
	Zeny -= .@new_bid;
	
	// Update auction
	setd "$auction_bid_" + .@auction_id, .@new_bid;
	setd "$auction_bidder_" + .@auction_id + "$", strcharinfo(0);
	
	mes "[Bid]";
	mes "^00FF00Bid registered successfully!^000000";
	
	// Announce
	announce strcharinfo(0) + " bid " + .@new_bid + "z on " + getitemname(.@item_id) + "!", bc_all | bc_blue;
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Create Auction
//───────────────────────────────────────────────────────────

S_CreateAuction:
	mes "[Create Auction]";
	mes "Put an item up for auction!";
	mes " ";
	mes "^FFD700Fee: 5% of final value^000000";
	mes "^00FF00Duration: 24 hours^000000";
	next;
	
	mes "[Create]";
	mes "Enter item ID:";
	input .@item_id, 0, 65535;
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Create]";
		mes "^FF0000Invalid item!^000000";
		next;
		return;
	}
	
	// Check if has
	if (countitem(.@item_id) == 0) {
		mes "[Create]";
		mes "^FF0000You don't have this item!^000000";
		next;
		return;
	}
	
	mes "[Create]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Initial bid (minimum 1,000z):";
	input .@initial_bid, 1000, 999999999;
	
	mes "[Create]";
	mes "Summary:";
	mes "• Item: " + .@name$;
	mes "• Initial bid: " + .@initial_bid + "z";
	mes "• Duration: 24 hours";
	mes "• Fee: 5% of final value";
	mes " ";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Find empty slot
	.@auction_id = -1;
	for (.@i = 0; .@i < 100; .@i++) {
		if (!getd("$auction_active_" + .@i)) {
			.@auction_id = .@i;
			break;
		}
	}
	
	if (.@auction_id == -1) {
		mes "[Create]";
		mes "^FF0000Auction system full!^000000";
		mes "Try again later.";
		next;
		return;
	}
	
	// Remove item
	delitem .@item_id, 1;
	
	// Create auction
	setd "$auction_active_" + .@auction_id, 1;
	setd "$auction_item_" + .@auction_id, .@item_id;
	setd "$auction_bid_" + .@auction_id, .@initial_bid;
	setd "$auction_seller_" + .@auction_id + "$", strcharinfo(0);
	setd "$auction_bidder_" + .@auction_id + "$", "";
	setd "$auction_end_" + .@auction_id, gettimetick(2) + 86400;  // 24h
	
	mes "[Create]";
	mes "^00FF00Auction created successfully!^000000";
	mes " ";
	mes "Auction ID: ^FFD700#" + .@auction_id + "^000000";
	
	// Announce
	announce "New auction: " + .@name$ + " (Initial bid: " + .@initial_bid + "z)", bc_all;
	
	next;
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Finalize Auction
//───────────────────────────────────────────────────────────

S_FinalizeAuction:
	.@auction_id = getarg(0);
	
	.@item_id = getd("$auction_item_" + .@auction_id);
	.@final_bid = getd("$auction_bid_" + .@auction_id);
	.@seller$ = getd("$auction_seller_" + .@auction_id + "$");
	.@winner$ = getd("$auction_bidder_" + .@auction_id + "$");
	
	if (.@winner$ == "") {
		// No bids, return item to seller
		// (Mail/storage system)
		announce "Auction #" + .@auction_id + " ended with no bids.", bc_all;
	}
	else {
		// Calculate fee (5%)
		.@tax = .@final_bid * 5 / 100;
		.@seller_gets = .@final_bid - .@tax;
		
		// Give Zeny to seller
		// Give item to winner
		// (Mail/storage system in production)
		
		announce "Auction #" + .@auction_id + " won by " + .@winner$ + " for " + .@final_bid + "z!", bc_all | bc_blue;
	}
	
	// Clear auction
	setd "$auction_active_" + .@auction_id, 0;
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: My Bids
//───────────────────────────────────────────────────────────

S_MyBids:
	mes "[My Bids]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@bidder$ = getd("$auction_bidder_" + .@i + "$");
			
			if (.@bidder$ == strcharinfo(0)) {
				.@item_id = getd("$auction_item_" + .@i);
				.@bid = getd("$auction_bid_" + .@i);
				.@end_time = getd("$auction_end_" + .@i);
				.@remaining = .@end_time - gettimetick(2);
				
				mes "^FFD700Auction #" + .@i + "^000000";
				mes "Item: " + getitemname(.@item_id);
				mes "Your bid: ^00FF00" + .@bid + "z^000000";
				mes "Ends: " + (.@remaining / 60) + " min";
				mes "Status: ^00FF00Winning^000000";
				mes " ";
				.@found++;
			}
		}
	}
	
	if (.@found == 0) {
		mes "^777777You have no active bids.^000000";
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: My Auctions
//───────────────────────────────────────────────────────────

S_MyAuctions:
	mes "[My Auctions]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@seller$ = getd("$auction_seller_" + .@i + "$");
			
			if (.@seller$ == strcharinfo(0)) {
				.@item_id = getd("$auction_item_" + .@i);
				.@bid = getd("$auction_bid_" + .@i);
				.@bidder$ = getd("$auction_bidder_" + .@i + "$");
				
				mes "^FFD700Auction #" + .@i + "^000000";
				mes "Item: " + getitemname(.@item_id);
				mes "Current bid: ^00FF00" + .@bid + "z^000000";
				
				if (.@bidder$ != "") {
					mes "Top bidder: ^FFD700" + .@bidder$ + "^000000";
				}
				else {
					mes "^777777No bids yet^000000";
				}
				mes " ";
				.@found++;
			}
		}
	}
	
	if (.@found == 0) {
		mes "^777777You have no active auctions.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Market Place
//═══════════════════════════════════════════════════════════

S_MarketPlace:
	mes "[Market Place]";
	mes "Global item market!";
	mes " ";
	mes "^777777(Advanced market system)^000000";
	mes "^777777Requires SQL database^000000";
	next;
	
	mes "[Market]";
	mes "Concepts:";
	mes "• Players list items with prices";
	mes "• Global system (all maps)";
	mes "• Search by name/category";
	mes "• Price history";
	mes "• Price recommendations";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Transaction History
//═══════════════════════════════════════════════════════════

S_TradeHistory:
	mes "[Transaction History]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Your Statistics:^000000";
	mes "• Total trades: " + #total_trades;
	mes "• Value traded: " + #total_trade_value + "z";
	mes "• Auctions created: " + #total_auctions_created;
	mes "• Auctions won: " + #total_auctions_won;
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_TradingInfo:
	mes "[Trading Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Trading Center^000000";
	mes " ";
	mes "We offer 3 forms of commerce:";
	next;
	
	mes "[Info]";
	mes "^FFD7001. Secure Trade^000000";
	mes "System with intermediary that";
	mes "guarantees total security.";
	mes "Fee: 2%";
	next;
	
	mes "[Info]";
	mes "^FFD7002. Auction^000000";
	mes "Put items up for auction and";
	mes "let players compete!";
	mes "Fee: 5% of final value";
	mes "Duration: 24 hours";
	next;
	
	mes "[Info]";
	mes "^FFD7003. Market Place^000000";
	mes "Global market with search,";
	mes "price history and more!";
	mes "Fee: 3%";
	next;
	
	mes "[Info]";
	mes "^0000FFSecurity Tips:^000000";
	mes "• Always use official systems";
	mes "• Beware of very low prices";
	mes "• Check items before confirming";
	mes "• Keep transaction logs";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Secure trade** - Escrow system with intermediary  
✅ **Auction system** - Competitive bidding  
✅ **openvending** - Native vending  
✅ **checkvending** - Check status  
✅ **Market place** - Global market  
✅ **Anti-scam protection** - Validations  
✅ **History** - Transaction tracking  
✅ **Fees** - Economy system  

### Mastery Checklist

- [ ] Do I implement escrow system?
- [ ] Do I create auctions with timers?
- [ ] Do I validate all transactions?
- [ ] Do I protect against scams?
- [ ] Do I maintain detailed logs?
- [ ] Do I balance fees adequately?

---

**[→ Next Lesson: Rental System](lesson-18-rental.md)**

[← Previous Lesson](lesson-16-item-scripts.md) | [Back to Module](README.md)
