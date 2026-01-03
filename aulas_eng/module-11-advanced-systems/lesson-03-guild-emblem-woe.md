# Lesson 03: Guild Emblem and War of Emperium (WoE)

## 🎯 Lesson Objective

Understand the guild emblem system, War of Emperium (WoE), castles, and territorial conquest systems.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Is Guild Emblem?

**Guild Emblem** = Visual logo/symbol of your guild.

### Real-World Analogy:

```
COMPANIES HAVE LOGOS:
Nike → Swoosh
Apple → Bitten apple
McDonald's → Golden arches

GUILDS HAVE EMBLEMS:
Appears on:
- Guild window
- Above members (castles)
- On conquered castles
- On equipment (Guild Banners)
```

### Why Do Emblems Exist?

**Visual Identity:**
```
Guild without emblem:
"Which guild is this?"
    ↓
No visual identity ❌

Guild with unique emblem:
Custom logo
    ↓
Instant recognition
    ↓
"Ah, it's guild X!" ✅
```

---

## 💡 Emblem System in rAthena

### Technical Specifications:

```
Format: BMP (Bitmap)
Size: 24x24 pixels
Colors: 256 colors (8-bit)
Location: data/emblem/

Generated file:
emblem_<guild_id>.bmp

Example:
emblem_12345.bmp = Guild ID 12345's emblem
```

### How It Works:

```
1. Guild Master creates 24x24 BMP image
    ↓
2. Loads in RO client
    ↓
3. Client sends to server
    ↓
4. Server saves in data/emblem/
    ↓
5. Everyone sees the emblem
```

---

## 🏰 War of Emperium (WoE) - Concepts

**WoE** = War of castle conquest between guilds.

### How It Works:

```
WOE SCHEDULE:
Server announces "WoE started!"
    ↓
Castles become vulnerable
    ↓
Guilds attack castles
    ↓
Break EMPERIUM = Conquest
    ↓
Guild conquers castle
    ↓
Receives benefits/treasure
    ↓
WoE ends → Castle locks
```

### WoE Maps:

```
PRONTERA (prtg_cas01 to prtg_cas05):
- 5 castles in Prontera
- Different difficulties
- Varied rewards

GEFFEN (gefg_cas01 to gefg_cas05):
- 5 castles in Geffen
- Magical castles
- Geffen drops

PAYON (payg_cas01 to payg_cas05):
- 5 castles in Payon
- Oriental style
- Payon drops

ALDEBARAN (aldeg_cas01 to aldeg_cas05):
- 5 castles in Al De Baran
- Technological castles
- Aldebaran drops
```

---

## 🎨 WoE Commands

### 1. `agitstart` / `agitend`

Start/end WoE.

```javascript
// Start WoE
agitstart;

// End WoE
agitend;

// Check if WoE is active
if (agitcheck()) {
	mes "WoE is active!";
}
else {
	mes "WoE is not active.";
}
```

### 2. `gvgon` / `gvgoff`

Activate/deactivate GvG mode on a map.

```javascript
// Activate GvG
gvgon "prtg_cas01";

// Deactivate GvG
gvgoff "prtg_cas01";
```

### 3. `getcastledata` / `setcastledata`

Get/set castle data.

```javascript
getcastledata("castle_map", type)

Types:
1 = Guild ID castle owner
2 = Economy
3 = Defense
4 = Guardian 0 HP
5 = Guardian 1 HP
... (up to guardian 7)
10 = Gate status
// etc...
```

**Example:**
```javascript
// See who owns castle
.@owner_guild = getcastledata("prtg_cas01", 1);

if (.@owner_guild == 0) {
	mes "Castle has no owner!";
}
else {
	mes "Owner: " + getguildname(.@owner_guild);
}
```

### 4. `flagemblem`

Display guild emblem on object.

```javascript
// On an NPC/Flag
flagemblem guild_id;

// Automatically gets guild emblem
```

---

## 🔧 WoE Information NPC

