# Lesson 06: Instance Timers and Limitations

## 🎯 Lesson Objective

Master time systems, cooldowns, timeouts and limitations to create balanced and performant instances.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Intermediate-Advanced

---

## 📖 Why Timers and Limitations?

### Without Limitations:

```
Player creates instance
    ↓
Goes AFK 10 hours
    ↓
Instance stays active
    ↓
Consuming server memory
    ↓
Server gets slow ❌
```

### With Limitations:

```
Player creates instance
    ↓
System monitors time
    ↓
1 hour without activity
    ↓
Instance automatically closed
    ↓
Memory freed ✅
```

---

## 💡 Types of Limitations

### 1. **Timeout (Total Time Limit)**

Maximum time the instance can exist.

```
Example: Dungeon has 1 hour limit
After 1 hour: CLOSES (complete or not)
```

### 2. **Idle Timeout (Inactive Time)**

Time without activity allowed.

```
Example: 30 minutes without killing monsters
After 30 min AFK: CLOSES
```

### 3. **Entry Cooldown**

Time needed to wait to create/enter again.

```
Example: Completed dungeon
Next entry: 24 hours later
```

### 4. **Daily/Weekly Limit**

Maximum number of entries per period.

```
Example: 3 entries per day
After 3 times: Need to wait for reset
```

---

## 🔧 Essential Commands

### 1. `instance_set_timeout()`

**Sets timeout times**

```javascript
instance_set_timeout(idle_timeout, warning_time, [instance_id]);
```

**Parameters:**
- `idle_timeout` = Seconds without activity (0 = disables)
- `warning_time` = Seconds before closing to warn
- `instance_id` = Instance ID (optional)

**Examples:**

```javascript
// 1 hour total, warning 5 minutes before
instance_set_timeout(3600, 300);

// 30 minutes idle, warning 2 minutes before
instance_set_timeout(1800, 120);

// Disable timeout
instance_set_timeout(0, 0);
```

### 2. `gettimetick()`

**Gets current time (to calculate cooldowns)**

```javascript
.@now = gettimetick(2);  // Seconds since epoch
```

**Types:**
- `0` = Milliseconds since server start
- `1` = Ticks (used internally)
- `2` = Seconds since Jan 1, 1970 (Unix timestamp) ← **Most used!**

### 3. `gettime()`

**Gets date/time components**

```javascript
.@hour = gettime(DT_HOUR);
.@day = gettime(DT_DAYOFMONTH);
.@month = gettime(DT_MONTH);
```

**Useful for daily/weekly resets!**

---

## 🎨 Complete Timeout System

