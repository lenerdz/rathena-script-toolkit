# Lesson 06: gettime and Timestamps - Manipulating Time

## 🎯 Lesson Objective

Master gettime() and gettimetick(), manipulate dates and times, create temporal systems, implement cooldowns, reset data daily, and build real-time based events in rAthena.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-05

---

## 📖 What Is gettime()?

**gettime()** returns individual date/time components from the server!

### Real World Analogy

```
CLOCK:

Normal Clock:           gettime():
═══════════════        ══════════

15:30:45               gettime(3) = 15  (hour)
27/12/2025             gettime(2) = 30  (minute)
                       gettime(1) = 45  (second)
                       gettime(5) = 27  (day)
                       gettime(6) = 12  (month)
                       gettime(7) = 2025 (year)
                       gettime(4) = 6   (day of week)

Each "hand" is accessible separately!
```

---

## 💡 gettime() - Components

```javascript
gettime(type)

TYPES:
1  = Second (0-59)
2  = Minute (0-59)
3  = Hour (0-23)
4  = Day of week (0=Sunday, 1=Monday, ..., 6=Saturday)
5  = Day of month (1-31)
6  = Month (1-12)
7  = Year (e.g.: 2025)
8  = Day of year (1-366)
```

### Basic Example

```javascript
prontera,150,150,4	script	Clock	4_M_SAGE_C	{
	
	// Get components
	.@second = gettime(1);
	.@minute = gettime(2);
	.@hour = gettime(3);
	.@day_week = gettime(4);
	.@day = gettime(5);
	.@month = gettime(6);
	.@year = gettime(7);
	
	// Day names
	setarray .@days$[0], "Sunday", "Monday", "Tuesday", "Wednesday", 
	                     "Thursday", "Friday", "Saturday";
	
	// Month names
	setarray .@months$[0], "", "January", "February", "March", "April",
	                      "May", "June", "July", "August", "September",
	                      "October", "November", "December";
	
	mes "[Clock]";
	mes "^FFD700═══ DATE AND TIME ═══^000000";
	mes " ";
	mes "Date: ^00FF00" + .@day + " " + .@months$[.@month] + " " + .@year + "^000000";
	mes "Time: ^00FF00" + .@hour + ":" + .@minute + ":" + .@second + "^000000";
	mes "Day: ^00FF00" + .@days$[.@day_week] + "^000000";
	
	close;
}
```

---

## 📊 gettimetick() - Timestamps

**gettimetick()** returns time in numeric format (timestamp)!

```javascript
gettimetick(type)

TYPES:
0  = Time since server boot (ticks)
1  = Time since player login (ticks)
2  = UNIX Timestamp (seconds since 1970-01-01)
```

### UNIX Timestamps

```
UNIX Timestamp = Seconds since 01/01/1970 00:00:00 UTC

Example:
2025-12-27 15:30:00 = 1735315800 seconds

ADVANTAGE:
- Easy to calculate differences
- Simple comparison
- Efficient storage
```

---

## 🎮 Example 1: Cooldown System

```javascript
//═══════════════════════════════════════════════════════════
// COOLDOWN SYSTEM
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Daily Buff	4_M_PRIEST	{
	
	mes "[Daily Buff]";
	mes "Receive your free buff!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CHECK COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@cooldown = 3600;  // 1 hour in seconds
	
	// When was last use?
	if (#last_buff > 0) {
		.@time_passed = .@now - #last_buff;
		.@time_remaining = .@cooldown - .@time_passed;
		
		// Still on cooldown?
		if (.@time_remaining > 0) {
			.@minutes = .@time_remaining / 60;
			.@seconds = .@time_remaining % 60;
			
			mes "[Daily Buff]";
			mes "^FF0000Cooldown active!^000000";
			mes " ";
			mes "Time remaining:";
			mes "^FFD700" + .@minutes + "m " + .@seconds + "s^000000";
			
			close;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// GIVE BUFF
	// ══════════════════════════════════════════════════════
	
	sc_start SC_INCREASEAGI, 600000, 10;
	sc_start SC_BLESSING, 600000, 10;
	
	// Update last use
	#last_buff = .@now;
	
	specialeffect2 EF_BLESSING;
	
	mes "[Daily Buff]";
	mes "^00FF00Buff applied!^000000";
	mes " ";
	mes "Next buff in: ^FFD7001 hour^000000";
	
	close;
}
```

