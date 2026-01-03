# Lesson 11: Dynamic Dialogs by Context

## 🎯 Lesson Objective

Master creating dialogs that dynamically change based on **context**: time of day, location, weather, party status, guild, level, class, quest progress, and other environmental and social factors, creating NPCs that seem alive and attentive to the world around them.

**Estimated duration:** 2-3 hours  
**Level:** Advanced  
**Prerequisite:** Lessons 01-10

---

## 📖 Why Does Context Matter?

NPCs that respond to **context** don't seem like "scripted robots" - they seem like **real inhabitants** of a living world!

### Real World Analogy

```
PERSON WITHOUT CONTEXT:      PERSON WITH CONTEXT:
═══════════════════          ═══════════════════

6 AM:                        6 AM:
"Hello!"                     "Good morning! Up early!"

11 PM:                       11 PM:
"Hello!"                     "Good night! Still awake?"

Person alone:                Person alone:
"Hello!"                     "Hello! Playing solo today?"

Person in group:             Person in group:
"Hello!"                     "Hello! Nice party you have!"

Level 1:                     Level 1:
"Hello!"                     "Hello, newbie! Need help?"

Level 99:                    Level 99:
"Hello!"                     "Hello, veteran! What an honor!"
```

**Context** = NPC pays attention to the **WORLD AROUND**!

---

## 💡 Types of Context

### 1. Temporal Context (Time)

```javascript
// Time of day
.@hour = gettime(3);    // 0-23
.@minute = gettime(2);  // 0-59

// Day of week
.@weekday = gettime(4);  // 0=Sun, 1=Mon, ..., 6=Sat

// Day of month
.@day = gettime(5);      // 1-31

// Month
.@month = gettime(6);    // 1-12

// Year
.@year = gettime(7);     // ex: 2024
```

**Time Visualization:**

```
00h-05h  🌙  Dawn         "What are you doing awake?"
06h-11h  🌅  Morning      "Good morning!"
12h-13h  ☀️  Noon         "Lunchtime!"
14h-17h  🌤️  Afternoon    "Good afternoon!"
18h-20h  🌆  Evening      "It's getting dark..."
21h-23h  🌃  Night        "Good night!"
```

### 2. Social Context

```javascript
// Party
.@in_party = (getcharid(1) > 0);  // true/false
.@party_name$ = getpartyname(getcharid(1));

// Guild
.@in_guild = (getcharid(2) > 0);
.@guild_name$ = getguildname(getcharid(2));

// Marriage
.@married = (getpartnerid() > 0);
.@partner$ = getpartnername();

// Online friends
.@friends = getfriendcount();
```

### 3. Player Context

```javascript
// Level
.@base_level = BaseLevel;
.@job_level = JobLevel;

// Class
.@class = Class;
.@job_name$ = jobname(Class);

// Gender
.@gender = Sex;  // 0=Female, 1=Male

// Zeny
.@zeny = Zeny;
```

### 4. Location Context

```javascript
// Current map
.@map$ = strcharinfo(3);

// Coordinates
getmapxy(.@map$, .@x, .@y, 0);

// Temperature (custom)
if (.@map$ == "ice_dun01") {
	.@temp = -20;  // Cold!
}
else if (.@map$ == "mag_dun01") {
	.@temp = 50;   // Hot!
}
```

### 5. Progress Context

```javascript
// Quest progress
.@quest_done = #main_quest_state;

// Achievements
.@achievements = #achievement_count;

// Previous visits
.@visits = #npc_visits;

// Last time talked
.@last_talk = #npc_last_talk;
.@time_since = gettimetick(2) - .@last_talk;
```

---

## 📊 Example 1: NPC with Temporal Context

