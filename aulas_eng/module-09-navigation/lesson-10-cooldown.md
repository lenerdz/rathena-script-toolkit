# Lesson 10: Teleport Cooldown

## 🎯 Lesson Objective

Implement cooldown systems (recharge time) for teleport, preventing abuse and creating usage economy.

**Estimated duration:** 1 hour and 15 minutes  
**Level:** Advanced

---

## 📖 What is Cooldown?

**Cooldown** is the time you must WAIT before using something again.

### Real World Analogy:

Imagine an elevator:

```
You use the elevator
    ↓
Elevator in maintenance for 5 minutes ⏳
    ↓
After 5 minutes: can use again ✅
```

### In Games:

```
Player uses teleport
    ↓
Cooldown active for 10 minutes ⏳
    ↓
Tries to use before: "Wait X minutes!" ❌
    ↓
After 10 minutes: can teleport again ✅
```

---

## 🎓 Why Use Cooldown?

### Problem Without Cooldown:

```javascript
// Warper without cooldown
prontera,150,150,4	script	Free Warper	4_M_SAGE_C	{
	warp "dungeon", 100, 100;  // Unlimited use!
	end;
}
```

**Consequences:**
- Players "farm" going back and forth infinitely
- Broken economy (too easy)
- Server overload
- No value for paid teleport

### Solution With Cooldown:

✅ **Controls usage frequency**  
✅ **Prevents exploits**  
✅ **Gives value to resource**  
✅ **Creates tactical decisions** ("Should I use now or save?")  

---

## 💡 Basic Cooldown System

### Concept: Use Timestamp

```javascript
// Save when used
@last_warp_time = gettimetick(2);  // Current timestamp

// Check how much time passed
.@elapsed = gettimetick(2) - @last_warp_time;

// If passed less than cooldown
if (.@elapsed < cooldown_seconds) {
	// Still in cooldown!
}
```

### Command `gettimetick()`

```javascript
gettimetick(type)
```

