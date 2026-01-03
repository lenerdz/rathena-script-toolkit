# Lesson 09: Calendar System - Complete Temporal Organization

## 🎯 Lesson Objective

Create a complete and visual calendar system, implement holidays and special dates, manage seasonal events, build intuitive interface for temporal visualization, and develop systems that react to specific dates.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-08

---

## 📖 What Is a Calendar System?

**Calendar** = Visual interface and logic to organize, visualize, and react to dates and events!

### Real World Analogy

```
PAPER AGENDA:

Without System:           With Calendar:
══════════════           ═══════════════

"When is the event?"     [VISUAL CALENDAR]
*searches notes*         ├─ Dec 27: Event X
*forgets dates*          ├─ Dec 31: New Year
*loses appointments*     └─ Jan 01: Holiday
                          
                         ✓ See entire month
Disorganization          ✓ Events marked
                         ✓ Automatic alerts
```

---

## 💡 Calendar Data Structure

```javascript
//═══════════════════════════════════════════════════════════
// CALENDAR STRUCTURE
//═══════════════════════════════════════════════════════════

-	script	CalendarSystem	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// REGISTER HOLIDAYS AND SPECIAL EVENTS
	// ══════════════════════════════════════════════════════
	
	// Format: Day, Month, Name, Type
	// Type: 0=Holiday, 1=Event, 2=Season
	
	// January
	setarray $cal_dia[0], 1;
	setarray $cal_mes[0], 1;
	setarray $cal_nome$[0], "New Year";
	setarray $cal_tipo[0], 0;
	
	// February - Carnival (example: day 20)
	setarray $cal_dia[1], 20;
	setarray $cal_mes[1], 2;
	setarray $cal_nome$[1], "Carnival";
	setarray $cal_tipo[1], 1;
	
	// March - Autumn Start (day 20)
	setarray $cal_dia[2], 20;
	setarray $cal_mes[2], 3;
	setarray $cal_nome$[2], "Autumn Begins";
	setarray $cal_tipo[2], 2;
	
	// April - Easter (example: day 16)
	setarray $cal_dia[3], 16;
	setarray $cal_mes[3], 4;
	setarray $cal_nome$[3], "Easter";
	setarray $cal_tipo[3], 0;
	
	// June - Winter Start (day 21)
	setarray $cal_dia[4], 21;
	setarray $cal_mes[4], 6;
	setarray $cal_nome$[4], "Winter Begins";
	setarray $cal_tipo[4], 2;
	
	// July - Server Anniversary
	setarray $cal_dia[5], 15;
	setarray $cal_mes[5], 7;
	setarray $cal_nome$[5], "Server Anniversary";
	setarray $cal_tipo[5], 1;
	
	// September - Spring Start (day 22)
	setarray $cal_dia[6], 22;
	setarray $cal_mes[6], 9;
	setarray $cal_nome$[6], "Spring Begins";
	setarray $cal_tipo[6], 2;
	
	// October - Halloween
	setarray $cal_dia[7], 31;
	setarray $cal_mes[7], 10;
	setarray $cal_nome$[7], "Halloween";
	setarray $cal_tipo[7], 1;
	
	// December - Christmas
	setarray $cal_dia[8], 25;
	setarray $cal_mes[8], 12;
	setarray $cal_nome$[8], "Christmas";
	setarray $cal_tipo[8], 0;
	
	// December - New Year's Eve
	setarray $cal_dia[9], 31;
	setarray $cal_mes[9], 12;
	setarray $cal_nome$[9], "New Year's Eve";
	setarray $cal_tipo[9], 1;
	
	// December - Summer Start (day 21)
	setarray $cal_dia[10], 21;
	setarray $cal_mes[10], 12;
	setarray $cal_nome$[10], "Summer Begins";
	setarray $cal_tipo[10], 2;
	
	$total_eventos_calendario = 11;
	
	announce "Calendar System loaded! " + $total_eventos_calendario + " special dates.", bc_all;
	
	end;
}
```

---

## 📊 Example 1: Visual Calendar NPC