```javascript
//═══════════════════════════════════════════════════════════
// WOE INFORMATION NPC
//═══════════════════════════════════════════════════════════

prontera,175,190,4	script	WoE Info	4_M_KNIGHT_BLACK	{
	
	mes "[WoE Information]";
	mes "^0000FFWar of Emperium^000000";
	mes "════════════════════";
	mes " ";
	
	// Check if WoE is active
	if (agitcheck()) {
		mes "Status: ^00FF00ACTIVE^000000";
		mes " ";
		mes "WoE is happening now!";
		mes "Conquer castles for your guild!";
	}
	else {
		mes "Status: ^FF0000INACTIVE^000000";
		mes " ";
		mes "WoE is not active at the moment.";
	}
	
	next;
	
	mes "[WoE Information]";
	mes "What would you like to know?";
	next;
	
	switch (select("What is WoE?:View Castles:View Castle Owner:My Guild:Cancel")) {
		case 1: goto L_WhatIsWoE;
		case 2: goto L_ViewCastles;
		case 3: goto L_ViewOwner;
		case 4: goto L_MyGuild;
		case 5: close;
	}

L_WhatIsWoE:
	mes "[WoE Information]";
	mes "^0000FFWar of Emperium^000000";
	mes " ";
	mes "It's a war between guilds";
	mes "to conquer castles!";
	next;
	
	mes "[WoE Information]";
	mes "^FFD700How it works:^000000";
	mes " ";
	mes "1. WoE starts at scheduled time";
	mes "2. Guilds attack castles";
	mes "3. Destroy EMPERIUM = Conquest";
	mes "4. Guild gains benefits";
	mes "5. WoE ends → Castle locks";
	close;

L_ViewCastles:
	mes "[WoE Information]";
	mes "Choose a region:";
	next;
	
	switch (select("Prontera:Geffen:Payon:Al De Baran:Back")) {
		case 1: .@region$ = "Prontera"; .@prefix$ = "prtg_cas"; break;
		case 2: .@region$ = "Geffen"; .@prefix$ = "gefg_cas"; break;
		case 3: .@region$ = "Payon"; .@prefix$ = "payg_cas"; break;
		case 4: .@region$ = "Al De Baran"; .@prefix$ = "aldeg_cas"; break;
		case 5: goto L_Start;
	}
	
	mes "[WoE Information]";
	mes "^0000FF" + .@region$ + "^000000";
	mes "════════════════════";
	mes " ";
	
	// List 5 castles
	for (.@i = 1; .@i <= 5; .@i++) {
		.@castle$ = .@prefix$ + "0" + .@i;
		.@owner = getcastledata(.@castle$, 1);
		
		mes "^FFD700Castle " + .@i + ":^000000";
		
		if (.@owner == 0) {
			mes "  Owner: ^FF0000Nobody^000000";
		}
		else {
			mes "  Owner: ^00FF00" + getguildname(.@owner) + "^000000";
		}
		
		if (.@i < 5) mes " ";
	}
	
	close;

L_ViewOwner:
	mes "[WoE Information]";
	mes "Enter castle map name:";
	mes " ";
	mes "Examples:";
	mes "prtg_cas01";
	mes "gefg_cas03";
	mes "payg_cas05";
	next;
	
	input .@castle_map$;
	
	.@owner = getcastledata(.@castle_map$, 1);
	
	if (.@owner == -1) {
		mes "^FF0000Castle not found!^000000";
		close;
	}
	
	mes "[WoE Information]";
	mes "Castle: ^0000FF" + .@castle_map$ + "^000000";
	mes " ";
	
	if (.@owner == 0) {
		mes "Owner: ^FF0000Nobody^000000";
		mes " ";
		mes "This castle is available";
		mes "for conquest!";
	}
	else {
		mes "Owner: ^00FF00" + getguildname(.@owner) + "^000000";
		mes "Guild Master: " + getguildinfo(1, .@owner);
		
		.@economy = getcastledata(.@castle_map$, 2);
		.@defense = getcastledata(.@castle_map$, 3);
		
		mes " ";
		mes "Economy: " + .@economy;
		mes "Defense: " + .@defense;
	}
	
	close;

L_MyGuild:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "You're not in a guild!";
		close;
	}
	
	mes "[WoE Information]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	
	// Check how many castles guild has
	.@castle_count = 0;
	
	// Castle arrays
	setarray .@castles$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03", "prtg_cas04", "prtg_cas05",
		"gefg_cas01", "gefg_cas02", "gefg_cas03", "gefg_cas04", "gefg_cas05",
		"payg_cas01", "payg_cas02", "payg_cas03", "payg_cas04", "payg_cas05",
		"aldeg_cas01", "aldeg_cas02", "aldeg_cas03", "aldeg_cas04", "aldeg_cas05";
	
	mes "Conquered castles:";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@castles$); .@i++) {
		.@owner = getcastledata(.@castles$[.@i], 1);
		
		if (.@owner == .@guild_id) {
			.@castle_count++;
			mes "• ^00FF00" + .@castles$[.@i] + "^000000";
		}
	}
	
	if (.@castle_count == 0) {
		mes "^FF0000No castles yet!^000000";
		mes " ";
		mes "Participate in WoE to";
		mes "conquer castles!";
	}
	else {
		mes " ";
		mes "Total: ^00FF00" + .@castle_count + " castle(s)^000000";
	}
	
	close;
}
```