```javascript
//═══════════════════════════════════════════════════════════
// NPC: INNKEEPER WITH TEMPORAL CONTEXT
// Changes dialogs based on time, day, month
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Innkeeper	4_F_KAFRA1	{
	
	// ══════ GET TEMPORAL CONTEXT ══════
	.@hour = gettime(3);      // Hour (0-23)
	.@weekday = gettime(4);   // Day of week
	.@day = gettime(5);       // Day of month
	.@month = gettime(6);     // Month
	
	debugmes "Time: " + .@hour + "h | Day: " + .@weekday + " | Month: " + .@month;
	
	// ══════ GREETING BASED ON TIME ══════
	
	if (.@hour >= 0 && .@hour < 6) {
		// DAWN (00h-05h)
		emotion e_omg;
		
		mes "[Innkeeper]";
		mes "✨ *yawns* ✨";
		mes "Are you still awake?";
		mes "Or already up?";
		next;
		
		mes "[Innkeeper]";
		mes "At this hour... only the";
		mes "most dedicated adventurers";
		mes "are out...";
		next;
		
		mes "[Innkeeper]";
		mes "Need to rest?";
		mes "I have a quiet room...";
	}
	else if (.@hour >= 6 && .@hour < 12) {
		// MORNING (06h-11h)
		emotion e_ho;
		specialeffect EF_BLESSING;
		
		mes "[Innkeeper]";
		mes "☀️ ^FFD700Good morning^000000, " + strcharinfo(0) + "!";
		mes "*cheerful smile*";
		next;
		
		mes "[Innkeeper]";
		mes "What a beautiful day for adventures!";
		mes "The sun is shining!";
		next;
		
		mes "[Innkeeper]";
		mes "Had breakfast yet?";
		mes "I have fresh bread coming out of the oven!";
	}
	else if (.@hour == 12 || .@hour == 13) {
		// NOON (12h-13h)
		emotion e_rice;
		
		mes "[Innkeeper]";
		mes "🍽️ Noon!";
		mes "*smell of food in the air*";
		next;
		
		mes "[Innkeeper]";
		mes "Lunchtime!";
		mes "Are you hungry?";
		next;
		
		mes "[Innkeeper]";
		mes "Today we have:";
		mes "• Poring Stew";
		mes "• Roasted Fabrem";
		mes "• Apple Pie";
	}
	else if (.@hour >= 14 && .@hour < 18) {
		// AFTERNOON (14h-17h)
		emotion e_ok;
		
		mes "[Innkeeper]";
		mes "🌤️ Good afternoon!";
		mes "The tavern is quiet now...";
		next;
		
		mes "[Innkeeper]";
		mes "Want to sit and chat?";
		mes "Or prefer to explore?";
	}
	else if (.@hour >= 18 && .@hour < 21) {
		// EVENING (18h-20h)
		emotion e_dots;
		
		mes "[Innkeeper]";
		mes "🌆 Good afternoon/evening!";
		mes "The sun is setting...";
		next;
		
		mes "[Innkeeper]";
		mes "Soon the tavern will fill up!";
		mes "Adventurers returning from their journeys...";
	}
	else {
		// NIGHT (21h-23h)
		emotion e_swt2;
		
		mes "[Innkeeper]";
		mes "🌃 Good night!";
		mes "*noisy tavern in background*";
		next;
		
		mes "[Innkeeper]";
		mes "The night is when the tavern";
		mes "really comes alive!";
		mes "Stories, songs, laughter...";
	}
	
	next;
	
	// ══════ DIALOG BASED ON DAY OF WEEK ══════
	
	switch (.@weekday) {
		case 0:  // Sunday
			mes "[Innkeeper]";
			mes "It's Sunday! Day of rest!";
			mes "Take the day off, adventurer!";
			break;
		
		case 1:  // Monday
			emotion e_sob;
			mes "[Innkeeper]";
			mes "*sighs*";
			mes "Monday... start of the week...";
			mes "But you look cheerful!";
			break;
		
		case 5:  // Friday
			emotion e_no1;
			mes "[Innkeeper]";
			mes "TGIF!";
			mes "Weekend is coming!";
			mes "Party at the tavern tonight!";
			break;
		
		case 6:  // Saturday
			mes "[Innkeeper]";
			mes "Saturday! The tavern is packed!";
			mes "*celebration noise*";
			break;
		
		default:  // Tuesday to Thursday
			mes "[Innkeeper]";
			mes "Weekday... normal business.";
			break;
	}
	
	next;
	
	// ══════ SPECIAL EVENTS BY MONTH ══════
	
	if (.@month == 12 && .@day >= 20) {
		// CHRISTMAS
		emotion e_lv;
		specialeffect EF_BLESSING;
		
		mes "[Innkeeper]";
		mes "🎄 ^FF0000Merry Christmas^000000!";
		mes "The inn is decorated!";
		mes "*lights and ornaments everywhere*";
		next;
		
		mes "[Innkeeper]";
		mes "I have mulled wine and french toast!";
		mes "Want to try? (^00FF00FREE^000000)";
		next;
		
		if (select("Yes!:No, thanks") == 1) {
			specialeffect2 EF_FOOD01;
			sc_start SC_BLESSING, 600000, 10;
			sc_start SC_INC_AGI, 600000, 10;
			
			mes "[Innkeeper]";
			mes "Merry Christmas! 🎄";
			mes " ";
			mes "^00FF00Christmas Buff applied!^000000";
			mes "• Blessing Lv10 (10 min)";
			mes "• AGI +10 (10 min)";
		}
	}
	else if (.@month == 10 && .@day >= 25) {
		// HALLOWEEN
		emotion e_gg;
		specialeffect EF_POKJUK;
		
		mes "[Innkeeper]";
		mes "🎃 ^FF8800Happy Halloween^000000!";
		mes "*spooky decorations*";
		mes "Boo! Did I scare you?";
		next;
		
		mes "[Innkeeper]";
		mes "Trick or treat?";
		// Mini-event here
	}
	else if (.@month == 2 && .@day == 14) {
		// VALENTINE'S DAY
		emotion e_kis;
		specialeffect EF_HEARTCASTING;
		
		mes "[Innkeeper]";
		mes "💕 ^FF0088Happy Valentine's Day^000000!";
		
		if (getpartnerid() > 0) {
			mes "Ah! You're married!";
			mes "Brought your love today? ♥";
		} else {
			mes "Looking for someone special?";
			mes "The tavern is a great place!";
		}
	}
	
	close;
}
```