```javascript
//═══════════════════════════════════════════════════════════
// NPC: VISUAL CALENDAR
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Calendar	4_M_SAGE_C	{
	
L_Menu:
	mes "[Calendar]";
	mes "^FFD700╔═══════════════════════════╗^000000";
	mes "^FFD700║   SERVER CALENDAR         ║^000000";
	mes "^FFD700╚═══════════════════════════╝^000000";
	next;
	
	switch(select("View Current Month:Choose Month:Upcoming Events:Today:Holidays:Exit")) {
		case 1: callsub(L_ViewCurrentMonth); break;
		case 2: callsub(L_ChooseMonth); break;
		case 3: callsub(L_UpcomingEvents); break;
		case 4: callsub(L_Today); break;
		case 5: callsub(L_Holidays); break;
		case 6: close;
	}
	
	goto L_Menu;

L_ViewCurrentMonth:
	.@month = gettime(6);
	.@year = gettime(7);
	
	callsub(L_ShowMonth, .@month, .@year);
	return;

L_ChooseMonth:
	mes "[Calendar]";
	mes "Choose the month:";
	next;
	
	.@choice = select(
		"January:February:March:April:May:June:" +
		"July:August:September:October:November:December"
	);
	
	.@year = gettime(7);
	callsub(L_ShowMonth, .@choice, .@year);
	return;

L_ShowMonth:
	// ══════════════════════════════════════════════════════
	// RENDER COMPLETE MONTH
	// ══════════════════════════════════════════════════════
	
	.@month = getarg(0);
	.@year = getarg(1);
	
	// Month names
	setarray .@months$[0], "", "January", "February", "March", "April",
	                      "May", "June", "July", "August", "September",
	                      "October", "November", "December";
	
	// Days per month
	setarray .@days_month[0], 0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31;
	
	// Adjust February if leap year
	if (.@month == 2 && .@year % 4 == 0) {
		.@days_month[2] = 29;
	}
	
	.@total_days = .@days_month[.@month];
	
	mes "[Calendar]";
	mes "^FFD700════════════════════════════^000000";
	mes "^FFD700  " + .@months$[.@month] + " " + .@year + "^000000";
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	mes "^00FF00Sun Mon Tue Wed Thu Fri Sat^000000";
	
	// Render days
	.@line$ = "";
	.@start_weekday = 0;  // Simplified
	
	// Initial spaces
	for (.@i = 0; .@i < .@start_weekday; .@i++) {
		.@line$ += "    ";
	}
	
	// Days of month
	for (.@day = 1; .@day <= .@total_days; .@day++) {
		// Check if special day
		.@special$ = callsub(L_CheckSpecialDay, .@day, .@month);
		
		// Format day
		.@day$ = ((.@day < 10) ? " " : "") + .@day;
		
		// Special color
		if (.@special$ != "") {
			.@day$ = "^FFD700" + .@day$ + "^000000";
		}
		else {
			.@day$ = .@day$;
		}
		
		.@line$ += .@day$ + "  ";
		
		// New line every 7 days
		if (((.@day + .@start_weekday) % 7) == 0) {
			mes .@line$;
			.@line$ = "";
		}
	}
	
	// Last line
	if (.@line$ != "") {
		mes .@line$;
	}
	
	mes " ";
	mes "^FFD700Days in gold: Special events^000000";
	
	next;
	
	// List month events
	mes "[Calendar]";
	mes "^00FF00Events in " + .@months$[.@month] + ":^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_mes[.@i] == .@month) {
			.@day = $cal_dia[.@i];
			.@name$ = $cal_nome$[.@i];
			.@type = $cal_tipo[.@i];
			
			// Icon by type
			if (.@type == 0) .@icon$ = "★";  // Holiday
			else if (.@type == 1) .@icon$ = "●";  // Event
			else .@icon$ = "◆";  // Season
			
			mes .@icon$ + " Day " + .@day + ": ^FFD700" + .@name$ + "^000000";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "No events this month.";
	}
	
	next;
	return;

L_CheckSpecialDay:
	.@day = getarg(0);
	.@month = getarg(1);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@day && $cal_mes[.@i] == .@month) {
			return $cal_nome$[.@i];
		}
	}
	
	return "";

L_UpcomingEvents:
	// ══════════════════════════════════════════════════════
	// NEXT 5 EVENTS
	// ══════════════════════════════════════════════════════
	
	.@today_day = gettime(5);
	.@today_month = gettime(6);
	.@today_year = gettime(7);
	
	// Create current day code
	.@today_code = (.@today_year * 10000) + (.@today_month * 100) + .@today_day;
	
	mes "[Calendar]";
	mes "^00FF00Upcoming Events:^000000";
	mes " ";
	
	// Temporary array for sorting
	deletearray .@temp_diff[0], 128;
	deletearray .@temp_idx[0], 128;
	
	// Calculate day difference
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		.@ev_code = (.@today_year * 10000) + ($cal_mes[.@i] * 100) + $cal_dia[.@i];
		.@diff = .@ev_code - .@today_code;
		
		// If already passed this year, will be next year
		if (.@diff < 0) {
			.@diff += 10000;  // Next year
		}
		
		.@temp_diff[.@i] = .@diff;
		.@temp_idx[.@i] = .@i;
	}
	
	// Sort (simple bubble sort)
	.@total = $total_eventos_calendario;
	
	for (.@i = 0; .@i < .@total - 1; .@i++) {
		for (.@j = 0; .@j < .@total - .@i - 1; .@j++) {
			if (.@temp_diff[.@j] > .@temp_diff[.@j + 1]) {
				// Swap diff
				.@temp = .@temp_diff[.@j];
				.@temp_diff[.@j] = .@temp_diff[.@j + 1];
				.@temp_diff[.@j + 1] = .@temp;
				
				// Swap idx
				.@temp = .@temp_idx[.@j];
				.@temp_idx[.@j] = .@temp_idx[.@j + 1];
				.@temp_idx[.@j + 1] = .@temp;
			}
		}
	}
	
	// Show top 5
	.@show = ((.@total < 5) ? .@total : 5);
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@idx = .@temp_idx[.@i];
		
		.@day = $cal_dia[.@idx];
		.@month = $cal_mes[.@idx];
		.@name$ = $cal_nome$[.@idx];
		
		// Month name
		setarray .@months$[0], "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
		                      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec";
		
		.@date$ = .@day + " " + .@months$[.@month];
		
		mes ((.@i + 1) + ". ^FFD700" + .@name$ + "^000000");
		mes "   Date: " + .@date$;
		
		// Calculate remaining days (approximate)
		.@days_remaining = .@temp_diff[.@i];
		
		if (.@days_remaining == 0) {
			mes "   ^00FF00TODAY!^000000";
		}
		else if (.@days_remaining == 1) {
			mes "   In 1 day";
		}
		else if (.@days_remaining < 30) {
			mes "   In ~" + .@days_remaining + " days";
		}
		
		mes " ";
	}
	
	next;
	return;

L_Today:
	// ══════════════════════════════════════════════════════
	// TODAY'S EVENTS
	// ══════════════════════════════════════════════════════
	
	.@day = gettime(5);
	.@month = gettime(6);
	.@year = gettime(7);
	
	// Weekday name
	.@weekday = gettime(4);
	setarray .@days$[0], "Sunday", "Monday", "Tuesday", "Wednesday",
	                     "Thursday", "Friday", "Saturday";
	
	// Month name
	setarray .@months$[0], "", "January", "February", "March", "April",
	                      "May", "June", "July", "August", "September",
	                      "October", "November", "December";
	
	mes "[Calendar]";
	mes "^FFD700════════════════════════════^000000";
	mes "^FFD700        TODAY         ^000000";
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	mes "^00FF00" + .@days$[.@weekday] + "^000000";
	mes .@day + " " + .@months$[.@month] + " " + .@year;
	mes " ";
	
	// Check today's events
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@day && $cal_mes[.@i] == .@month) {
			.@name$ = $cal_nome$[.@i];
			.@type = $cal_tipo[.@i];
			
			if (.@type == 0) .@type$ = "Holiday";
			else if (.@type == 1) .@type$ = "Event";
			else .@type$ = "Season";
			
			mes "^FFD700" + .@name$ + "^000000";
			mes "Type: " + .@type$;
			mes " ";
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "No special events today.";
	}
	
	next;
	return;

L_Holidays:
	// ══════════════════════════════════════════════════════
	// LIST ALL HOLIDAYS
	// ══════════════════════════════════════════════════════
	
	mes "[Calendar]";
	mes "^FFD700Holidays of the Year:^000000";
	mes " ";
	
	setarray .@months$[0], "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
	                      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_tipo[.@i] == 0) {  // Holiday
			.@day = $cal_dia[.@i];
			.@month = $cal_mes[.@i];
			.@name$ = $cal_nome$[.@i];
			
			mes "★ " + .@day + " " + .@months$[.@month] + " - ^FFD700" + .@name$ + "^000000";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "No holidays registered.";
	}
	
	next;
	return;
}
```