**Types:**
- `0` = Milliseconds since server start
- `1` = Server ticks (don't use)
- `2` = **Unix Timestamp** (seconds since 1970-01-01) ← **USE THIS!**

**Why type 2?**
- Easy to calculate differences
- Works between logins
- Universal standard

### Simple Example:

```javascript
prontera,150,150,4	script	Cooldown Warper	4_M_SAGE_C	{
	mes "[Cooldown Warper]";
	mes "Teleport with cooldown!";
	next;
	
	// 5 minute cooldown (300 seconds)
	.@cooldown = 300;
	
	// Check if used before
	if (@last_warp > 0) {
		// Calculate elapsed time
		.@elapsed = gettimetick(2) - @last_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		// If still in cooldown
		if (.@remaining > 0) {
			mes "[Cooldown Warper]";
			mes "^FF0000Cooldown Active!^000000";
			mes " ";
			
			// Convert seconds to min:sec
			.@minutes = .@remaining / 60;
			.@seconds = .@remaining % 60;
			
			mes "Wait: ^FF0000" + .@minutes + "m " + .@seconds + "s^000000";
			close;
		}
	}
	
	// Cooldown OK or first time
	mes "[Cooldown Warper]";
	mes "Teleport available!";
	mes " ";
	mes "Teleport to dungeon?";
	next;
	
	if (select("Yes:No") == 1) {
		// Save timestamp
		@last_warp = gettimetick(2);
		
		mes "Teleporting...";
		mes "Cooldown: 5 minutes";
		close2;
		warp "dungeon", 100, 100;
		end;
	}
	
	close;
}
```

**Analysis:**
1. Defines cooldown (300s = 5min)
2. Checks `@last_warp` (0 if never used)
3. Calculates elapsed time
4. If still in cooldown: shows remaining time
5. If OK: allows teleport and saves new timestamp

---

## 🎨 System with Multiple Cooldowns

Each destination can have different cooldown!

```javascript
//═══════════════════════════════════════════════════════════
// WARPER WITH INDIVIDUAL COOLDOWNS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Multi-Cooldown Warper	4_M_SAGE_C	{
	
	mes "[Multi-Cooldown Warper]";
	mes "Each destination has its cooldown!";
	next;
	
	while (1) {
		mes "[Warper]";
		mes "Choose destination:";
		next;
		
		switch(select(
			"Dungeon A (5min):"+
			"Dungeon B (10min):"+
			"Boss Room (30min):"+
			"View Cooldowns:"+
			"Exit"
		)) {
			case 1:  // Dungeon A
				callsub(L_Warp, "dungeon_a", 100, 100, 300, "Dungeon A", @cd_dun_a);
				@cd_dun_a = gettimetick(2);
				break;
				
			case 2:  // Dungeon B
				callsub(L_Warp, "dungeon_b", 150, 150, 600, "Dungeon B", @cd_dun_b);
				@cd_dun_b = gettimetick(2);
				break;
				
			case 3:  // Boss Room
				callsub(L_Warp, "boss_room", 50, 50, 1800, "Boss Room", @cd_boss);
				@cd_boss = gettimetick(2);
				break;
				
			case 4:  // View cooldowns
				callsub(L_ShowCooldowns);
				break;
				
			case 5:  // Exit
				mes "Goodbye!";
				close;
		}
	}

L_Warp:
	// getarg(0) = map
	// getarg(1) = x
	// getarg(2) = y
	// getarg(3) = cooldown (seconds)
	// getarg(4) = name
	// getarg(5) = last use timestamp
	
	.@map$ = getarg(0);
	.@x = getarg(1);
	.@y = getarg(2);
	.@cooldown = getarg(3);
	.@name$ = getarg(4);
	.@last_use = getarg(5);
	
	mes "[Warper - " + .@name$ + "]";
	
	// Check cooldown
	if (.@last_use > 0) {
		.@elapsed = gettimetick(2) - .@last_use;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "^FF0000Cooldown Active!^000000";
			mes " ";
			
			.@hours = .@remaining / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			.@seconds = .@remaining % 60;
			
			mes "Wait:";
			
			if (.@hours > 0)
				mes "^FF0000" + .@hours + "h " + .@minutes + "m " + .@seconds + "s^000000";
			else if (.@minutes > 0)
				mes "^FF0000" + .@minutes + "m " + .@seconds + "s^000000";
			else
				mes "^FF0000" + .@seconds + "s^000000";
			
			next;
			return;
		}
	}
	
	mes "Teleport to " + .@name$ + "?";
	next;
	
	if (select("Yes:No") == 2) {
		return;
	}
	
	mes "Teleporting...";
	close2;
	warp .@map$, .@x, .@y;
	end;

L_ShowCooldowns:
	mes "[Active Cooldowns]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Dungeon A
	if (@cd_dun_a > 0) {
		.@elapsed = gettimetick(2) - @cd_dun_a;
		.@remaining = 300 - .@elapsed;
		
		if (.@remaining > 0) {
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			mes "Dungeon A: ^FF0000" + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Dungeon A: ^00FF00Available^000000";
		}
	}
	
	// Dungeon B
	if (@cd_dun_b > 0) {
		.@elapsed = gettimetick(2) - @cd_dun_b;
		.@remaining = 600 - .@elapsed;
		
		if (.@remaining > 0) {
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			mes "Dungeon B: ^FF0000" + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Dungeon B: ^00FF00Available^000000";
		}
	}
	
	// Boss Room
	if (@cd_boss > 0) {
		.@elapsed = gettimetick(2) - @cd_boss;
		.@remaining = 1800 - .@elapsed;
		
		if (.@remaining > 0) {
			.@h = .@remaining / 3600;
			.@m = (.@remaining % 3600) / 60;
			.@s = .@remaining % 60;
			mes "Boss Room: ^FF0000" + .@h + "h " + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Boss Room: ^00FF00Available^000000";
		}
	}
	
	next;
	return;
}
```

---

## 🔧 Cooldown with Permanent Variables

For cooldown that persists between logins, use `#`:

```javascript
prontera,155,150,4	script	Persistent Cooldown	4_M_SAGE_C	{
	mes "[Persistent Cooldown]";
	mes "Cooldown that persists!";
	next;
	
	.@cooldown = 3600;  // 1 hour
	
	// Use permanent variable (#)
	if (#last_vip_warp > 0) {
		.@elapsed = gettimetick(2) - #last_vip_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Cooldown: " + (.@remaining / 60) + " minutes";
			close;
		}
	}
	
	// Save in permanent variable
	#last_vip_warp = gettimetick(2);
	
	mes "Teleporting...";
	close2;
	warp "vip_area", 100, 100;
	end;
}
```

**Difference:**
- `@variable` = reset on logout
- `#variable` = permanent (persists)

---

## 💎 Reduced Cooldown for VIP

```javascript
prontera,160,150,4	script	VIP Cooldown	4_F_SISTER	{
	mes "[VIP Warper]";
	
	// Different cooldown by type
	if (#vip_status == 1) {
		.@cooldown = 60;  // VIP: 1 minute
		.@type$ = "VIP";
		.@color$ = "^FFD700";
	} else {
		.@cooldown = 300;  // Normal: 5 minutes
		.@type$ = "Normal";
		.@color$ = "^808080";
	}
	
	mes "Type: " + .@color$ + .@type$ + "^000000";
	mes "Cooldown: " + (.@cooldown / 60) + " minutes";
	next;
	
	// Check cooldown
	if (@last_vip_warp > 0) {
		.@elapsed = gettimetick(2) - @last_vip_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Wait " + (.@remaining / 60) + " minutes";
			close;
		}
	}
	
	@last_vip_warp = gettimetick(2);
	
	warp "destination", 100, 100;
	end;
}
```

---

## ⏰ Daily Cooldown Reset

```javascript
-	script	DailyCooldownReset	-1,{
end;

OnClock0000:  // Midnight
	// Announce reset
	announce "Teleport cooldowns reset!", bc_all | bc_blue;
	
	// Reset global cooldowns
	$daily_warp_count = 0;
	
	end;
}

prontera,165,150,4	script	Daily Limit Warper	4_M_BARBER	{
	mes "[Daily Warper]";
	mes "3 teleports per day!";
	next;
	
	// Check if reset today
	.@today = gettime(5);  // Day of month
	
	if (@last_warp_day != .@today) {
		// New day! Reset counter
		@daily_warp_count = 0;
		@last_warp_day = .@today;
	}
	
	mes "[Daily Warper]";
	mes "Uses today: ^0000FF" + @daily_warp_count + "/3^000000";
	next;
	
	if (@daily_warp_count >= 3) {
		mes "Daily limit reached!";
		mes "Come back tomorrow!";
		close;
	}
	
	mes "Teleport?";
	next;
	
	if (select("Yes:No") == 1) {
		@daily_warp_count++;
		
		mes "Teleporting...";
		mes "Remaining uses: " + (3 - @daily_warp_count);
		close2;
		warp "dungeon", 100, 100;
		end;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ What cooldown is and why to use it  
✅ Basic system with `gettimetick(2)`  
✅ Calculate elapsed and remaining time  
✅ Multiple cooldowns per destination  
✅ Persistent cooldown with `#variable`  
✅ Differentiated cooldown (VIP vs Normal)  
✅ Daily reset with `OnClock`  
✅ Daily usage limit  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Waypoint System**, creating unlockable fast travel points!

---

**[→ Next Lesson: Waypoint System](lesson-11-waypoints.md)**

[← Previous Lesson](lesson-09-navegacao-verificacoes.md) | [Back to Module](README.md)