**How It Works:**

```
FIRST TIME:
#last_buff = 0
└─ No cooldown → Give buff
   └─ #last_buff = current_timestamp

SECOND TIME (30min later):
.@now - #last_buff = 1800 seconds
.@time_remaining = 3600 - 1800 = 1800s (30min)
└─ ON COOLDOWN!

THIRD TIME (1h10min later):
.@now - #last_buff = 4200 seconds
.@time_remaining = 3600 - 4200 = -600s (negative)
└─ COOLDOWN ENDED → Give buff again
```

---

## 🔢 Example 2: Daily Reset

```javascript
//═══════════════════════════════════════════════════════════
// DAILY RESET SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Daily Quest	4_M_SAGE_A	{
	
	mes "[Daily Quest]";
	mes "Complete daily quests!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CHECK IF IT'S A NEW DAY
	// ══════════════════════════════════════════════════════
	
	.@day_today = gettime(5);  // Day of month
	.@month_today = gettime(6);
	.@year_today = gettime(7);
	
	// Create unique "day code": YYYYMMDD
	.@code_today = (.@year_today * 10000) + (.@month_today * 100) + .@day_today;
	
	// Check if different from last day
	if (#last_day != .@code_today) {
		// NEW DAY! Reset counters
		#quests_completed = 0;
		#last_day = .@code_today;
		
		mes "[Daily Quest]";
		mes "^00FF00New day detected!^000000";
		mes "Your quests have been reset!";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// SHOW PROGRESS
	// ══════════════════════════════════════════════════════
	
	.@max_quests = 5;
	.@remaining = .@max_quests - #quests_completed;
	
	mes "[Daily Quest]";
	mes "^FFD700Daily Progress:^000000";
	mes " ";
	mes "Quests completed: ^00FF00" + #quests_completed + "/" + .@max_quests + "^000000";
	mes "Remaining: ^FFD700" + .@remaining + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// DO QUEST
	// ══════════════════════════════════════════════════════
	
	if (#quests_completed >= .@max_quests) {
		mes "[Daily Quest]";
		mes "^FF0000You completed all quests for today!^000000";
		mes " ";
		mes "Come back tomorrow for more!";
		close;
	}
	
	mes "[Daily Quest]";
	mes "Complete quest?";
	next;
	
	if (select("Yes:No") == 2) close;
	
	// Complete quest
	#quests_completed++;
	
	// Reward
	.@exp = 10000;
	.@zeny = 5000;
	
	getexp .@exp, 0;
	Zeny += .@zeny;
	
	mes "[Daily Quest]";
	mes "^00FF00Quest complete!^000000";
	mes " ";
	mes "Rewards:";
	mes "- " + .@exp + " EXP";
	mes "- " + .@zeny + " Zeny";
	mes " ";
	mes "Quests today: ^00FF00" + #quests_completed + "/" + .@max_quests + "^000000";
	
	close;
}
```

**Day Code:**

```
EXAMPLE:
27/12/2025

Year:  2025 × 10000 = 20250000
Month:   12 × 100   =     1200
Day:     27 × 1     =       27
                    ─────────
CODE:               20251227

ADVANTAGE:
- Unique for each day
- Easy to compare (#last_day != .@code_today)
- Doesn't depend on time
```

---

## 🎯 Example 3: Time-Based Events

