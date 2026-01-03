# Lesson 16: PROJECT - Taxi System

## 🎯 Lesson Objective

Create complete taxi system with driver NPCs, routes, dynamic pricing and tips.

**Estimated duration:** 2 hours  
**Level:** Final Project

---

## 📖 Concept: Taxi System

A paid transport system where "driver" NPCs take players to destinations, simulating a realistic taxi.

### Features:
- 🚕 Drivers in multiple cities
- 💰 Distance-based pricing
- ⏱️ Realistic travel time
- 💡 Tip system
- ⭐ Driver rating
- 📊 Ride statistics

---

## 💡 Complete System

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE TAXI SYSTEM
//═══════════════════════════════════════════════════════════

-	script	Taxi_System	-1,{
end;

OnInit:
	// Settings
	.base_price = 100;  // Base price
	.price_per_cell = 5;  // Zeny per distance cell
	
	// Available destinations
	setarray .dest_names$[0],
		"Prontera Center",
		"Geffen Plaza",
		"Payon Temple",
		"Alberta Port";
	
	setarray .dest_maps$[0], "prontera", "geffen", "payon", "alberta";
	setarray .dest_x[0], 150, 120, 152, 117;
	setarray .dest_y[0], 150, 100, 75, 56;
	
	.dest_count = getarraysize(.dest_names$);
	
	// Global statistics
	$taxi_total_rides = 0;
	$taxi_total_earnings = 0;
	
	debugmes "[TAXI] System initialized - " + .dest_count + " destinations";
	end;
}

// Taxi in Prontera
prontera,156,184,4	script	Taxi Driver#prt	4_M_OILMAN	{
	
	mes "[Taxi Driver]";
	mes "Hello! Need a ride?";
	mes "I can take you anywhere";
	mes "for a fair price!";
	emotion e_ho;
	next;
	
	while (1) {
		mes "[Taxi Driver]";
		mes "What would you like?";
		next;
		
		switch(select(
			"View Destinations and Prices:"+
			"Call Taxi:"+
			"Ride History:"+
			"About Service:"+
			"Exit"
		)) {
			case 1:  // View destinations
				callsub(L_ShowDestinations);
				break;
				
			case 2:  // Call taxi
				callsub(L_CallTaxi);
				break;
				
			case 3:  // History
				callsub(L_ShowHistory);
				break;
				
			case 4:  // About
				callsub(L_About);
				break;
				
			case 5:  // Exit
				mes "[Taxi Driver]";
				mes "Have a good day!";
				emotion e_thx;
				close;
		}
	}

// ═══════════════════════════════════════
// SHOW DESTINATIONS AND PRICES
// ═══════════════════════════════════════
L_ShowDestinations:
	mes "[Price Table]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Get current position
	getmapxy(.@current_map$, .@current_x, .@current_y, 0);
	
	for (.@i = 0; .@i < getvariableofnpc(.dest_count, "Taxi_System"); .@i++) {
		.@dest_map$ = getvariableofnpc(.dest_maps$[.@i], "Taxi_System");
		.@dest_x = getvariableofnpc(.dest_x[.@i], "Taxi_System");
		.@dest_y = getvariableofnpc(.dest_y[.@i], "Taxi_System");
		.@dest_name$ = getvariableofnpc(.dest_names$[.@i], "Taxi_System");
		
		// Calculate approximate distance
		if (.@current_map$ == .@dest_map$) {
			.@dist = distance(.@current_x, .@current_y, .@dest_x, .@dest_y);
		} else {
			.@dist = 200;  // Fixed distance between maps
		}
		
		// Calculate price
		.@base = getvariableofnpc(.base_price, "Taxi_System");
		.@per_cell = getvariableofnpc(.price_per_cell, "Taxi_System");
		.@price = .@base + (.@dist * .@per_cell);
		
		mes .@dest_name$;
		mes "^0000FF" + .@price + " Zeny^000000";
		mes " ";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// CALL TAXI
// ═══════════════════════════════════════
L_CallTaxi:
	mes "[Taxi Driver]";
	mes "Where do you want to go?";
	next;
	
	// Build menu
	.@menu$ = "";
	for (.@i = 0; .@i < getvariableofnpc(.dest_count, "Taxi_System"); .@i++) {
		.@dest_name$ = getvariableofnpc(.dest_names$[.@i], "Taxi_System");
		.@menu$ += .@dest_name$ + ":";
	}
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= getvariableofnpc(.dest_count, "Taxi_System")) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Process ride
	callsub(L_ProcessRide, .@choice);
	return;

