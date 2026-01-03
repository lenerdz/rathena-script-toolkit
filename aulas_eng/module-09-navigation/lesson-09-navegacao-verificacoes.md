# Lesson 09: Navigation with Checks and Requirements

## 🎯 Lesson Objective

Create intelligent navigation systems that verify multiple conditions (level, quest, item, time) before allowing teleport.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 Why Checks are Important?

### Problem: Uncontrolled Teleport

Imagine allowing any player to go anywhere:

```javascript
// BAD - No checks
prontera,150,150,4	script	Bad Warper	4_M_SAGE_C	{
	warp "pvp_arena", 50, 50;  // ❌ Level 1 goes to PvP?
	end;
}
```

**Consequences:**
- Newbies in dangerous areas
- Players without quest accessing rewards
- Game imbalance
- Exploits and cheating

### Solution: Check System

```javascript
// GOOD - With checks
prontera,150,150,4	script	Smart Warper	4_M_SAGE_C	{
	// Check level
	if (BaseLevel < 50) {
		mes "Minimum level: 50";
		close;
	}
	
	// Check quest
	if (checkquest(1000) != 2) {
		mes "Complete the quest first!";
		close;
	}
	
	// All OK!
	warp "pvp_arena", 50, 50;
	end;
}
```

**Benefits:**
- Natural progression
- Appropriate challenges
- Balanced economy
- Fair experience

---

## 🎓 Types of Checks

Let's explore each type in depth:

### 1. Level Check

#### Base Level

```javascript
if (BaseLevel < minimum_level) {
	// Doesn't meet requirement
}
```

**Complete Example:**

```javascript
prontera,150,150,4	script	Level Gate	4_M_SAGE_C	{
	mes "[Level Gate]";
	mes "Teleport to Advanced Area";
	next;
	
	.@required_level = 75;
	
	mes "[Level Gate]";
	mes "Requirement: Base Level ^FF0000" + .@required_level + "^000000";
	mes "Your level: ^0000FF" + BaseLevel + "^000000";
	next;
	
	if (BaseLevel < .@required_level) {
		mes "[Level Gate]";
		mes "^FF0000Access Denied!^000000";
		mes " ";
		mes "You need:";
		mes "^FF0000" + (.@required_level - BaseLevel) + " more levels^000000";
		mes " ";
		mes "Keep training!";
		close;
	}
	
	mes "[Level Gate]";
	mes "^00FF00Requirement Met!^000000";
	mes " ";
	mes "Teleport to advanced area?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Teleporting...";
		close2;
		warp "advanced_area", 100, 100;
		end;
	}
	
	close;
}
```

#### Job Level

```javascript
if (JobLevel < 40) {
	mes "Minimum Job Level: 40";
	close;
}
```

#### Combined (Base AND Job)

```javascript
if (BaseLevel < 99 || JobLevel < 50) {
	mes "Requirements:";
	mes "• Base Level 99";
	mes "• Job Level 50";
	close;
}
```

### 2. Quest Check

```javascript
// checkquest(quest_id) returns:
// -1 = Quest not started
//  0 = Quest in progress (not completed)
//  1 = Quest completed but not turned in
//  2 = Quest complete AND turned in (done)
```

**Detailed Example:**

```javascript
prontera,155,150,4	script	Quest Gate	4_F_SISTER	{
	mes "[Quest Gate]";
	mes "Restricted area for those who";
	mes "completed the Main Quest!";
	next;
	
	.@quest_id = 1000;  // Quest ID
	.@quest_status = checkquest(.@quest_id);
	
	mes "[Quest Gate]";
	mes "Quest Status:";
	mes " ";
	
	switch (.@quest_status) {
		case -1:
			mes "Status: ^FF0000Not Started^000000";
			mes " ";
			mes "You need to start the quest";
			mes "with Questmaster NPC!";
			close;
			
		case 0:
		case 1:
			mes "Status: ^FF8000In Progress^000000";
			mes " ";
			mes "Complete and turn in the quest";
			mes "before accessing this area!";
			close;
			
		case 2:
			mes "Status: ^00FF00Complete!^000000";
			mes " ";
			mes "Requirement met!";
			break;
	}
	
	next;
	
	mes "[Quest Gate]";
	mes "Teleport to special area?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Access granted!";
		close2;
		warp "special_area", 50, 50;
		end;
	}
	
	close;
}
```

### 3. Item Check

#### Check Possession