---

## 🎮 Example 2: Automatic Seasonal Events

```javascript
//═══════════════════════════════════════════════════════════
// SEASONAL EVENTS
//═══════════════════════════════════════════════════════════

-	script	SeasonalEvents	-1	{

OnInit:
	// Loop to check season
	while (1) {
		callsub(L_CheckSeason);
		sleep 3600000;  // Check every hour
	}
	end;

L_CheckSeason:
	.@month = gettime(6);
	.@day = gettime(5);
	
	// ══════════════════════════════════════════════════════
	// DETERMINE SEASON (Southern Hemisphere)
	// ══════════════════════════════════════════════════════
	
	.@season = callsub(L_GetSeason);
	
	// Check season change
	if ($estacao_atual != .@season) {
		$estacao_atual = .@season;
		
		// Announce change
		switch (.@season) {
			case 0:  // Summer
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    SUMMER HAS ARRIVED!       ║", bc_all;
				announce "║  • +20% Fruit drop           ║", bc_all;
				announce "║  • Beach monsters active     ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "item_rate_heal", 120;
				break;
			
			case 1:  // Autumn
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    AUTUMN HAS ARRIVED!       ║", bc_all;
				announce "║  • Harvest event             ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				break;
			
			case 2:  // Winter
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    WINTER HAS ARRIVED!       ║", bc_all;
				announce "║  • Snow monsters active      ║", bc_all;
				announce "║  • +50% EXP in dungeons      ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "base_exp_rate", 150;
				break;
			
			case 3:  // Spring
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    SPRING HAS ARRIVED!       ║", bc_all;
				announce "║  • Special flowers           ║", bc_all;
				announce "║  • +30% Drop rate            ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "item_rate_common", 130;
				break;
		}
	}
	
	return;

L_GetSeason:
	.@month = gettime(6);
	
	// Southern Hemisphere
	if (.@month == 12 || .@month <= 2) return 0;  // Summer
	if (.@month >= 3 && .@month <= 5) return 1;   // Autumn
	if (.@month >= 6 && .@month <= 8) return 2;   // Winter
	if (.@month >= 9 && .@month <= 11) return 3;  // Spring
	
	return 0;
}
```

