# Lesson 02: Guild Skills and Guild Buffs

## 🎯 Lesson Objective

Deeply understand the guild skills system, how to implement buffs that benefit all members, and create guild benefit systems.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Are Guild Skills?

**Guild Skills** are PASSIVE abilities that benefit the ENTIRE guild.

### Real-World Analogy:

```
COMPANY WITHOUT BENEFITS:
Employees work
    ↓
Each one for themselves
    ↓
Low motivation

COMPANY WITH BENEFITS:
Health plan (everyone)
    ↓
Meal vouchers (everyone)
    ↓
Training (everyone)
    ↓
High motivation ✅

GUILD = COMPANY
GUILD SKILLS = BENEFITS
```

---

## 💡 Types of Guild Skills (Official rAthena)

### Basic Skills:

```javascript
// 1. GD_APPROVAL (Approval)
// Allows inviting new members
ID: 10000
Max Level: 1
Effect: Enables invitation system

// 2. GD_EXTENSION (Extension)
// Increases number of members
ID: 10001
Max Level: 10
Effect: +6 members per level
  Lv 1 = 16 total members
  Lv 10 = 56 total members

// 3. GD_GLORYGUILD (Glory Guild)
// Increases members' HP
ID: 10002
Max Level: 5
Effect: +200 HP per level

// 4. GD_LEADERSHIP (Leadership)
// Increases members' STR
ID: 10003
Max Level: 5
Effect: +1 STR per level

// 5. GD_GLORYWOUNDS (Glory Wounds)
// Increases resistance
ID: 10004
Max Level: 5
Effect: +3% HP Recovery per level

// 6. GD_SOULCOLD (Soul Cold)
// Increases SP
ID: 10005
Max Level: 5
Effect: +10 SP per level

// 7. GD_HAWKEYES (Hawk Eyes)
// Increases DEX
ID: 10006
Max Level: 5
Effect: +1 DEX per level

// 8. GD_BATTLEORDER (Battle Order)
// Restores party HP/SP
ID: 10007
Max Level: 1
Effect: Active skill

// 9. GD_REGENERATION (Regeneration)
// HP/SP regeneration
ID: 10008
Max Level: 3
Effect: Increases recovery

// 10. GD_RESTORE (Restore)
// Restore guild HP/SP
ID: 10009
Max Level: 1
Effect: Active skill
```

---

## 🔍 How Guild Skills Work?

### Internal Mechanic:

```
Guild learns skill
    ↓
Skill becomes PERMANENT in guild
    ↓
ALL members receive benefit
    ↓
Automatically
    ↓
While they're in guild
```

---

## 🎨 Essential Commands

### 1. `guildskill`

Learn a guild skill.

```javascript
guildskill skill_id, level;

Examples:
guildskill 10000, 1;  // Approval Lv 1
guildskill 10001, 5;  // Extension Lv 5
guildskill 10002, 3;  // Glory Guild Lv 3
```

**Important:**
- Only Guild Master can learn
- Guild needs sufficient level
- Some skills have prerequisites

### 2. `getguildinfo`

Get guild information.

```javascript
getguildinfo(type, guild_id)

Types:
0 = Guild name
1 = Guild Master name
2 = Guild Level
3 = Connection (deprecated)
4 = Max Members
5 = Average Level
6 = Castles (WoE)
```

### 3. `guildgetexp`

Give EXP to guild.

```javascript
guildgetexp amount;

Example:
guildgetexp 10000;  // Guild gains 10k EXP
```

---

## 🎯 Guild Skills NPC (Step by Step)