```javascript
//═══════════════════════════════════════════════════════════
// TIMEOUT AND WARNING SYSTEM
//═══════════════════════════════════════════════════════════

1@tower,50,50,4	script	Timeout Controller#ins	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// ────────────────────────────────────
	// CONFIGURE TIMEOUTS
	// ────────────────────────────────────
	
	// Total timeout: 2 hours (7200 seconds)
	// Idle timeout: 30 minutes (1800 seconds)
	// Warning: 5 minutes before (300 seconds)
	
	instance_set_timeout(7200, 300);  // Total timeout
	
	// Save start time
	setinstancevar("start_time", gettimetick(2));
	setinstancevar("last_activity", gettimetick(2));
	
	// Start monitoring system
	initnpctimer;
	
	end;

// ────────────────────────────────────
// MONITORING EVERY 1 MINUTE
// ────────────────────────────────────
OnTimer60000:
	.@map$ = instance_mapname("1@tower");
	.@now = gettimetick(2);
	
	// ═══════════════════════════════════════
	// CHECK TOTAL TIME
	// ═══════════════════════════════════════
	
	.@start = getinstancevar("start_time");
	.@elapsed = .@now - .@start;
	
	// Limit: 2 hours (7200 seconds)
	.@remaining_total = 7200 - .@elapsed;
	
	// Time warnings
	.@mins = .@remaining_total / 60;
	
	if (.@mins == 30) {
		mapannounce .@map$, "30 minutes remaining!", bc_map | bc_yellow;
	}
	else if (.@mins == 15) {
		mapannounce .@map$, "15 minutes remaining!", bc_map | bc_yellow;
	}
	else if (.@mins == 10) {
		mapannounce .@map$, "10 minutes remaining!", bc_map | bc_yellow;
	}
	else if (.@mins == 5) {
		mapannounce .@map$, "5 MINUTES REMAINING!", bc_map | bc_red;
	}
	else if (.@mins == 1) {
		mapannounce .@map$, "1 MINUTE REMAINING!", bc_map | bc_red;
	}
	
	// Time's up!
	if (.@remaining_total <= 0) {
		goto L_TimeUp;
	}
	
	// ═══════════════════════════════════════
	// CHECK IDLE TIME
	// ═══════════════════════════════════════
	
	.@last_activity = getinstancevar("last_activity");
	.@idle_time = .@now - .@last_activity;
	
	// Limit: 30 minutes (1800 seconds)
	if (.@idle_time >= 1800) {
		mapannounce .@map$, "Too much inactivity! Closing dungeon...", bc_map | bc_red;
		goto L_TimeUp;
	}
	
	// Warn if close
	.@idle_mins = .@idle_time / 60;
	if (.@idle_mins == 20) {
		mapannounce .@map$, "WARNING: 10 minutes without activity!", bc_map | bc_yellow;
		mapannounce .@map$, "Kill some monsters or dungeon will close!", bc_map | bc_yellow;
	}
	
	// ═══════════════════════════════════════
	// CHECK IF THERE ARE PLAYERS
	// ═══════════════════════════════════════
	
	.@players = getmapusers(.@map$);
	
	if (.@players == 0) {
		// No one in instance!
		// Wait 5 minutes before closing
		.@empty_time = getinstancevar("empty_since");
		
		if (.@empty_time == 0) {
			// First time empty
			setinstancevar("empty_since", .@now);
		}
		else {
			// Check how long empty
			.@empty_duration = .@now - .@empty_time;
			
			if (.@empty_duration >= 300) {  // 5 minutes
				// Close empty instance
				instance_destroy(instance_id());
				end;
			}
		}
	}
	else {
		// Has players, reset empty counter
		setinstancevar("empty_since", 0);
	}
	
	// Continue timer
	initnpctimer;
	end;

L_TimeUp:
	// ────────────────────────────────────
	// TIME'S UP!
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== TIME'S UP ===", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "The dungeon will close...", bc_map | bc_red;
	
	sleep 5000;
	
	// Teleport everyone
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	
	// Destroy instance
	instance_destroy(instance_id());
	
	end;

// ────────────────────────────────────
// REGISTER ACTIVITY
// ────────────────────────────────────
OnActivity:
	// Called when there's activity (kill monster, etc)
	setinstancevar("last_activity", gettimetick(2));
	end;
}

// ═══════════════════════════════════════
// MONSTERS THAT REGISTER ACTIVITY
// ═══════════════════════════════════════

1@tower,100,100,4	script	Monster Spawner#ins	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Spawn monsters that register activity on death
	monster .@map$, 0, 0, "Poring", 1002, 50,
	        instance_npcname("Monster Spawner#ins") + "::OnMonsterKilled";
	
	end;

OnMonsterKilled:
	// Register activity!
	donpcevent instance_npcname("Timeout Controller#ins") + "::OnActivity";
	end;
}
```

---

## 🕐 Daily Cooldown System