---

## 🔢 Example 3: Event Countdown

```javascript
//═══════════════════════════════════════════════════════════
// COUNTDOWN TIMER
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Countdown	4_M_SAGE_A	{
	
	mes "[Countdown]";
	mes "Countdown timer!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TARGET EVENT: CHRISTMAS (December 25)
	// ══════════════════════════════════════════════════════
	
	.@target_day = 25;
	.@target_month = 12;
	.@target_year = gettime(7);
	
	.@today_day = gettime(5);
	.@today_month = gettime(6);
	.@today_year = gettime(7);
	
	// If already passed this year, will be next year
	.@target_code = (.@target_year * 10000) + (.@target_month * 100) + .@target_day;
	.@today_code = (.@today_year * 10000) + (.@today_month * 100) + .@today_day;
	
	if (.@today_code > .@target_code) {
		.@target_year++;
		.@target_code = (.@target_year * 10000) + (.@target_month * 100) + .@target_day;
	}
	
	// Calculate difference (approximate)
	.@diff = .@target_code - .@today_code;
	
	// Convert to days, months
	.@months_remaining = .@diff / 100;
	.@days_remaining = .@diff % 100;
	
	mes "[Countdown]";
	mes "^FFD700════════════════════════════^000000";
	mes "  CHRISTMAS " + .@target_year;
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	
	if (.@diff == 0) {
		emotion e_omg;
		mes "^00FF00IT'S TODAY!!!^000000";
		mes "^FFD700★ MERRY CHRISTMAS! ★^000000";
	}
	else if (.@months_remaining > 0) {
		mes "Approximately remaining:";
		mes "^00FF00" + .@months_remaining + " month(s) and " + .@days_remaining + " day(s)^000000";
	}
	else {
		mes "Approximately remaining:";
		mes "^00FF00" + .@days_remaining + " day(s)^000000";
	}
	
	// Year progress bar
	.@day_of_year = gettime(8);
	.@total_days_year = 365;
	
	if (.@today_year % 4 == 0) {
		.@total_days_year = 366;
	}
	
	mes " ";
	mes "Year progress:";
	mes callfunc("ProgressBar", .@day_of_year, .@total_days_year, 20);
	
	close;
}
```