```javascript
if (countitem(ItemID) == 0) {
	mes "You don't have the required item!";
	close;
}
```

#### Check Quantity

```javascript
.@required_amount = 10;

if (countitem(909) < .@required_amount) {  // 909 = Jellopy
	mes "You need " + .@required_amount + " Jellopy!";
	mes "You only have: " + countitem(909);
	close;
}
```

**Complete Example - Teleport with Item Consumption:**

```javascript
prontera,160,150,4	script	Ticket Warper	4_M_BARBER	{
	mes "[Ticket Warper]";
	mes "Premium Teleport!";
	next;
	
	.@ticket_id = 7059;  // Warp Free Ticket
	.@ticket_name$ = "Warp Free Ticket";
	
	mes "[Ticket Warper]";
	mes "Requirement:";
	mes "^0000FF1x " + .@ticket_name$ + "^000000";
	mes " ";
	mes "You have: ^00FF00" + countitem(.@ticket_id) + "^000000";
	next;
	
	if (countitem(.@ticket_id) == 0) {
		mes "[Ticket Warper]";
		mes "^FF0000You don't have the ticket!^000000";
		mes " ";
		mes "Buy it at Kafra Shop!";
		close;
	}
	
	mes "[Ticket Warper]";
	mes "Where do you want to go?";
	next;
	
	switch(select("Dungeon A:Dungeon B:Boss Room:Cancel")) {
		case 1:
			.@dest_map$ = "dun_a";
			.@dest_x = 100;
			.@dest_y = 100;
			.@dest_name$ = "Dungeon A";
			break;
			
		case 2:
			.@dest_map$ = "dun_b";
			.@dest_x = 150;
			.@dest_y = 150;
			.@dest_name$ = "Dungeon B";
			break;
			
		case 3:
			.@dest_map$ = "boss_room";
			.@dest_x = 50;
			.@dest_y = 50;
			.@dest_name$ = "Boss Room";
			break;
			
		case 4:
			mes "Cancelled.";
			close;
	}
	
	mes "[Ticket Warper]";
	mes "Destination: ^0000FF" + .@dest_name$ + "^000000";
	mes " ";
	mes "Ticket will be consumed.";
	mes "Confirm?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		close;
	}
	
	// Consume ticket
	delitem .@ticket_id, 1;
	
	mes "[Ticket Warper]";
	mes "Ticket consumed!";
	mes "Teleporting...";
	close2;
	
	warp .@dest_map$, .@dest_x, .@dest_y;
	end;
}
```

### 4. Zeny Check

```javascript
.@required_zeny = 50000;

if (Zeny < .@required_zeny) {
	mes "Insufficient money!";
	mes "Required: " + .@required_zeny + " Zeny";
	mes "You have: " + Zeny + " Zeny";
	close;
}

// Charge
Zeny -= .@required_zeny;
```

### 5. Class/Job Check

```javascript
// Check specific job
if (Class == Job_Knight) {
	mes "Welcome, Knight!";
}

// Check if 2nd class
if (Class >= Job_Knight && Class <= Job_Crusader2) {
	mes "You are 2nd class!";
}

// Check if Transcendent
if (Upper == 1) {
	mes "You are Transcendent!";
}
```

**Example - Class-Exclusive Portal:**

```javascript
prontera,165,150,4	script	Class Gate	4_M_SAGE_C	{
	mes "[Class Gate]";
	mes "Exclusive Portal for Mages!";
	next;
	
	// Check if Mage or High Wizard
	if (Class != Job_Mage && Class != Job_Wizard && 
	    Class != Job_High_Wizard) {
		mes "[Class Gate]";
		mes "^FF0000Access Denied!^000000";
		mes " ";
		mes "Only magic classes";
		mes "can use this portal.";
		mes " ";
		mes "Your class: ^0000FF" + jobname(Class) + "^000000";
		close;
	}
	
	mes "[Class Gate]";
	mes "^00FF00Access Granted!^000000";
	mes "Welcome, " + jobname(Class) + "!";
	next;
	
	warp "mage_guild", 50, 50;
	end;
}
```

### 6. Time Check

```javascript
// gettime(type)
// 1 = Second (0-59)
// 2 = Minute (0-59)
// 3 = Hour (0-23)
// 4 = Day of week (0=Sun, 6=Sat)
// 5 = Day of month (1-31)
// 6 = Month (1-12)
// 7 = Year (ex: 2024)
// 8 = Day of year (1-366)
```