```javascript
//═══════════════════════════════════════════════════════════
// 24 HOUR COOLDOWN
//═══════════════════════════════════════════════════════════

prontera,165,150,4	script	Daily Dungeon NPC	4_M_BARBER2	{
	
	mes "[Daily Master]";
	mes "Welcome to Daily Dungeon!";
	mes " ";
	mes "You can enter once every 24 hours.";
	next;
	
	// ────────────────────────────────────
	// CHECK COOLDOWN
	// ────────────────────────────────────
	
	.@now = gettimetick(2);
	.@last_entry = #daily_dungeon_last;
	
	if (.@last_entry > 0) {
		.@time_passed = .@now - .@last_entry;
		
		// 24 hours = 86400 seconds
		if (.@time_passed < 86400) {
			// Still on cooldown!
			mes "[Daily Master]";
			mes "^FF0000You already entered today!^000000";
			mes " ";
			
			.@remaining = 86400 - .@time_passed;
			.@hours = .@remaining / 3600;
			.@mins = (.@remaining % 3600) / 60;
			
			mes "Cooldown remaining:";
			mes "^0000FF" + .@hours + " hours and " + .@mins + " minutes^000000";
			close;
		}
	}
	
	// ────────────────────────────────────
	// CAN ENTER!
	// ────────────────────────────────────
	
	mes "[Daily Master]";
	mes "You can enter!";
	mes " ";
	mes "Ready?";
	next;
	
	if (select("Yes!:No") == 2) {
		close;
	}
	
	// Create instance
	.@instance_id = instance_create("Daily Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Error creating!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// ────────────────────────────────────
	// MARK ENTRY (COOLDOWN STARTS NOW)
	// ────────────────────────────────────
	
	#daily_dungeon_last = gettimetick(2);
	
	mes "Entering...";
	close2;
	
	instance_enter("1@tower");
	end;
}
```

---

## 📅 Daily Reset System (Based on Time)

**Better than fixed cooldown:** Reset at midnight!

```javascript
//═══════════════════════════════════════════════════════════
// RESET AT MIDNIGHT
//═══════════════════════════════════════════════════════════

prontera,170,150,4	script	Daily Reset NPC	4_M_FAIRYKID	{
	
	mes "[Reset Master]";
	mes "3 entries per day!";
	mes "Reset at midnight.";
	next;
	
	// ────────────────────────────────────
	// CHECK IF NEED TO RESET
	// ────────────────────────────────────
	
	.@today = gettime(DT_DAYOFMONTH);  // Day of month
	.@last_day = #daily_reset_day;
	
	// Changed day?
	if (.@today != .@last_day) {
		// New day! Reset counter
		#daily_entries = 0;
		#daily_reset_day = .@today;
		
		mes "[Reset Master]";
		mes "^00FF00New day! Your entries have been reset!^000000";
		next;
	}
	
	// ────────────────────────────────────
	// CHECK REMAINING ENTRIES
	// ────────────────────────────────────
	
	.@entries = #daily_entries;
	.@remaining = 3 - .@entries;
	
	mes "[Reset Master]";
	mes "Entries today: ^FF0000" + .@entries + "^000000/3";
	mes "Remaining: ^00FF00" + .@remaining + "^000000";
	next;
	
	if (.@remaining <= 0) {
		mes "[Reset Master]";
		mes "^FF0000Daily limit reached!^000000";
		mes " ";
		mes "Come back tomorrow after midnight!";
		close;
	}
	
	// ────────────────────────────────────
	// ENTER
	// ────────────────────────────────────
	
	mes "[Reset Master]";
	mes "Do you want to use 1 entry?";
	mes "Remaining: " + .@remaining;
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	// Create instance
	.@instance_id = instance_create("Daily Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Error!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// ────────────────────────────────────
	// CONSUME 1 ENTRY
	// ────────────────────────────────────
	
	#daily_entries++;
	
	mes "Entry consumed!";
	mes "Remaining today: " + (3 - #daily_entries);
	close2;
	
	instance_enter("1@tower");
	end;
}
```

---

## 🔄 Weekly Reset System

