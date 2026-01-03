# Lesson 14: Complete Fast Travel System

## 🎯 Lesson Objective

Integrate all learned concepts into a complete professional Fast Travel system.

**Estimated duration:** 2 hours  
**Level:** Advanced - Integrated Project

---

## 📖 What Are We Going to Create?

A complete system that combines:

✅ Unlockable waypoints  
✅ Requirement checks  
✅ Smart cooldown  
✅ Dynamic cost  
✅ Fog of War integration  
✅ Quest progression  
✅ VIP benefits  
✅ Admin tools  

---

## 🎓 System Architecture

```
Fast Travel System
├── Core System (central management)
├── Waypoint Discovery (discovery)
├── Travel Interface (player interface)
├── Cost Calculator (cost calculation)
├── Cooldown Manager (cooldown management)
├── Privilege System (VIP/Normal)
└── Admin Panel (admin tools)
```

---

## 💡 Complete System

```javascript
//═══════════════════════════════════════════════════════════
// FAST TRAVEL SYSTEM - COMPLETE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	FastTravel_Core	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// WAYPOINT CONFIGURATION
	// ═══════════════════════════════════════
	
	// Names
	setarray .wp_names$[0],
		"Prontera Center",
		"Geffen Plaza",
		"Payon Temple",
		"Alberta Port",
		"Morocc Oasis";
	
	// Maps and coordinates
	setarray .wp_maps$[0], "prontera", "geffen", "payon", "alberta", "morocc";
	setarray .wp_x[0], 150, 120, 152, 117, 159;
	setarray .wp_y[0], 150, 100, 75, 56, 93;
	
	// Requirements (required quest_id, 0 = no requirement)
	setarray .wp_quest_req[0], 0, 1000, 1001, 1002, 1003;
	
	// Base cost (in Zeny)
	setarray .wp_cost[0], 500, 1000, 1500, 2000, 2500;
	
	// Individual cooldown (in seconds)
	setarray .wp_cooldown[0], 300, 600, 900, 1200, 1800;
	
	.wp_count = getarraysize(.wp_names$);
	
	// ═══════════════════════════════════════
	// GENERAL SETTINGS
	// ═══════════════════════════════════════
	
	// VIP discount (%)
	.vip_discount = 50;  // 50% discount
	
	// VIP cooldown reduction (%)
	.vip_cooldown_reduction = 50;  // 50% less cooldown
	
	// Minimum level to use
	.min_level = 10;
	
	debugmes "[FAST TRAVEL] System initialized - " + .wp_count + " waypoints";
	end;
}

// ═══════════════════════════════════════
// MAIN INTERFACE
// ═══════════════════════════════════════

prontera,150,150,4	script	Fast Travel Station	4_F_KAFRA6	{
	
	mes "[Fast Travel Station]";
	mes "Fast Travel System!";
	next;
	
	// Check minimum level
	if (BaseLevel < getvariableofnpc(.min_level, "FastTravel_Core")) {
		mes "[Fast Travel Station]";
		mes "^FF0000Insufficient level!^000000";
		mes " ";
		mes "Minimum level: " + getvariableofnpc(.min_level, "FastTravel_Core");
		mes "Your level: " + BaseLevel;
		close;
	}
	
	while (1) {
		mes "[Fast Travel Station]";
		
		// Show status
		if (#vip_status == 1) {
			mes "Status: ^FFD700⭐ VIP^000000";
		} else {
			mes "Status: ^808080Normal^000000";
		}
		
		mes "Money: ^0000FF" + Zeny + " Zeny^000000";
		mes " ";
		mes "What would you like to do?";
		next;
		
		switch(select(
			"Travel:"+
			"View Waypoints:"+
			"Exploration Progress:"+
			"Information:"+
			"Exit"
		)) {
			case 1:  // Travel
				callsub(L_TravelMenu);
				break;
				
			case 2:  // View waypoints
				callsub(L_WaypointList);
				break;
				
			case 3:  // Progress
				callsub(L_ExplorationProgress);
				break;
				
			case 4:  // Info
				callsub(L_ShowInfo);
				break;
				
			case 5:  // Exit
				mes "[Fast Travel Station]";
				mes "Safe travels!";
				close;
		}
	}

// ═══════════════════════════════════════
// TRAVEL MENU
// ═══════════════════════════════════════
L_TravelMenu:
	mes "[Available Destinations]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Build dynamic menu
	.@menu$ = "";
	.@count = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		// Check if unlocked
		if (!(#ft_waypoints & (1 << .@i))) {
			continue;  // Not discovered
		}
		
		// Check quest requirement
		.@quest_req = getvariableofnpc(.wp_quest_req[.@i], "FastTravel_Core");
		if (.@quest_req > 0 && checkquest(.@quest_req) != 2) {
			continue;  // Quest not complete
		}
		
		// Calculate cost
		.@base_cost = getvariableofnpc(.wp_cost[.@i], "FastTravel_Core");
		
		if (#vip_status == 1) {
			.@discount = getvariableofnpc(.vip_discount, "FastTravel_Core");
			.@final_cost = .@base_cost * (100 - .@discount) / 100;
		} else {
			.@final_cost = .@base_cost;
		}
		
		.@wp_name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
		.@menu$ += .@wp_name$ + " (" + .@final_cost + "z):";
		.@count++;
	}
	
	if (.@count == 0) {
		mes "^FF0000No destinations available!^000000";
		mes " ";
		mes "Explore the world to";
		mes "discover waypoints!";
		next;
		return;
	}
	
	.@menu$ += "Back";
	
	mes "Choose destination:";
	next;
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		return;  // Back
	}
	
	// Map choice to correct waypoint
	.@wp_index = 0;
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		if (!(#ft_waypoints & (1 << .@i))) continue;
		
		.@quest_req = getvariableofnpc(.wp_quest_req[.@i], "FastTravel_Core");
		if (.@quest_req > 0 && checkquest(.@quest_req) != 2) continue;
		
		if (.@wp_index == .@choice) {
			// This is the chosen waypoint!
			callsub(L_ProcessTravel, .@i);
			return;
		}
		.@wp_index++;
	}
	
	return;

// ═══════════════════════════════════════
// PROCESS TRAVEL
// ═══════════════════════════════════════
L_ProcessTravel:
	.@wp_id = getarg(0);
	
	.@name$ = getvariableofnpc(.wp_names$[.@wp_id], "FastTravel_Core");
	.@map$ = getvariableofnpc(.wp_maps$[.@wp_id], "FastTravel_Core");
	.@x = getvariableofnpc(.wp_x[.@wp_id], "FastTravel_Core");
	.@y = getvariableofnpc(.wp_y[.@wp_id], "FastTravel_Core");
	.@base_cost = getvariableofnpc(.wp_cost[.@wp_id], "FastTravel_Core");
	.@base_cooldown = getvariableofnpc(.wp_cooldown[.@wp_id], "FastTravel_Core");
	
	mes "[Confirmation]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Destination: ^0000FF" + .@name$ + "^000000";
	
	// Calculate cost
	if (#vip_status == 1) {
		.@discount = getvariableofnpc(.vip_discount, "FastTravel_Core");
		.@final_cost = .@base_cost * (100 - .@discount) / 100;
		mes "Cost: ^FFD700" + .@final_cost + " Zeny^000000 (VIP)";
		mes "^808080Normal cost: " + .@base_cost + "z^000000";
	} else {
		.@final_cost = .@base_cost;
		mes "Cost: ^FF0000" + .@final_cost + " Zeny^000000";
	}
	
	// Calculate cooldown
	if (#vip_status == 1) {
		.@cd_reduction = getvariableofnpc(.vip_cooldown_reduction, "FastTravel_Core");
		.@final_cooldown = .@base_cooldown * (100 - .@cd_reduction) / 100;
	} else {
		.@final_cooldown = .@base_cooldown;
	}
	
	.@cd_minutes = .@final_cooldown / 60;
	mes "Cooldown: " + .@cd_minutes + " minutes";
	next;
	
	// Check cooldown
	if (#ft_cooldowns[.@wp_id] > 0) {
		.@elapsed = gettimetick(2) - #ft_cooldowns[.@wp_id];
		.@remaining = .@final_cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "[Fast Travel Station]";
			mes "^FF0000Cooldown Active!^000000";
			mes " ";
			
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			
			mes "Wait: ^FF0000" + .@m + "m " + .@s + "s^000000";
			next;
			return;
		}
	}
	
	// Check money
	if (Zeny < .@final_cost) {
		mes "[Fast Travel Station]";
		mes "^FF0000Insufficient money!^000000";
		mes " ";
		mes "Required: " + .@final_cost + " Zeny";
		mes "You have: " + Zeny + " Zeny";
		next;
		return;
	}
	
	// Confirm
	mes "[Fast Travel Station]";
	mes "Confirm travel?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Charge
	Zeny -= .@final_cost;
	
	// Save cooldown
	#ft_cooldowns[.@wp_id] = gettimetick(2);
	
	mes "[Fast Travel Station]";
	mes "Teleporting...";
	close2;
	
	warp .@map$, .@x, .@y;
	end;

// ═══════════════════════════════════════
// WAYPOINT LIST
// ═══════════════════════════════════════
L_WaypointList:
	mes "[Waypoint List]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@discovered = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		.@name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
		
		if (#ft_waypoints & (1 << .@i)) {
			mes "✓ ^00FF00" + .@name$ + "^000000";
			.@discovered++;
		} else {
			mes "✗ ^808080" + .@name$ + " (not discovered)^000000";
		}
	}
	
	mes " ";
	mes "Total: ^0000FF" + .@discovered + "/" + getvariableofnpc(.wp_count, "FastTravel_Core") + "^000000";
	
	next;
	return;

// ═══════════════════════════════════════
// EXPLORATION PROGRESS
// ═══════════════════════════════════════
L_ExplorationProgress:
	mes "[Exploration Progress]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@discovered = 0;
	.@total = getvariableofnpc(.wp_count, "FastTravel_Core");
	
	for (.@i = 0; .@i < .@total; .@i++) {
		if (#ft_waypoints & (1 << .@i)) {
			.@discovered++;
		}
	}
	
	.@percentage = (.@discovered * 100) / .@total;
	
	mes "Discovered: ^0000FF" + .@discovered + "/" + .@total + "^000000";
	mes "Progress: ^00FF00" + .@percentage + "%^000000";
	mes " ";
	
	// Visual bar
	.@filled = .@percentage / 10;
	.@empty = 10 - .@filled;
	
	.@bar$ = "[";
	for (.@i = 0; .@i < .@filled; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@empty; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "]";
	
	mes .@bar$;
	next;
	
	// Reward for 100%
	if (.@percentage == 100 && #ft_complete_reward == 0) {
		#ft_complete_reward = 1;
		
		mes "[Fast Travel Station]";
		mes "^FFD700CONGRATULATIONS!^000000";
		mes " ";
		mes "You discovered ALL";
		mes "waypoints!";
		mes " ";
		mes "Reward:";
		mes "• 500,000 EXP";
		mes "• 250,000 Zeny";
		mes "• Title: Traveler";
		next;
		
		getexp 500000, 250000;
		Zeny += 250000;
		
		announce strcharinfo(0) + " discovered all waypoints!", bc_all | bc_blue;
	}
	
	return;

// ═══════════════════════════════════════
// INFORMATION
// ═══════════════════════════════════════
L_ShowInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^0000FFHow it works:^000000";
	mes " ";
	mes "1. Explore the world";
	mes "2. Waypoints are discovered";
	mes "3. Use Fast Travel to travel";
	mes "4. Each trip has cost and cooldown";
	mes " ";
	mes "^FFD700VIP Benefits:^000000";
	mes "• 50% discount on trips";
	mes "• 50% less cooldown";
	next;
	return;
}

// ═══════════════════════════════════════
// AUTO-DISCOVERY OF WAYPOINTS
// ═══════════════════════════════════════

-	script	FastTravel_Discovery	-1,{
end;

OnPCLoadMapEvent:
	.@current_map$ = strcharinfo(3);
	
	// Check if entered a waypoint map
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		.@wp_map$ = getvariableofnpc(.wp_maps$[.@i], "FastTravel_Core");
		
		if (.@current_map$ == .@wp_map$) {
			// Check if already discovered
			if (!(#ft_waypoints & (1 << .@i))) {
				// Discover!
				#ft_waypoints |= (1 << .@i);
				
				.@name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
				
				announce "════════════════════════════════", bc_self | bc_blue;
				announce "  📍 WAYPOINT DISCOVERED!", bc_self | bc_blue;
				announce "  " + .@name$, bc_self | bc_blue;
				announce "════════════════════════════════", bc_self | bc_blue;
				
				debugmes "[FAST TRAVEL] " + strcharinfo(0) + " discovered: " + .@name$;
			}
			
			break;
		}
	}
	
	end;
}

// ═══════════════════════════════════════
// ADMINISTRATION PANEL
// ═══════════════════════════════════════

prontera,155,150,4	script	FastTravel Admin	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Restricted access!";
		close;
	}
	
	mes "[FastTravel Admin]";
	mes "Administration Panel";
	next;
	
	switch(select(
		"Unlock All:"+
		"Reset Player:"+
		"View Statistics:"+
		"Exit"
	)) {
		case 1:  // Unlock all
			for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
				#ft_waypoints |= (1 << .@i);
			}
			mes "All waypoints unlocked!";
			break;
			
		case 2:  // Reset
			#ft_waypoints = 0;
			#ft_complete_reward = 0;
			
			for (.@i = 0; .@i < 32; .@i++) {
				#ft_cooldowns[.@i] = 0;
			}
			
			mes "Data reset!";
			break;
			
		case 3:  // Statistics
			mes "[Statistics]";
			mes " ";
			mes "System operational.";
			// Add more stats as needed
			break;
			
		case 4:
			mes "Exiting...";
			break;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

Complete system created with:

✅ Automatic waypoint discovery  
✅ Quest requirements  
✅ Cost system  
✅ Cooldown per waypoint  
✅ VIP benefits (discount + cooldown)  
✅ Visual progress  
✅ Exploration rewards  
✅ Administration panel  

---

## 🔜 Next Lesson

In the next lesson we'll create **Advanced VIP Navigation** with exclusive features!

---

**[→ Next Lesson: VIP Navigation](lesson-15-navegacao-vip.md)**

[← Previous Lesson](lesson-13-fog-of-war.md) | [Back to Module](README.md)
