# Lesson 15: Advanced VIP Navigation

## 🎯 Lesson Objective

Create exclusive navigation features for VIP players, encouraging server support.

**Estimated duration:** 1 hour  
**Level:** Advanced

---

## 📖 VIP Features for Navigation

### Typical Benefits:

✅ **Unlimited Teleport** (no cooldown)  
✅ **Free Teleport** or with discount  
✅ **Exclusive Locations** VIP only  
✅ **Party Teleport** (bring friends)  
✅ **Personal Bookmarks** (save favorite locations)  
✅ **Instant Teleport** (no delay)  

---

## 💡 Complete VIP System

```javascript
//═══════════════════════════════════════════════════════════
// VIP NAVIGATION SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	VIP Warper	4_F_KAFRA7	{
	
	// Check VIP
	if (#vip_status == 0) {
		mes "[VIP Warper]";
		mes "^FFD700Exclusive VIP Service!^000000";
		mes " ";
		mes "VIP Benefits:";
		mes "• Unlimited teleport";
		mes "• No costs";
		mes "• Exclusive locations";
		mes "• Party teleport";
		mes "• Personal bookmarks";
		next;
		
		mes "[VIP Warper]";
		mes "Interested in becoming VIP?";
		mes "Talk to the VIP Manager NPC!";
		close;
	}
	
	// Is VIP!
	mes "[VIP Warper]";
	mes "Welcome, ^FFD700⭐ VIP^000000!";
	next;
	
	while (1) {
		mes "[VIP Warper]";
		mes "VIP Services:";
		next;
		
		switch(select(
			"Standard Teleport:"+
			"Exclusive VIP Areas:"+
			"Party Teleport:"+
			"My Bookmarks:"+
			"Teleport to Player:"+
			"Exit"
		)) {
			case 1:  // Standard (free)
				callsub(L_StandardWarp);
				break;
				
			case 2:  // Exclusive
				callsub(L_VIPAreas);
				break;
				
			case 3:  // Party
				callsub(L_PartyWarp);
				break;
				
			case 4:  // Bookmarks
				callsub(L_Bookmarks);
				break;
				
			case 5:  // Player
				callsub(L_PlayerWarp);
				break;
				
			case 6:  // Exit
				mes "Goodbye, VIP!";
				close;
		}
	}

// ═══════════════════════════════════════
// STANDARD TELEPORT (FREE)
// ═══════════════════════════════════════
L_StandardWarp:
	mes "[Standard Teleport]";
	mes "^00FF00No cost for VIP!^000000";
	next;
	
	switch(select(
		"Prontera:Geffen:Payon:Alberta:Morocc:Back"
	)) {
		case 1: warp "prontera", 150, 150; end;
		case 2: warp "geffen", 120, 100; end;
		case 3: warp "payon", 152, 75; end;
		case 4: warp "alberta", 117, 56; end;
		case 5: warp "morocc", 159, 93; end;
		case 6: return;
	}

// ═══════════════════════════════════════
// EXCLUSIVE VIP AREAS
// ═══════════════════════════════════════
L_VIPAreas:
	mes "[VIP Areas]";
	mes "Exclusive locations for members!";
	next;
	
	switch(select(
		"VIP Lounge:VIP Hunting Ground:VIP Boss Room:Back"
	)) {
		case 1:
			mes "Going to VIP Lounge...";
			close2;
			warp "vip_lounge", 50, 50;
			end;
			
		case 2:
			mes "Going to VIP Hunting Ground...";
			close2;
			warp "vip_hunt", 100, 100;
			end;
			
		case 3:
			mes "Going to VIP Boss Room...";
			close2;
			warp "vip_boss", 150, 150;
			end;
			
		case 4:
			return;
	}

// ═══════════════════════════════════════
// PARTY TELEPORT
// ═══════════════════════════════════════
L_PartyWarp:
	mes "[Party Teleport]";
	mes "Take your party with you!";
	next;
	
	// Check party
	if (!getcharid(1)) {
		mes "You're not in a party!";
		next;
		return;
	}
	
	// Check if leader
	if (!getpartyleader(getcharid(1), 2)) {
		mes "Only the leader can use this!";
		next;
		return;
	}
	
	mes "Destination:";
	next;
	
	switch(select("Dungeon:Boss Room:Back")) {
		case 1:
			mes "Teleporting party...";
			close2;
			warpparty "dungeon", 100, 100, getcharid(1), "";
			end;
			
		case 2:
			mes "Teleporting party...";
			close2;
			warpparty "boss_room", 50, 50, getcharid(1), "";
			end;
			
		case 3:
			return;
	}

// ═══════════════════════════════════════
// PERSONAL BOOKMARKS
// ═══════════════════════════════════════
L_Bookmarks:
	mes "[Bookmarks]";
	mes "Locations saved by you!";
	next;
	
	// System of 5 bookmarks
	mes "Manage Bookmarks:";
	next;
	
	switch(select(
		"View Bookmarks:Save Current Location:Teleport to Bookmark:Remove Bookmark:Back"
	)) {
		case 1:  // View
			mes "[Your Bookmarks]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			
			for (.@i = 0; .@i < 5; .@i++) {
				if (#vip_bm_map$[.@i] != "") {
					mes (.@i + 1) + ". " + #vip_bm_name$[.@i];
					mes "   " + #vip_bm_map$[.@i] + " (" + #vip_bm_x[.@i] + "," + #vip_bm_y[.@i] + ")";
				} else {
					mes (.@i + 1) + ". ^808080(empty)^000000";
				}
			}
			next;
			break;
			
		case 2:  // Save
			mes "Save in which slot? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Invalid slot!";
				next;
				break;
			}
			
			.@slot--;
			
			mes "Bookmark name:";
			next;
			input .@name$;
			
			// Get current position
			getmapxy(.@map$, .@x, .@y, 0);
			
			// Save
			#vip_bm_name$[.@slot] = .@name$;
			#vip_bm_map$[.@slot] = .@map$;
			#vip_bm_x[.@slot] = .@x;
			#vip_bm_y[.@slot] = .@y;
			
			mes "Bookmark saved!";
			next;
			break;
			
		case 3:  // Teleport
			mes "Which bookmark? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Invalid slot!";
				next;
				break;
			}
			
			.@slot--;
			
			if (#vip_bm_map$[.@slot] == "") {
				mes "Empty bookmark!";
				next;
				break;
			}
			
			mes "Teleporting to:";
			mes #vip_bm_name$[.@slot];
			close2;
			
			warp #vip_bm_map$[.@slot], #vip_bm_x[.@slot], #vip_bm_y[.@slot];
			end;
			
		case 4:  // Remove
			mes "Remove which? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Invalid slot!";
				next;
				break;
			}
			
			.@slot--;
			
			#vip_bm_name$[.@slot] = "";
			#vip_bm_map$[.@slot] = "";
			
			mes "Bookmark removed!";
			next;
			break;
			
		case 5:  // Back
			return;
	}
	
	return;

// ═══════════════════════════════════════
// TELEPORT TO PLAYER
// ═══════════════════════════════════════
L_PlayerWarp:
	mes "[Teleport to Player]";
	mes "Go to an online player!";
	next;
	
	mes "Enter player name:";
	next;
	input .@player$;
	
	// Check if online
	if (!isloggedin(getcharid(3, .@player$))) {
		mes "Player offline or doesn't exist!";
		next;
		return;
	}
	
	// Get player position
	attachrid(getcharid(3, .@player$));
	getmapxy(.@map$, .@x, .@y, 0);
	detachrid();
	
	mes "Teleport to:";
	mes "^0000FF" + .@player$ + "^000000";
	mes .@map$ + " (" + .@x + "," + .@y + ")";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Teleporting...";
		close2;
		warp .@map$, .@x, .@y;
		end;
	}
	
	return;
}
```

---

## 📚 Lesson Summary

VIP features created:

✅ Unlimited free teleport  
✅ Exclusive VIP areas  
✅ Party teleport  
✅ Bookmark system (5 slots)  
✅ Teleport to players  

---

## 🔜 Next Lesson

**PROJECT: Taxi System** - Paid transport system with driver NPCs!

---

**[→ Next Lesson: PROJECT - Taxi System](lesson-16-projeto-taxi.md)**

[← Previous Lesson](lesson-14-fast-travel.md) | [Back to Module](README.md)