```javascript
//═══════════════════════════════════════════════════════════
// WEEKLY RESET (MONDAY)
//═══════════════════════════════════════════════════════════

function	script	CheckWeeklyReset	{
	// Day of week: 0 = Sunday, 1 = Monday, ...
	.@today_week = gettime(DT_DAYOFWEEK);
	
	// Week of year (1-52)
	// Approximation: (day of year) / 7
	.@today_year = gettime(DT_YEAR);
	.@today_day_of_year = gettime(DT_DAYOFYEAR);
	.@current_week = (.@today_year * 100) + (.@today_day_of_year / 7);
	
	.@last_week = #weekly_reset_week;
	
	// Changed week?
	if (.@current_week != .@last_week) {
		// Reset!
		#weekly_entries = 0;
		#weekly_reset_week = .@current_week;
		
		return 1;  // Reset
	}
	
	return 0;  // No reset
}

prontera,175,150,4	script	Weekly Dungeon NPC	4_M_KHMAN	{
	
	mes "[Weekly Master]";
	mes "Weekly dungeon!";
	mes "5 entries per week.";
	next;
	
	// ────────────────────────────────────
	// CHECK RESET
	// ────────────────────────────────────
	
	if (callfunc("CheckWeeklyReset")) {
		mes "[Weekly Master]";
		mes "^00FF00New week! Your entries have been reset!^000000";
		next;
	}
	
	// ────────────────────────────────────
	// CHECK ENTRIES
	// ────────────────────────────────────
	
	.@entries = #weekly_entries;
	.@remaining = 5 - .@entries;
	
	mes "[Weekly Master]";
	mes "Entries this week: " + .@entries + "/5";
	mes "Remaining: " + .@remaining;
	next;
	
	if (.@remaining <= 0) {
		mes "[Weekly Master]";
		mes "Weekly limit reached!";
		mes "Will reset next Monday.";
		close;
	}
	
	// Rest of code...
	close;
}
```

---

## ⚠️ Best Practices

### 1. Always Configure Timeout

```javascript
// ❌ NEVER:
// (no timeout = instance can be eternal)

// ✅ ALWAYS:
instance_set_timeout(3600, 300);  // At least basic timeout
```

### 2. Warn the Player

```javascript
// ❌ BAD:
// Instance closes without warning

// ✅ GOOD:
if (.@remaining == 5 * 60) {  // 5 minutes
	mapannounce .@map$, "5 minutes remaining!", bc_map | bc_yellow;
}
```

### 3. Register Activity

```javascript
// ✅ On each important action:
OnMonsterKilled:
OnBossDefeated:
OnCheckpointReached:
	// Update last activity
	setinstancevar("last_activity", gettimetick(2));
	end;
```

### 4. Clean Empty Instances

```javascript
// Check periodically
if (getmapusers(instance_mapname("1@tower")) == 0) {
	// Empty for 5 minutes? Close!
}
```

---

## 📊 Common Times Table

| Dungeon Type | Total Timeout | Idle Timeout | Cooldown |
|-----------------|---------------|--------------|----------|
| **Quick Dungeon** | 30 min | 10 min | 1 hour |
| **Normal Dungeon** | 1 hour | 30 min | 24 hours |
| **Hard Dungeon** | 2 hours | 30 min | 24 hours |
| **Raid** | 3 hours | 1 hour | 1 week |
| **Challenge Tower** | 1 hour | 20 min | 24 hours |
| **Weekly Boss** | 2 hours | 1 hour | 1 week |

---

## 🎯 Practical Exercise

Create a system that:

1. **3 difficulties:**
   - Easy: 2 hours, 12h cooldown
   - Normal: 1 hour, 24h cooldown
   - Hard: 30 min, 48h cooldown

2. **Time warnings** at minutes:
   - 30, 15, 10, 5, 3, 1

3. **Idle timeout:**
   - 20 minutes without activity
   - Warning at 15 minutes

4. **Time bonus:**
   - Less than 10 min: 2x rewards
   - 10-20 min: 1.5x
   - More than 20 min: 1x

---

## 📚 Lesson Summary

You learned:

✅ Why timers and limitations are essential  
✅ Types of timeout (total and idle)  
✅ instance_set_timeout()  
✅ 24-hour cooldown  
✅ Daily reset at midnight  
✅ Weekly reset  
✅ Activity monitoring  
✅ Progressive time warnings  
✅ Clean empty instances  
✅ Timeout best practices  

---

## 🔜 Next Lesson

In the next lesson: **Instance NPCs and Maps** - NPCs inside instances and communication!

---

**[→ Next Lesson: Instance NPCs and Maps](lesson-07-instance-npcs.md)**

[← Previous Lesson](lesson-05-instance-variables.md) | [Back to Module](README.md)