```javascript
//═══════════════════════════════════════════════════════════
// GUILD SKILL MASTER - COMPLETE VERSION
//═══════════════════════════════════════════════════════════

prontera,165,190,4	script	Guild Skill Master	4_M_JOB_BLACKSMITH	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Skill Master]";
		mes "You need to be in a";
		mes "^FF0000guild^000000 to learn guild skills!";
		close;
	}
	
	// Check if Guild Master
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "[Skill Master]";
		mes "Only the ^0000FFGuild Master^000000";
		mes "can learn guild skills!";
		mes " ";
		mes "Current Guild Master:";
		mes "^FFD700" + getguildinfo(1, .@guild_id) + "^000000";
		close;
	}
	
	mes "[Skill Master]";
	mes "^0000FFGuild Skills System^000000";
	mes "════════════════════";
	mes " ";
	mes "Guild: ^FFD700" + getguildinfo(0, .@guild_id) + "^000000";
	mes "Level: " + getguildinfo(2, .@guild_id);
	next;
	
	mes "[Skill Master]";
	mes "Choose a category:";
	next;
	
	switch (select("Essential Skills:Attribute Skills:View Learned Skills:Cancel")) {
		case 1: goto L_Essential;
		case 2: goto L_Attribute;
		case 3: goto L_Learned;
		case 4: close;
	}

L_Essential:
	mes "[Skill Master]";
	mes "^00FF00Essential Skills^000000";
	mes "════════════════════";
	mes " ";
	mes "1. ^0000FFApproval^000000 (Lv 1)";
	mes "   Allows inviting members";
	mes "   Cost: ^FF0000500,000 Zeny^000000";
	mes " ";
	mes "2. ^0000FFExtension^000000 (Lv 1-10)";
	mes "   +6 members per level";
	mes "   Cost: ^FF000050,000 Zeny/level^000000";
	next;
	
	.@choice = select("Learn Approval:Learn Extension:Back");
	
	switch (.@choice) {
		case 1: // Approval
			if (Zeny < 500000) {
				mes "^FF0000Insufficient Zeny!^000000";
				close;
			}
			
			Zeny -= 500000;
			guildskill 10000, 1;
			
			mes "[Skill Master]";
			mes "^00FF00Skill learned!^000000";
			announce "Guild " + getguildinfo(0, .@guild_id) + " learned Approval!", bc_guild | bc_blue;
			close;
			
		case 2: // Extension
			mes "Which level? (1-10)";
			next;
			input .@level, 1, 10;
			
			.@cost = 50000 * .@level;
			
			if (Zeny < .@cost) {
				mes "^FF0000Insufficient Zeny!^000000";
				close;
			}
			
			Zeny -= .@cost;
			guildskill 10001, .@level;
			
			mes "[Skill Master]";
			mes "^00FF00Extension Lv " + .@level + " learned!^000000";
			mes "Max members now: ^00FF00" + getguildinfo(4, .@guild_id) + "^000000";
			announce "Guild " + getguildinfo(0, .@guild_id) + " learned Extension Lv " + .@level + "!", bc_guild | bc_blue;
			close;
	}

L_Attribute:
	mes "[Skill Master]";
	mes "^00FF00Attribute Skills^000000";
	mes "════════════════════";
	mes " ";
	mes "Increase ALL members' attributes!";
	next;
	
	mes "1. ^0000FFGlory Guild^000000 (Lv 1-5)";
	mes "   +200 Max HP per level";
	mes "2. ^0000FFLeadership^000000 (Lv 1-5)";
	mes "   +1 STR per level";
	mes "3. ^0000FFSoul Cold^000000 (Lv 1-5)";
	mes "   +10 Max SP per level";
	mes "4. ^0000FFHawk Eyes^000000 (Lv 1-5)";
	mes "   +1 DEX per level";
	next;
	
	.@choice = select("Glory Guild (HP):Leadership (STR):Soul Cold (SP):Hawk Eyes (DEX):Back");
	
	if (.@choice == 5) goto L_Start;
	
	mes "Which level? (1-5)";
	next;
	input .@level, 1, 5;
	
	.@cost = 100000 * .@level;
	
	if (Zeny < .@cost) {
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	Zeny -= .@cost;
	
	switch (.@choice) {
		case 1: guildskill 10002, .@level; .@name$ = "Glory Guild"; break;
		case 2: guildskill 10003, .@level; .@name$ = "Leadership"; break;
		case 3: guildskill 10005, .@level; .@name$ = "Soul Cold"; break;
		case 4: guildskill 10006, .@level; .@name$ = "Hawk Eyes"; break;
	}
	
	mes "^00FF00" + .@name$ + " Lv " + .@level + " learned!^000000";
	close;

L_Learned:
	mes "[Skill Master]";
	mes "To view learned skills,";
	mes "open Guild window (Alt+G)";
	mes "and go to Skills tab.";
	close;
}
```

---