// ═══════════════════════════════════════
// PROCESS RIDE
// ═══════════════════════════════════════
L_ProcessRide:
	.@dest_id = getarg(0);
	
	.@dest_map$ = getvariableofnpc(.dest_maps$[.@dest_id], "Taxi_System");
	.@dest_x = getvariableofnpc(.dest_x[.@dest_id], "Taxi_System");
	.@dest_y = getvariableofnpc(.dest_y[.@dest_id], "Taxi_System");
	.@dest_name$ = getvariableofnpc(.dest_names$[.@dest_id], "Taxi_System");
	
	// Get current position
	getmapxy(.@current_map$, .@current_x, .@current_y, 0);
	
	// Calculate distance
	if (.@current_map$ == .@dest_map$) {
		.@dist = distance(.@current_x, .@current_y, .@dest_x, .@dest_y);
	} else {
		.@dist = 200;
	}
	
	// Calculate price
	.@base = getvariableofnpc(.base_price, "Taxi_System");
	.@per_cell = getvariableofnpc(.price_per_cell, "Taxi_System");
	.@price = .@base + (.@dist * .@per_cell);
	
	// Calculate travel time (1 second per 10 cells)
	.@travel_time = (.@dist / 10) + 3;  // Minimum 3 seconds
	
	mes "[Taxi Driver]";
	mes "Destination: ^0000FF" + .@dest_name$ + "^000000";
	mes "Price: ^FF0000" + .@price + " Zeny^000000";
	mes "Estimated time: ^00FF00" + .@travel_time + " seconds^000000";
	next;
	
	// Check money
	if (Zeny < .@price) {
		mes "[Taxi Driver]";
		mes "Sorry, you don't have";
		mes "enough money!";
		emotion e_sry;
		next;
		return;
	}
	
	mes "[Taxi Driver]";
	mes "Confirm ride?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Okay, whenever you need";
		mes "I'll be here!";
		next;
		return;
	}
	
	// Charge
	Zeny -= .@price;
	
	mes "[Taxi Driver]";
	mes "Getting in the taxi...";
	emotion e_ok;
	close2;
	
	// Entry effect
	announce "🚕 Getting in the taxi...", bc_self | bc_blue;
	
	// Simulate travel
	for (.@i = 0; .@i < .@travel_time; .@i++) {
		sleep 1000;
		
		if (.@i % 3 == 0) {
			.@messages$ = "Driving...";
			if (.@i > .@travel_time / 2) {
				.@messages$ = "Almost there...";
			}
			announce "🚕 " + .@messages$, bc_self | bc_blue;
		}
	}
	
	// Arrive
	warp .@dest_map$, .@dest_x, .@dest_y;
	
	announce "🚕 We've arrived! Thank you for your patronage!", bc_self | bc_green;
	
	// Save statistics
	#taxi_rides++;
	#taxi_total_spent += .@price;
	$taxi_total_rides++;
	$taxi_total_earnings += .@price;
	
	// Ask about tip
	sleep 2000;
	
	mes "[Taxi Driver]";
	mes "Thank you for using our service!";
	mes " ";
	mes "Would you like to leave a tip?";
	emotion e_ho;
	next;
	
	switch(select("10%:20%:50%:No, thanks")) {
		case 1:
			.@tip = .@price / 10;
			break;
		case 2:
			.@tip = .@price / 5;
			break;
		case 3:
			.@tip = .@price / 2;
			break;
		case 4:
			.@tip = 0;
			break;
	}
	
	if (.@tip > 0) {
		if (Zeny >= .@tip) {
			Zeny -= .@tip;
			
			mes "[Taxi Driver]";
			mes "Thank you very much! You're";
			mes "very generous!";
			emotion e_thx;
			
			#taxi_tips_given += .@tip;
			$taxi_total_tips += .@tip;
		} else {
			mes "[Taxi Driver]";
			mes "No problem! See you next time!";
		}
	} else {
		mes "[Taxi Driver]";
		mes "That's okay! Come back anytime!";
	}
	
	close;

// ═══════════════════════════════════════
// HISTORY
// ═══════════════════════════════════════
L_ShowHistory:
	mes "[Your History]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Rides: ^0000FF" + #taxi_rides + "^000000";
	mes "Total spent: ^FF0000" + #taxi_total_spent + " Zeny^000000";
	mes "Tips given: ^00FF00" + #taxi_tips_given + " Zeny^000000";
	mes " ";
	
	if (#taxi_rides > 0) {
		.@avg = #taxi_total_spent / #taxi_rides;
		mes "Average spent: " + .@avg + " Zeny/ride";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════
L_About:
	mes "[About Service]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "24h Taxi - Always at your service!";
	mes " ";
	mes "• Fair distance-based pricing";
	mes "• Safe and comfortable travel";
	mes "• Tips accepted!";
	mes " ";
	mes "Global Statistics:";
	mes "Total rides: " + $taxi_total_rides;
	mes "Total revenue: " + $taxi_total_earnings + "z";
	
	next;
	return;
}

// Taxis in other cities (duplicate NPC)
geffen,120,100,4	duplicate(Taxi Driver#prt)	Taxi Driver#gef	4_M_OILMAN
payon,152,75,4	duplicate(Taxi Driver#prt)	Taxi Driver#pay	4_M_OILMAN
alberta,117,56,4	duplicate(Taxi Driver#prt)	Taxi Driver#alb	4_M_OILMAN
```

---

## 📚 Project Summary

Taxi System created with:

✅ Dynamic distance-based pricing  
✅ Simulated travel time  
✅ Tip system  
✅ Personal history  
✅ Global statistics  
✅ Multiple taxis in cities  

---

## 🔜 Next Lesson

**PROJECT: Warp Network** - Interconnected portal network!

---

**[→ Next Lesson: PROJECT - Warp Network](lesson-17-projeto-warp-network.md)**

[← Previous Lesson](lesson-15-navegacao-vip.md) | [Back to Module](README.md)
