# Lesson 06: Advanced Navigation Commands

## 🎯 Lesson Objective

Master advanced navigation commands: `warpparty`, `warpguild`, `areawarp`, `warppartner` and mass teleport techniques.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 Beyond Simple Warp

So far we've used `warp` to teleport **one player at a time**. But what if you want to:

- Teleport an entire party?
- Teleport an entire guild?
- Teleport everyone in an area?
- Teleport couple (partner)?

For this there are specialized commands!

---

## 👥 `warpparty` - Party Teleport

### What is Party?

Party (group) is when players join together to hunt/quest together.

### Syntax:

```javascript
warpparty "map", x, y, party_id, "origin_map";
```

**Parameters:**
- `map`: Destination
- `x, y`: Coordinates (0,0 = random)
- `party_id`: Party ID
- `origin_map`: Warp only members on this map (optional, use `""` to ignore)

### Basic Example:

```javascript
prontera,150,150,4	script	Party Warper	4_M_SAGE_C	{
	mes "[Party Warper]";
	mes "Group teleport!";
	next;
	
	// Check if in party
	if (!getcharid(1)) {
		mes "[Party Warper]";
		mes "You're not in a party!";
		mes " ";
		mes "Create or join a party first.";
		close;
	}
	
	// Check if leader
	if (!getpartyleader(getcharid(1), 2)) {
		mes "[Party Warper]";
		mes "Only the ^FF0000party leader^000000";
		mes "can use this service!";
		close;
	}
	
	mes "[Party Warper]";
	mes "Do you want to teleport entire party";
	mes "to Geffen?";
	next;
	
	if (select("Yes:No") == 1) {
		.@party_id = getcharid(1);
		
		mes "[Party Warper]";
		mes "Teleporting party...";
		close2;
		
		// Warp entire party
		warpparty "geffen", 120, 100, .@party_id, "";
		
		// Announce
		announce "Party teleported to Geffen!", bc_party | bc_blue;
		end;
	}
	
	close;
}
```

**Analysis:**

1. **`getcharid(1)`** = returns party ID (0 if not in party)
2. **`getpartyleader()`** = checks if is leader
3. **`warpparty()`** = teleports ALL party members

---

## 🎓 Understanding `getcharid()`

Very important command! Returns player IDs:

```javascript
getcharid(type);
```

**Types:**
- `0` = Character ID (default)
- `1` = Party ID
- `2` = Guild ID
- `3` = Account ID
- `4` = Battleground ID
- `5` = Clan ID

### Examples:

```javascript
// Check if in party
if (getcharid(1)) {
	mes "You're in a party!";
} else {
	mes "You're NOT in a party!";
}

// Check if in guild
if (getcharid(2)) {
	mes "You're in a guild!";
} else {
	mes "You're NOT in a guild!";
}
```

---

## 🏰 `warpguild` - Guild Teleport

Similar to `warpparty`, but for entire guilds!

### Syntax:

```javascript
warpguild "map", x, y, guild_id;
```

### Example:

```javascript
prontera,155,150,4	script	Guild Warper	4_M_BARBER	{
	mes "[Guild Warper]";
	mes "Guild teleport!";
	next;
	
	// Check if in guild
	if (!getcharid(2)) {
		mes "[Guild Warper]";
		mes "You're not in a guild!";
		close;
	}
	
	// Check if Guild Master
	if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
		mes "[Guild Warper]";
		mes "Only the ^FF0000Guild Master^000000";
		mes "can teleport the guild!";
		close;
	}
	
	mes "[Guild Warper]";
	mes "Do you want to teleport entire guild";
	mes "to WoE Castle?";
	next;
	
	if (select("Yes:No") == 1) {
		.@guild_id = getcharid(2);
		
		mes "[Guild Warper]";
		mes "Teleporting guild...";
		close2;
		
		warpguild "prtg_cas01", 100, 100, .@guild_id;
		
		announce "Guild teleported!", bc_guild | bc_blue;
		end;
	}
	
	close;
}
```

**New command:** `getguildmaster(guild_id)` = returns GM name

---

## 🌐 `areawarp` - Area Teleport

Teleports **all players** in a specific area!

### Syntax:

```javascript
areawarp "origin_map", x1, y1, x2, y2, "dest_map", dest_x, dest_y;
```

**Parameters:**
- `origin_map`: Map where area is
- `x1, y1, x2, y2`: Area coordinates (rectangle)
- `dest_map`: Where it goes
- `dest_x, dest_y`: Destination coordinates (0,0 = random)