```javascript
//═══════════════════════════════════════════════════════════
// AUTOMATIC TIME-BASED EVENTS
//═══════════════════════════════════════════════════════════

-	script	EventScheduler	-1	{

OnInit:
	// Infinite loop to check time
	while (1) {
		callsub(L_CheckEvents);
		sleep 60000;  // Check every 1 minute
	}
	end;

L_CheckEvents:
	.@hour = gettime(3);
	.@minute = gettime(2);
	.@day_week = gettime(4);
	
	// ══════════════════════════════════════════════════════
	// EVENT 1: HAPPY HOUR (20:00 - 22:00 every day)
	// ══════════════════════════════════════════════════════
	
	if (.@hour >= 20 && .@hour < 22) {
		// Check if already active
		if ($happy_hour_active == 0) {
			$happy_hour_active = 1;
			
			announce "Happy Hour started! +50% EXP for 2 hours!", bc_all;
			
			// Activate rates
			setbattleflag "base_exp_rate", 150;
			setbattleflag "job_exp_rate", 150;
		}
	}
	else {
		// Deactivate if was active
		if ($happy_hour_active == 1) {
			$happy_hour_active = 0;
			
			announce "Happy Hour ended! Normal rates restored.", bc_all;
			
			// Restore rates
			setbattleflag "base_exp_rate", 100;
			setbattleflag "job_exp_rate", 100;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// EVENT 2: WEEKLY BOSS (Saturdays at 15:00)
	// ══════════════════════════════════════════════════════
	
	if (.@day_week == 6 && .@hour == 15 && .@minute == 0) {
		// Check if already spawned today
		.@code_today = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
		
		if ($boss_last_spawn != .@code_today) {
			$boss_last_spawn = .@code_today;
			
			announce "MVP Boss spawned in prontera!", bc_all;
			
			// Spawn boss
			monster "prontera", 150, 150, "MVP Boss", 1002, 1, "EventScheduler::OnBossKilled";
		}
	}
	
	// ══════════════════════════════════════════════════════
	// EVENT 3: DOUBLE DROP (Sundays)
	// ══════════════════════════════════════════════════════
	
	if (.@day_week == 0) {  // Sunday
		if ($double_drop_active == 0) {
			$double_drop_active = 1;
			
			announce "Double Drop active all Sunday!", bc_all;
			
			setbattleflag "item_rate_common", 200;
			setbattleflag "item_rate_heal", 200;
			setbattleflag "item_rate_use", 200;
		}
	}
	else {
		if ($double_drop_active == 1) {
			$double_drop_active = 0;
			
			announce "Double Drop ended!", bc_all;
			
			setbattleflag "item_rate_common", 100;
			setbattleflag "item_rate_heal", 100;
			setbattleflag "item_rate_use", 100;
		}
	}
	
	return;

OnBossKilled:
	announce "MVP Boss was defeated!", bc_all;
	end;
}
```

---

## 📚 Useful Time Functions