## 🔥 Temporary Guild Buff System

Now let's create TEMPORARY buffs that any member can activate:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD BUFF SYSTEM
// Temporary buffs for entire guild
//═══════════════════════════════════════════════════════════

prontera,170,190,4	script	Guild Buff Master	4_F_SISTER	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Buff Master]";
		mes "Guild members only!";
		close;
	}
	
	mes "[Buff Master]";
	mes "^0000FFGuild Buff System^000000";
	mes "════════════════════";
	mes " ";
	mes "Available buffs for your guild!";
	mes "All ONLINE members will receive!";
	next;
	
	// Check if buff already active
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	if (.@buff_expire > gettimetick(2)) {
		.@remaining = .@buff_expire - gettimetick(2);
		.@mins = .@remaining / 60;
		
		mes "[Buff Master]";
		mes "Your guild ALREADY has an active buff!";
		mes " ";
		mes "Current buff: ^00FF00" + getd("$guild_" + .@guild_id + "_buff_name$") + "^000000";
		mes "Remaining time: ^0000FF" + .@mins + " minutes^000000";
		close;
	}
	
	mes "[Buff Master]";
	mes "Choose a buff:";
	mes " ";
	mes "1. ^FF0000ATK +10%^000000 (1 hour)";
	mes "   Cost: 100,000 Zeny";
	mes " ";
	mes "2. ^0000FFDEF +20%^000000 (1 hour)";
	mes "   Cost: 100,000 Zeny";
	mes " ";
	mes "3. ^00FF00EXP +50%^000000 (30 min)";
	mes "   Cost: 200,000 Zeny";
	mes " ";
	mes "4. ^FFD700DROP +30%^000000 (30 min)";
	mes "   Cost: 200,000 Zeny";
	next;
	
	.@choice = select("ATK +10%:DEF +20%:EXP +50%:DROP +30%:Cancel");
	
	if (.@choice == 5) close;
	
	// Define buff data
	switch (.@choice) {
		case 1:
			.@buff_name$ = "ATK +10%";
			.@cost = 100000;
			.@duration = 3600;  // 1 hour
			.@buff_type = 1;
			break;
		case 2:
			.@buff_name$ = "DEF +20%";
			.@cost = 100000;
			.@duration = 3600;
			.@buff_type = 2;
			break;
		case 3:
			.@buff_name$ = "EXP +50%";
			.@cost = 200000;
			.@duration = 1800;  // 30 min
			.@buff_type = 3;
			break;
		case 4:
			.@buff_name$ = "DROP +30%";
			.@cost = 200000;
			.@duration = 1800;
			.@buff_type = 4;
			break;
	}
	
	mes "[Buff Master]";
	mes "Selected buff:";
	mes "^00FF00" + .@buff_name$ + "^000000";
	mes " ";
	mes "Duration: " + (.@duration / 60) + " minutes";
	mes "Cost: ^FF0000" + .@cost + " Zeny^000000";
	next;
	
	mes "Activate buff?";
	next;
	
	if (select("Yes!:No") == 2) {
		mes "Cancelled.";
		close;
	}
	
	if (Zeny < .@cost) {
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	Zeny -= .@cost;
	
	// Save buff in guild
	setd "$guild_" + .@guild_id + "_buff_expire", gettimetick(2) + .@duration;
	setd "$guild_" + .@guild_id + "_buff_type", .@buff_type;
	setd "$guild_" + .@guild_id + "_buff_name$", .@buff_name$;
	
	// Announce to guild
	announce "Guild Buff activated: " + .@buff_name$ + " for " + (.@duration / 60) + " minutes!", bc_guild | bc_blue;
	
	mes "[Buff Master]";
	mes "^00FF00Buff activated!^000000";
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ What guild skills are and why they exist  
✅ Official rAthena guild skill types  
✅ How guild skills benefit ALL members  
✅ guildskill command to learn  
✅ getguildinfo command for information  
✅ Create complete guild skills NPC  
✅ Temporary guild buffs system  
✅ Apply buffs to all members  
✅ Save and check active buffs  

---

**[→ Next Lesson: Guild Emblem and WoE](lesson-03-guild-emblem-woe.md)**

[← Previous Lesson](lesson-01-guild-storage.md) | [Back to Module](README.md)