### Area Visualization:

```
      y2 ┌────────────┐
         │            │
         │   AREA     │  ← Everyone inside will be teleported!
         │            │
      y1 └────────────┘
         x1          x2
```

### Practical Example:

```javascript
//═══════════════════════════════════════════════════════════
// EVENT: MASS TELEPORT
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Event Starter	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Restricted access!";
		close;
	}
	
	mes "[Event Starter]";
	mes "Start mass event?";
	mes " ";
	mes "Everyone in Prontera will be";
	mes "teleported to arena!";
	next;
	
	if (select("Yes:No") == 1) {
		announce "════════════════════════════════", bc_all | bc_yellow;
		announce "  ⚡ EVENT IN 10 SECONDS!", bc_all | bc_yellow;
		announce "════════════════════════════════", bc_all | bc_yellow;
		
		close2;
		
		sleep 10000;  // 10 seconds
		
		announce "Teleporting...", bc_all | bc_blue;
		
		// Teleport EVERYONE from Prontera to arena
		areawarp "prontera", 0, 0, 400, 400, "pvp_y_1-1", 0, 0;
		
		announce "Event started! Good luck!", bc_all | bc_green;
		end;
	}
	
	close;
}
```

**Use:** Mass events, map evacuation, collective transport!

---

## 💑 `warppartner` - Partner Teleport

Teleports you AND your partner (marriage) together!

### Syntax:

```javascript
warppartner "map", x, y;
```

### Romantic Example:

```javascript
//═══════════════════════════════════════════════════════════
// ROMANTIC TELEPORT
//═══════════════════════════════════════════════════════════

prontera,165,150,4	script	Cupid	4_F_VALKYRIE	{
	mes "[Cupid]";
	mes "Teleport for couples!";
	next;
	
	// Check if married
	if (!ispartneron()) {
		mes "[Cupid]";
		mes "You're not married or";
		mes "your partner is not online!";
		close;
	}
	
	mes "[Cupid]";
	mes "Do you want to go with your partner";
	mes "to a romantic location?";
	next;
	
	if (select("Yes, let's go!:No") == 1) {
		mes "[Cupid]";
		mes "How lovely! ♥";
		mes "Teleporting you both...";
		close2;
		
		// Teleport couple
		warppartner "jawaii", 150, 150;
		
		announce strcharinfo(0) + " and partner went to Jawaii! ♥", bc_self | bc_pink;
		end;
	}
	
	close;
}
```

**New commands:**
- `ispartneron()` = checks if partner is online
- `getpartnerid()` = returns partner's CID

---

## 🎯 Complete System: Transport Center

Let's integrate everything into a complete system:

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED TRANSPORT CENTER
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Transport Center	4_F_KAFRA6	{
	
	mes "[Transport Center]";
	mes "Welcome!";
	mes " ";
	mes "We have various services:";
	next;
	
	while (1) {
		mes "[Transport Center]";
		mes "Choose service:";
		next;
		
		.@menu = select(
			"Individual Teleport:"+
			"Party Teleport:"+
			"Guild Teleport:"+
			"Teleport with Partner:"+
			"View Information:"+
			"Exit"
		);
		
		switch (.@menu) {
			case 1:  // Individual
				callsub(L_Individual);
				break;
				
			case 2:  // Party
				callsub(L_Party);
				break;
				
			case 3:  // Guild
				callsub(L_Guild);
				break;
				
			case 4:  // Partner
				callsub(L_Partner);
				break;
				
			case 5:  // Info
				callsub(L_Info);
				break;
				
			case 6:  // Exit
				mes "[Transport Center]";
				mes "Thank you for visiting!";
				close;
		}
	}

// ═══════════════════════════════════════
// INDIVIDUAL TELEPORT
// ═══════════════════════════════════════
L_Individual:
	mes "[Individual Teleport]";
	mes "Where do you want to go?";
	next;
	
	switch(select("Prontera:Geffen:Payon:Cancel")) {
		case 1:
			mes "Going to Prontera...";
			close2;
			warp "prontera", 150, 150;
			end;
			
		case 2:
			mes "Going to Geffen...";
			close2;
			warp "geffen", 120, 100;
			end;
			
		case 3:
			mes "Going to Payon...";
			close2;
			warp "payon", 152, 75;
			end;
			
		case 4:
			return;
	}

// ═══════════════════════════════════════
// PARTY TELEPORT
// ═══════════════════════════════════════
L_Party:
	mes "[Party Teleport]";
	
	// Checks
	if (!getcharid(1)) {
		mes "You're not in a party!";
		next;
		return;
	}
	
	if (!getpartyleader(getcharid(1), 2)) {
		mes "Only leader can teleport party!";
		mes " ";
		mes "Current leader: ^0000FF" + getpartyleader(getcharid(1)) + "^000000";
		next;
		return;
	}
	
	// Destination menu
	mes "Teleport party to:";
	next;
	
	switch(select("Dungeon:City:Cancel")) {
		case 1:
			mes "Teleporting party to dungeon...";
			close2;
			warpparty "pay_dun00", 0, 0, getcharid(1), "";
			end;
			
		case 2:
			mes "Teleporting party to Prontera...";
			close2;
			warpparty "prontera", 150, 150, getcharid(1), "";
			end;
			
		case 3:
			return;
	}

// ═══════════════════════════════════════
// GUILD TELEPORT
// ═══════════════════════════════════════
L_Guild:
	mes "[Guild Teleport]";
	
	if (!getcharid(2)) {
		mes "You're not in a guild!";
		next;
		return;
	}
	
	if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
		mes "Only Guild Master can teleport!";
		mes " ";
		mes "Guild Master: ^0000FF" + getguildmaster(getcharid(2)) + "^000000";
		next;
		return;
	}
	
	mes "Teleport guild to WoE Castle?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Teleporting guild...";
		close2;
		warpguild "prtg_cas01", 100, 100, getcharid(2);
		end;
	}
	
	return;