---

## 📊 Example 2: NPC with Social Context

```javascript
//═══════════════════════════════════════════════════════════
// NPC: MENTOR WITH SOCIAL CONTEXT
// Reacts to party, guild, level, class
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Mentor	4_M_SAGE_C	{
	
	// ══════ GET SOCIAL CONTEXT ══════
	.@in_party = (getcharid(1) > 0);
	.@in_guild = (getcharid(2) > 0);
	.@party_name$ = getpartyname(getcharid(1));
	.@guild_name$ = getguildname(getcharid(2));
	.@job_name$ = jobname(Class);
	.@married = (getpartnerid() > 0);
	.@partner$ = getpartnername();
	
	// ══════ GREETING BASED ON CONTEXT ══════
	
	mes "[Mentor]";
	mes "Ah, " + strcharinfo(0) + "!";
	mes "A " + .@job_name$ + "!";
	next;
	
	// ══════ REACTION TO PARTY ══════
	if (.@in_party) {
		emotion e_ho;
		
		mes "[Mentor]";
		mes "I see you're in a party!";
		mes "^00FF00[" + .@party_name$ + "]^000000";
		next;
		
		// Count members
		getpartymember getcharid(1);
		.@members = $@partymembercount;
		
		mes "[Mentor]";
		
		if (.@members == 2) {
			mes "Duo party! Great for";
			mes "medium difficulty dungeons!";
		}
		else if (.@members >= 3 && .@members <= 5) {
			mes "Party of " + .@members + " members!";
			mes "Ideal size for most";
			mes "content!";
		}
		else if (.@members >= 6) {
			mes "Large party with " + .@members + " members!";
			mes "Ready for a raid?";
		}
		
		next;
		
		// Party tip
		mes "[Mentor]";
		mes "^FFD700Party Tip:^000000";
		mes "Group dungeons give";
		mes "+50% EXP when in party!";
		mes "Take advantage!";
		next;
	}
	else {
		// SOLO
		mes "[Mentor]";
		mes "Playing solo today?";
		next;
		
		if (BaseLevel < 50) {
			mes "[Mentor]";
			mes "At low levels, playing";
			mes "in a party can be faster!";
			mes "Thought about finding a group?";
		}
		else {
			mes "[Mentor]";
			mes "Sometimes it's good to play alone...";
			mes "More peaceful, at your own pace.";
		}
		
		next;
	}
	
	// ══════ REACTION TO GUILD ══════
	if (.@in_guild) {
		emotion e_no1;
		
		mes "[Mentor]";
		mes "You're part of the guild";
		mes "^0000FF<" + .@guild_name$ + ">^000000!";
		next;
		
		mes "[Mentor]";
		mes "Guilds are essential for:";
		mes "• Guild vs Guild (GvG)";
		mes "• War of Emperium (WoE)";
		mes "• Guild Dungeons";
		mes "• Mutual support";
		next;
		
		// Check guild position
		.@guild_position = getguildmaster(getcharid(2));
		
		if (strcharinfo(0) == .@guild_position$) {
			emotion e_omg;
			mes "[Mentor]";
			mes "Wait... YOU'RE THE MASTER!";
			mes "What an honor to speak with leadership!";
		}
	}
	else {
		mes "[Mentor]";
		mes "You're not in a guild yet...";
		next;
		
		if (BaseLevel >= 30) {
			mes "[Mentor]";
			mes "With Level " + BaseLevel + ",";
			mes "you're ready to join one!";
			mes "Guilds offer many benefits!";
		}
	}
	
	next;
	
	// ══════ REACTION TO MARRIAGE ══════
	if (.@married) {
		emotion e_kis2;
		specialeffect2 EF_HEARTCASTING;
		
		mes "[Mentor]";
		mes "Ah! You're married!";
		mes "Your partner: ^FF0088" + .@partner$ + "^000000 ♥";
		next;
		
		mes "[Mentor]";
		mes "Love is beautiful!";
		mes "Couples gain special bonuses";
		mes "when playing together!";
		next;
	}
	
	// ══════ REACTION TO LEVEL ══════
	if (BaseLevel < 20) {
		// NEWBIE
		emotion e_ok;
		
		mes "[Mentor]";
		mes "You're a newbie! (Lv " + BaseLevel + ")";
		mes "Need help?";
		next;
		
		mes "[Mentor]";
		mes "I can give you some tips:";
		next;
		
		switch(select("Where to level?:How to earn Zeny?:Beginner quests:Don't need")) {
			case 1:
				mes "[Mentor]";
				mes "^00FF00Places for Lv 1-20:^000000";
				mes "• Poring (prt_fild08)";
				mes "• Lunatic (prt_fild01)";
				mes "• Fabre (prt_fild02)";
				break;
			
			case 2:
				mes "[Mentor]";
				mes "^FFD700How to earn Zeny:^000000";
				mes "• Sell monster drops";
				mes "• Complete quests";
				mes "• Collect rare items";
				break;
			
			case 3:
				mes "[Mentor]";
				mes "^0000FFBeginner quests:^000000";
				mes "• Tutorial Quest (Novice)";
				mes "• Poring Quest (easy)";
				mes "• Delivery Quest (quick)";
				break;
		}
	}
	else if (BaseLevel >= 20 && BaseLevel < 50) {
		// INTERMEDIATE
		mes "[Mentor]";
		mes "Level " + BaseLevel + "! Progressing well!";
		next;
		
		mes "[Mentor]";
		mes "Thought about doing the";
		mes "job change quest?";
		
		if (Class == Job_Novice) {
			mes " ";
			mes "^FFD700You're still Novice!^000000";
			mes "With Level " + BaseLevel + ", you can";
			mes "become a 1-1 class!";
		}
	}
	else if (BaseLevel >= 50 && BaseLevel < 99) {
		// ADVANCED
		emotion e_no1;
		
		mes "[Mentor]";
		mes "Level " + BaseLevel + "!";
		mes "You're experienced!";
		next;
		
		mes "[Mentor]";
		mes "At this level, you can:";
		mes "• Intermediate dungeons";
		mes "• Solo MVP (some)";
		mes "• Competitive PvP";
		mes "• WoE (War of Emperium)";
	}
	else {
		// MAX/VETERAN
		emotion e_omg;
		specialeffect2 EF_ANGEL;
		
		mes "[Mentor]";
		mes "^FFD700LEVEL " + BaseLevel + "!^000000";
		mes "You're a VETERAN!";
		next;
		
		mes "[Mentor]";
		mes "I have nothing to teach...";
		mes "YOU should teach ME!";
		next;
		
		mes "[Mentor]";
		mes "Thank you for dedicating so much";
		mes "time to the game!";
	}
	
	close;
}
```