```javascript
//═══════════════════════════════════════════════════════════
// TIME LIBRARY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: GET_TIMESTAMP_STRING
// Returns formatted timestamp: "YYYY-MM-DD HH:MM:SS"
// ═══════════════════════════════════════════════════════════
function	script	GetTimestampString	{
	.@year = gettime(7);
	.@month = gettime(6);
	.@day = gettime(5);
	.@hour = gettime(3);
	.@min = gettime(2);
	.@sec = gettime(1);
	
	// Add leading zeros if necessary
	.@month$ = ((.@month < 10) ? "0" : "") + .@month;
	.@day$ = ((.@day < 10) ? "0" : "") + .@day;
	.@hour$ = ((.@hour < 10) ? "0" : "") + .@hour;
	.@min$ = ((.@min < 10) ? "0" : "") + .@min;
	.@sec$ = ((.@sec < 10) ? "0" : "") + .@sec;
	
	return .@year + "-" + .@month$ + "-" + .@day$ + " " +
	       .@hour$ + ":" + .@min$ + ":" + .@sec$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: IS_SAME_DAY
// Checks if timestamp is from same day
// ═══════════════════════════════════════════════════════════
function	script	IsSameDay	{
	.@timestamp = getarg(0);
	.@now = gettimetick(2);
	
	// Difference in seconds
	.@diff = .@now - .@timestamp;
	
	// If difference < 24h AND still same calendar day
	if (.@diff < 86400) {  // 86400 = 24h in seconds
		// Check if really same day
		.@day_timestamp = .@timestamp / 86400;
		.@day_now = .@now / 86400;
		
		return (.@day_timestamp == .@day_now);
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: DAYS_SINCE
// How many days passed since timestamp
// ═══════════════════════════════════════════════════════════
function	script	DaysSince	{
	.@timestamp = getarg(0);
	.@now = gettimetick(2);
	
	.@diff_seconds = .@now - .@timestamp;
	.@days = .@diff_seconds / 86400;
	
	return .@days;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: TIME_UNTIL
// Time remaining until specific hour
// Returns seconds, -1 if already passed
// ═══════════════════════════════════════════════════════════
function	script	TimeUntil	{
	.@target_hour = getarg(0);   // 0-23
	.@target_min = getarg(1, 0); // 0-59
	
	.@current_hour = gettime(3);
	.@current_min = gettime(2);
	
	// Convert everything to minutes since midnight
	.@target_min = (.@target_hour * 60) + .@target_min;
	.@current_min = (.@current_hour * 60) + .@current_min;
	
	// Calculate difference
	.@diff_min = .@target_min - .@current_min;
	
	// If already passed today, will be tomorrow
	if (.@diff_min < 0) {
		.@diff_min += 1440;  // 24h in minutes
	}
	
	return .@diff_min * 60;  // Convert to seconds
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: IS_WEEKEND
// Checks if it's weekend
// ═══════════════════════════════════════════════════════════
function	script	IsWeekend	{
	.@day_week = gettime(4);
	return (.@day_week == 0 || .@day_week == 6);  // Sunday or Saturday
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: GET_SEASON
// Returns season (southern hemisphere)
// 0=Summer, 1=Autumn, 2=Winter, 3=Spring
// ═══════════════════════════════════════════════════════════
function	script	GetSeason	{
	.@month = gettime(6);
	
	// Southern Hemisphere
	if (.@month >= 12 || .@month <= 2) return 0;  // Summer
	if (.@month >= 3 && .@month <= 5) return 1;   // Autumn
	if (.@month >= 6 && .@month <= 8) return 2;   // Winter
	if (.@month >= 9 && .@month <= 11) return 3;  // Spring
	
	return 0;
}
```

---

## 📚 Summary

You learned:

✅ **gettime()** - Date/time components  
✅ **gettimetick()** - UNIX Timestamps  
✅ **Cooldowns** - Wait time system  
✅ **Daily reset** - Unique day code  
✅ **Temporal events** - Happy hour, weekly boss  
✅ **Useful functions** - Time library  
✅ **Comparisons** - IsSameDay, DaysSince  
✅ **Scheduling** - TimeUntil, IsWeekend  

### Mastery Checklist

- [ ] Know how to use gettime() for each component?
- [ ] Use gettimetick(2) for timestamps?
- [ ] Implement cooldowns correctly?
- [ ] Create daily reset systems?
- [ ] Schedule time-based events?
- [ ] Calculate time differences?
- [ ] Format dates appropriately?

### Common Patterns

```javascript
// SIMPLE COOLDOWN
if (#last_use + COOLDOWN > gettimetick(2)) {
	// On cooldown
}

// DAILY RESET
.@today = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
if (#last_day != .@today) {
	// New day! Reset
	#last_day = .@today;
}

// TIME-BASED EVENT
.@hour = gettime(3);
if (.@hour >= 20 && .@hour < 22) {
	// Happy hour!
}

// FORMATTED TIMESTAMP
.@ts$ = gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
        gettime(3) + ":" + gettime(2) + ":" + gettime(1);
```

---

**[→ Next Lesson: Advanced Temporal Events](lesson-07-temporal-events.md)**

[← Previous Lesson](lesson-05-function-library.md) | [Back to Module](README.md)