// ═══════════════════════════════════════
// TELEPORT WITH PARTNER
// ═══════════════════════════════════════
L_Partner:
	mes "[Romantic Teleport]";
	
	if (!ispartneron()) {
		mes "You're not married or";
		mes "your partner is not online!";
		next;
		return;
	}
	
	mes "Go to Jawaii with your partner?";
	next;
	
	if (select("Yes ♥:No") == 1) {
		mes "How lovely! Teleporting...";
		close2;
		warppartner "jawaii", 150, 150;
		end;
	}
	
	return;

// ═══════════════════════════════════════
// INFORMATION
// ═══════════════════════════════════════
L_Info:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^0000FFYour Status:^000000";
	mes "Party: " + (getcharid(1) ? "Yes" : "No");
	mes "Guild: " + (getcharid(2) ? "Yes" : "No");
	mes "Married: " + (getpartnerid() ? "Yes" : "No");
	mes " ";
	
	if (getcharid(1)) {
		mes "Leader: " + getpartyleader(getcharid(1));
	}
	
	if (getcharid(2)) {
		mes "GM: " + getguildmaster(getcharid(2));
	}
	
	next;
	return;
}
```

---

## 💡 Important Auxiliary Commands

### 1. `getmapusers("map")`

Returns how many players are on the map:

```javascript
.@count = getmapusers("prontera");
mes "Players in Prontera: " + .@count;
```

### 2. `getareausers("map", x1, y1, x2, y2)`

Returns how many players in an area:

```javascript
.@count = getareausers("prontera", 100, 100, 200, 200);
mes "Players in area: " + .@count;
```

### 3. `getpartymember(party_id)`

Lists party members:

```javascript
getpartymember getcharid(1);

for (.@i = 0; .@i < $@partymembercount; .@i++) {
	mes "Member " + (.@i + 1) + ": " + $@partymembername$[.@i];
}
```

---

## ⚠️ Important Precautions

### 1. Always Check Permissions

```javascript
// Check if leader BEFORE warping
if (!getpartyleader(getcharid(1), 2)) {
	mes "No permission!";
	close;
}
```

### 2. Confirm Before Mass Teleport

```javascript
// ALWAYS ask for confirmation
mes "Teleport EVERYONE?";
if (select("Yes:No") == 2) return;
```

### 3. Warn Before Teleporting

```javascript
// Give time for players to prepare
announce "Teleport in 10 seconds!", bc_all;
sleep 10000;
areawarp ...
```

---

## 📚 Lesson Summary

You learned:

✅ `warpparty` to teleport parties  
✅ `warpguild` to teleport guilds  
✅ `areawarp` to teleport by area  
✅ `warppartner` to teleport couples  
✅ `getcharid()` to get IDs  
✅ Permission checks (leader, GM)  
✅ Complete transport system  
✅ Useful auxiliary commands  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Mapflags and Restrictions**, including how to block teleport, PvP, death and much more!

---

**[→ Next Lesson: Mapflags](lesson-07-mapflags.md)**

[← Previous Lesson](lesson-05-savepoint.md) | [Back to Module](README.md)