---

## 📊 Example 3: Complete Multiple Context System

```javascript
//═══════════════════════════════════════════════════════════
// NPC: COMPLETE CONTEXTUAL TOUR GUIDE
// Combines ALL types of context
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Tour Guide	4_F_TELEPORTER	{
	
	// ══════════════════════════════════════════════════════
	// COLLECT ALL CONTEXTS
	// ══════════════════════════════════════════════════════
	
	// TEMPORAL
	.@hour = gettime(3);
	.@weekday = gettime(4);
	.@month = gettime(6);
	
	// SOCIAL
	.@in_party = (getcharid(1) > 0);
	.@in_guild = (getcharid(2) > 0);
	.@married = (getpartnerid() > 0);
	
	// PLAYER
	.@level = BaseLevel;
	.@job$ = jobname(Class);
	.@zeny = Zeny;
	
	// PROGRESS
	.@visits = #guide_visits;
	.@last_visit = #guide_last_visit;
	.@time_since = gettimetick(2) - .@last_visit;
	
	// ══════════════════════════════════════════════════════
	// COMPLEX CONTEXTUAL GREETING
	// ══════════════════════════════════════════════════════
	
	// First visit vs return
	if (.@visits == 0) {
		// FIRST TIME
		emotion e_ho;
		
		mes "[Tour Guide]";
		mes "Hello! First time in Prontera?";
		mes "Welcome!";
		next;
		
		mes "[Tour Guide]";
		mes "I'm the official Tour Guide!";
		mes "I can show you the city!";
		next;
		
		#guide_visits = 1;
		#guide_last_visit = gettimetick(2);
	}
	else {
		// ALREADY VISITED
		
		// Greeting based on time since last visit
		if (.@time_since < 3600) {
			// Less than 1 hour
			mes "[Tour Guide]";
			mes "Ah! You again!";
			mes "Forgot something?";
		}
		else if (.@time_since < 86400) {
			// Less than 1 day
			mes "[Tour Guide]";
			mes "Hello again!";
			mes "Back for another tour?";
		}
		else if (.@time_since < 604800) {
			// Less than 1 week
			mes "[Tour Guide]";
			mes "Hello! It's been a few days!";
			mes "How have you been?";
		}
		else {
			// More than 1 week
			emotion e_omg;
			mes "[Tour Guide]";
			mes "Long time no see!";
			mes "It's been weeks!";
			mes "We missed you!";
		}
		
		next;
		
		#guide_visits++;
		#guide_last_visit = gettimetick(2);
		
		mes "[Tour Guide]";
		mes "This is your visit #" + .@visits;
	}
	
	next;
	
	// ══════ GREETING BASED ON TIME ══════
	mes "[Tour Guide]";
	
	if (.@hour < 6) {
		mes "Visiting the city at dawn?";
		mes "The city is peaceful...";
	}
	else if (.@hour < 12) {
		mes "Beautiful morning for a tour!";
	}
	else if (.@hour < 18) {
		mes "Great afternoon to explore!";
	}
	else {
		mes "The city at night is beautiful!";
		mes "Everything lit up...";
	}
	
	next;
	
	// ══════ SOCIAL CONTEXT OBSERVATION ══════
	if (.@in_party) {
		getpartymember getcharid(1);
		.@members = $@partymembercount;
		
		mes "[Tour Guide]";
		mes "I see you're with friends!";
		mes "(" + .@members + " people in party)";
		mes " ";
		mes "Want a group tour?";
		mes "It's more fun!";
		next;
	}
	
	if (.@married) {
		emotion e_kis;
		mes "[Tour Guide]";
		mes "Ah! You're married!";
		mes "Romantic tour of the city?";
		next;
	}
	
	// ══════ CONTEXTUAL MENU ══════
	mes "[Tour Guide]";
	mes "What would you like to see?";
	next;
	
	// Dynamic menu based on level
	.@menu$ = "Full city tour";
	
	if (.@level < 20) {
		.@menu$ += ":Beginner areas";
	}
	
	if (.@level >= 50) {
		.@menu$ += ":Advanced locations";
	}
	
	if (.@in_guild) {
		.@menu$ += ":Guild Hall";
	}
	
	if (.@married) {
		.@menu$ += ":Romantic spots ♥";
	}
	
	.@menu$ += ":Go back";
	
	switch(select(.@menu$)) {
		case 1:  // Full tour
			callsub(S_FullTour);
			break;
		
		// Other cases based on dynamic menu
		// ...
	}
	
	close;

S_FullTour:
	mes "[Tour Guide]";
	mes "Full tour starting!";
	// Implement tour
	return;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **5 types of context** - Temporal, social, player, location, progress  
✅ **Dynamic times** - 6 periods of day  
✅ **Special days** - Weekends, holidays  
✅ **Seasonal events** - Christmas, Halloween, etc  
✅ **Social context** - Party, guild, marriage  
✅ **Level reaction** - Newbie vs veteran  
✅ **Class reaction** - Each job is unique  
✅ **Visit history** - NPCs remember  
✅ **Time since last visit** - Temporal memory  
✅ **Dynamic menus** - Change with context  
✅ **Context combination** - Complete system  

### Contextual Dialog Checklist

- [ ] Time of day implemented
- [ ] Days of week considered
- [ ] Seasonal events (optional)
- [ ] Party status checked
- [ ] Guild status checked
- [ ] Player level considered
- [ ] Player class recognized
- [ ] Visit history tracked
- [ ] Time since last visit calculated
- [ ] Menus adapt to context
- [ ] Multiple contexts combined

---

**[→ Next Lesson: NPC Personality - Creating Unique Characters](lesson-12-npc-personality.md)**

[← Previous Lesson](lesson-10-reputation-dialogs.md) | [Back to Module](README.md)