---

## 🏰 WoE Control Script

Automatic WoE system with schedules:

```javascript
//═══════════════════════════════════════════════════════════
// AUTOMATIC WOE CONTROLLER
//═══════════════════════════════════════════════════════════

-	script	WoE_Controller	-1,{
end;

OnInit:
	// Configure WoE schedules
	// Format: "Day|Start Hour|End Hour"
	
	// Example: Wednesday and Saturday, 8PM to 10PM
	setarray .woe_times$[0],
		"3|20|22",  // Wednesday (day 3)
		"6|20|22";  // Saturday (day 6)
	
	// WoE maps
	setarray .woe_maps$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03",
		"gefg_cas01", "gefg_cas02";
	
	end;

// Check every minute
OnMinute00:
OnMinute01:
// ... up to OnMinute59

	.@day = gettime(GETTIME_DAYOFWEEK);  // 0=Sun, 1=Mon, ..., 6=Sat
	.@hour = gettime(GETTIME_HOUR);
	
	// Check if should start WoE
	for (.@i = 0; .@i < getarraysize(.woe_times$); .@i++) {
		explode(.@parts$, .woe_times$[.@i], "|");
		
		.@woe_day = atoi(.@parts$[0]);
		.@start_hour = atoi(.@parts$[1]);
		.@end_hour = atoi(.@parts$[2]);
		
		// Check if it's time to start
		if (.@day == .@woe_day && .@hour == .@start_hour && gettime(GETTIME_MINUTE) == 0) {
			donpcevent "WoE_Controller::OnWoEStart";
			end;
		}
		
		// Check if it's time to end
		if (.@day == .@woe_day && .@hour == .@end_hour && gettime(GETTIME_MINUTE) == 0) {
			donpcevent "WoE_Controller::OnWoEEnd";
			end;
		}
	}
	
	end;

OnWoEStart:
	// Activate WoE
	agitstart;
	
	// Activate GvG on maps
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		gvgon .woe_maps$[.@i];
	}
	
	// Announcements
	announce "═══════════════════════════════", bc_all | bc_WoE;
	announce "WAR OF EMPERIUM STARTED!", bc_all | bc_WoE;
	announce "Conquer castles for your guild!", bc_all | bc_WoE;
	announce "═══════════════════════════════", bc_all | bc_WoE;
	
	end;

OnWoEEnd:
	// Deactivate WoE
	agitend;
	
	// Deactivate GvG on maps
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		gvgoff .woe_maps$[.@i];
	}
	
	// Announcements
	announce "═══════════════════════════════", bc_all | bc_WoE;
	announce "WAR OF EMPERIUM ENDED!", bc_all | bc_WoE;
	announce "Congratulations to conquerors!", bc_all | bc_WoE;
	announce "═══════════════════════════════", bc_all | bc_WoE;
	
	// Give rewards
	donpcevent "WoE_Controller::OnGiveRewards";
	
	end;

OnGiveRewards:
	// For each castle, give treasure
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		.@owner = getcastledata(.woe_maps$[.@i], 1);
		
		if (.@owner > 0) {
			announce "Guild " + getguildname(.@owner) + " receives rewards from " + .woe_maps$[.@i] + "!", bc_all | bc_blue;
		}
	}
	
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ What guild emblem is and how it works  
✅ War of Emperium (WoE) system  
✅ agitstart/agitend/agitcheck commands  
✅ gvgon/gvgoff commands  
✅ getcastledata for castle information  
✅ Create WoE information NPC  
✅ Automatic WoE control system  
✅ Scheduled times  
✅ Announcements and rewards  

---

**[→ Next Lesson: Guild vs Guild Systems](lesson-04-gvg-systems.md)**

[← Previous Lesson](lesson-02-guild-skills.md) | [Back to Module](README.md)