**Example - Portal that only works at certain times:**

```javascript
prontera,170,150,4	script	Time Gate	4_F_SISTER	{
	mes "[Time Gate]";
	mes "Timed Portal!";
	next;
	
	.@current_hour = gettime(3);
	
	mes "[Time Gate]";
	mes "Current time: ^0000FF" + .@current_hour + ":00^000000";
	mes " ";
	mes "Operating hours:";
	mes "^00FF0020:00 to 23:59^000000";
	next;
	
	// Check if within hours (20h to 23h)
	if (.@current_hour < 20 || .@current_hour > 23) {
		mes "[Time Gate]";
		mes "^FF0000Portal Closed!^000000";
		mes " ";
		
		if (.@current_hour < 20) {
			.@hours_left = 20 - .@current_hour;
			mes "Opens in: ^FF0000" + .@hours_left + " hours^000000";
		} else {
			mes "Closed until tomorrow at 20:00!";
		}
		
		close;
	}
	
	mes "[Time Gate]";
	mes "^00FF00Portal Open!^000000";
	mes "Teleport to Night Area?";
	next;
	
	if (select("Yes:No") == 1) {
		warp "night_area", 100, 100;
		end;
	}
	
	close;
}
```

### 7. Guild Check

```javascript
// Check if in guild
if (!getcharid(2)) {
	mes "You're not in a guild!";
	close;
}

// Check specific guild
.@guild_id = getcharid(2);
if (getguildname(.@guild_id) != "MyGuild") {
	mes "Only 'MyGuild' guild members!";
	close;
}

// Check if Guild Master
if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
	mes "Only Guild Master can access!";
	close;
}
```

---

## 🎨 Complete System: Multiple Checks

Let's create a warper that combines ALL checks:

```javascript
//═══════════════════════════════════════════════════════════
// WARPER WITH MULTIPLE CHECKS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Ultimate Warper	4_M_SAGE_C	{
	
	mes "[Ultimate Warper]";
	mes "Advanced Teleport System";
	mes "with multiple checks!";
	next;
	
	mes "[Ultimate Warper]";
	mes "Where do you want to go?";
	next;
	
	switch(select(
		"Beginner Area:"+
		"Intermediate Area:"+
		"Advanced Area:"+
		"VIP Area:"+
		"Information"
	)) {
		case 1:  // Beginner (no requirements)
			callsub(L_WarpBeginner);
			break;
			
		case 2:  // Intermediate (level + quest)
			callsub(L_WarpIntermediate);
			break;
			
		case 3:  // Advanced (level + quest + item)
			callsub(L_WarpAdvanced);
			break;
			
		case 4:  // VIP (all + time)
			callsub(L_WarpVIP);
			break;
			
		case 5:  // Info
			callsub(L_ShowInfo);
			break;
	}
	
	close;

// ═══════════════════════════════════════
// BEGINNER AREA
// ═══════════════════════════════════════
L_WarpBeginner:
	mes "[Ultimate Warper]";
	mes "^00FF00Beginner Area^000000";
	mes "No requirements!";
	next;
	
	warp "beginner_area", 100, 100;
	end;

// ═══════════════════════════════════════
// INTERMEDIATE AREA
// ═══════════════════════════════════════
L_WarpIntermediate:
	mes "[Ultimate Warper]";
	mes "^0080FFIntermediate Area^000000";
	mes " ";
	mes "Requirements:";
	mes "• Base Level 50+";
	mes "• Quest 1000 complete";
	next;
	
	// Check level
	if (BaseLevel < 50) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requirement not met!^000000";
		mes " ";
		mes "Insufficient Base Level:";
		mes "Required: 50";
		mes "You have: " + BaseLevel;
		return;
	}
	
	// Check quest
	if (checkquest(1000) != 2) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requirement not met!^000000";
		mes " ";
		mes "Complete Quest 1000!";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00All requirements met!^000000";
	mes "Teleport?";
	next;
	
	if (select("Yes:No") == 1) {
		warp "inter_area", 150, 150;
		end;
	}
	
	return;

// ═══════════════════════════════════════
// ADVANCED AREA
// ═══════════════════════════════════════
L_WarpAdvanced:
	mes "[Ultimate Warper]";
	mes "^FF8000Advanced Area^000000";
	mes " ";
	mes "Requirements:";
	mes "• Base Level 75+";
	mes "• Job Level 40+";
	mes "• Quest 2000 complete";
	mes "• 1x Warp Ticket";
	mes "• 10,000 Zeny";
	next;
	
	// Array of checks
	setarray .@checks_passed[0], 0, 0, 0, 0, 0;
	setarray .@check_names$[0],
		"Base Level 75+",
		"Job Level 40+",
		"Quest 2000",
		"Warp Ticket",
		"10,000 Zeny";
	
	// Check each requirement
	if (BaseLevel >= 75) .@checks_passed[0] = 1;
	if (JobLevel >= 40) .@checks_passed[1] = 1;
	if (checkquest(2000) == 2) .@checks_passed[2] = 1;
	if (countitem(7059) >= 1) .@checks_passed[3] = 1;
	if (Zeny >= 10000) .@checks_passed[4] = 1;
	
	// Show status
	mes "[Requirement Status]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	
	.@all_passed = 1;
	for (.@i = 0; .@i < 5; .@i++) {
		if (.@checks_passed[.@i]) {
			mes "✓ ^00FF00" + .@check_names$[.@i] + "^000000";
		} else {
			mes "✗ ^FF0000" + .@check_names$[.@i] + "^000000";
			.@all_passed = 0;
		}
	}
	
	next;
	
	if (!.@all_passed) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requirements not met!^000000";
		mes " ";
		mes "Complete all requirements";
		mes "to access this area.";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00All requirements OK!^000000";
	mes " ";
	mes "Ticket and 10k Zeny will be";
	mes "consumed. Confirm?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		return;
	}
	
	// Consume resources
	delitem 7059, 1;
	Zeny -= 10000;
	
	mes "Teleporting...";
	close2;
	warp "advanced_area", 200, 200;
	end;

// ═══════════════════════════════════════
// VIP AREA
// ═══════════════════════════════════════
L_WarpVIP:
	mes "[Ultimate Warper]";
	mes "^FF0000VIP Area^000000";
	mes " ";
	mes "Requirements:";
	mes "• Base Level 99";
	mes "• Job Level 50";
	mes "• Active VIP status";
	mes "• Time: 18:00-23:00";
	next;
	
	// Check level
	if (BaseLevel < 99 || JobLevel < 50) {
		mes "[Ultimate Warper]";
		mes "^FF0000Insufficient level!^000000";
		return;
	}
	
	// Check VIP
	if (#vip_status == 0) {
		mes "[Ultimate Warper]";
		mes "^FF0000You are not VIP!^000000";
		mes " ";
		mes "Acquire VIP status to";
		mes "access exclusive areas!";
		return;
	}
	
	// Check time
	.@hour = gettime(3);
	if (.@hour < 18 || .@hour > 23) {
		mes "[Ultimate Warper]";
		mes "^FF0000Outside operating hours!^000000";
		mes " ";
		mes "VIP area open only from";
		mes "18:00 to 23:00.";
		mes " ";
		mes "Current time: " + .@hour + ":00";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00VIP Access Granted!^000000";
	mes "Welcome to exclusive area!";
	close2;
	
	warp "vip_area", 50, 50;
	end;

// ═══════════════════════════════════════
// INFORMATION
// ═══════════════════════════════════════
L_ShowInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Beginner Area^000000";
	mes "• No requirements";
	mes " ";
	mes "^0080FFIntermediate Area^000000";
	mes "• Base Level 50+";
	mes "• Quest 1000";
	mes " ";
	mes "^FF8000Advanced Area^000000";
	mes "• Base Level 75+";
	mes "• Job Level 40+";
	mes "• Quest 2000";
	mes "• Warp Ticket";
	mes "• 10,000 Zeny";
	mes " ";
	mes "^FF0000VIP Area^000000";
	mes "• Base 99 / Job 50";
	mes "• VIP Status";
	mes "• Time: 18-23h";
	return;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Why checks are essential  
✅ Check level (Base/Job)  
✅ Check quests with `checkquest()`  
✅ Check items and consume them  
✅ Check Zeny and charge  
✅ Check class/job  
✅ Check time with `gettime()`  
✅ Check guild and permissions  
✅ Create system with multiple checks  
✅ Clear feedback to player  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Teleport Cooldown**, creating systems that limit usage frequency!

---

**[→ Next Lesson: Teleport Cooldown](lesson-10-cooldown.md)**

[← Previous Lesson](lesson-08-getmapxy.md) | [Back to Module](README.md)