---

## 📚 Useful Calendar Functions

```javascript
//═══════════════════════════════════════════════════════════
// CALENDAR LIBRARY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: IS_HOLIDAY (Check if it's a holiday)
// ═══════════════════════════════════════════════════════════
function	script	IsHoliday	{
	.@day = gettime(5);
	.@month = gettime(6);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@day && 
		    $cal_mes[.@i] == .@month && 
		    $cal_tipo[.@i] == 0) {  // Type 0 = Holiday
			return 1;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: GET_HOLIDAY_NAME
// ═══════════════════════════════════════════════════════════
function	script	GetHolidayName	{
	.@day = gettime(5);
	.@month = gettime(6);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@day && 
		    $cal_mes[.@i] == .@month && 
		    $cal_tipo[.@i] == 0) {
			return $cal_nome$[.@i];
		}
	}
	
	return "";
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: DAYS_IN_MONTH
// ═══════════════════════════════════════════════════════════
function	script	DaysInMonth	{
	.@month = getarg(0);
	.@year = getarg(1);
	
	setarray .@days[0], 0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31;
	
	// Check leap year
	if (.@month == 2 && .@year % 4 == 0) {
		return 29;
	}
	
	return .@days[.@month];
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: IS_LEAP_YEAR
// ═══════════════════════════════════════════════════════════
function	script	IsLeapYear	{
	.@year = getarg(0);
	
	// Leap year if divisible by 4, except if divisible by 100
	// (unless also divisible by 400)
	if (.@year % 400 == 0) return 1;
	if (.@year % 100 == 0) return 0;
	if (.@year % 4 == 0) return 1;
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: GET_WEEK_OF_YEAR
// ═══════════════════════════════════════════════════════════
function	script	GetWeekOfYear	{
	.@day_of_year = gettime(8);
	return (.@day_of_year / 7) + 1;
}
```

---

## 📚 Summary

You learned:

✅ **Visual calendar** - Month rendering  
✅ **Special events** - Holidays, seasons  
✅ **Upcoming events** - Sorting by date  
✅ **Seasonal events** - Automatic changes  
✅ **Countdown** - Countdown timer  
✅ **Useful functions** - IsHoliday, DaysInMonth, IsLeapYear  
✅ **Intuitive interface** - Easy navigation  
✅ **Integration** - Complete system  

### Mastery Checklist

- [ ] Calendar renders correctly?
- [ ] Special events are marked visually?
- [ ] System detects season changes?
- [ ] Countdown works?
- [ ] Leap years are handled?
- [ ] Interface is intuitive?
- [ ] Easy to add new events?

### Practical Applications

```
✅ Seasonal event system
✅ Holiday bonuses
✅ Special events on specific dates
✅ Interface for players to see upcoming events
✅ Automatic rate changes by season
✅ Countdown for updates
✅ Anniversaries and celebrations
```

### Recommended Structure

```
npc/calendar/
├─ calendar_data.txt       (Event data)
├─ calendar_npc.txt        (Visual interface)
├─ seasonal_events.txt     (Seasonal events)
├─ holiday_bonuses.txt     (Holiday bonuses)
└─ calendar_functions.txt  (Utility functions)
```

---

**[→ Next Lesson: rand and Probabilities](lesson-10-rand-probabilities.md)**

[← Previous Lesson](lesson-08-cooldowns-timers.md) | [Back to Module](README.md)
