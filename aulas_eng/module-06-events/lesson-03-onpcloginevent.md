# Lesson 03: OnPCLoginEvent - Login Events

## 🎯 Lesson Objective

Master the OnPCLoginEvent event to create personalized login experiences, player retention systems, and automatic security, transforming each login into an engaging experience.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-02 complete

---

## 📖 Why Does This Matter?

The login moment is **CRITICAL** for player experience! It's the first daily impression they have of your server.

Imagine entering a server and:
- ❌ No welcome message
- ❌ No information about active events
- ❌ No daily rewards
- ❌ Cold and impersonal experience

VS

- ✅ Personalized welcome message
- ✅ Information about active bonuses
- ✅ Automatic daily reward
- ✅ Streak system that encourages returning
- ✅ Welcoming experience!

**The difference?** Player retention! Servers with good login systems have **up to 40% more retention**.

### Real World Analogy

```
HOTEL WITHOUT RECEPTION:      HOTEL WITH RECEPTION:
┌──────────────────┐          ┌────────────────────────┐
│ Door open        │          │ "Welcome, Mr. Silva!"  │
│ Nobody greets you│    VS    │ "Your room: 302"       │
│ No directions    │          │ "Breakfast: 7am-10am"  │
│ Cold experience  │          │ "Wi-Fi: HOTEL2024"     │
└──────────────────┘          │ Welcoming experience   │
                              └────────────────────────┘
```

**OnPCLoginEvent** = Your server's reception!

---

## 💡 What is OnPCLoginEvent?

OnPCLoginEvent is a **special label** executed automatically when a player **completes login** and enters the game.

### How Does It Work Internally?

```
LOGIN FLOW
==============

┌────────────────────────────┐
│ Player connects to server  │
│ (Login Server)             │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Authenticates user/pass    │
│ Selects character          │
│ (Char Server)              │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Enters map                 │
│ (Map Server)               │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Loads character data       │
│ • Stats, Items, Skills     │
│ • Position on map          │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCLoginEvent FIRES!   │ ← Critical moment
│ Executes ALL scripts       │
│ that have this label       │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Player has full control    │
│ Can move, use skills...    │
└────────────────────────────┘
```

**Important:** OnPCLoginEvent executes **FOR EACH PLAYER** that logs in!

---

## 🕐 Critical Timing: sleep2

When working with OnPCLoginEvent, **timing is crucial**:

```javascript
OnPCLoginEvent:
    // ❌ WRONG: Execute immediately
    announce "Welcome!", bc_self;
    
    // Problem: Client is still loading!
    // Message may not appear or cause lag
```

```javascript
OnPCLoginEvent:
    // ✓ CORRECT: Wait for loading
    sleep2 2000;  // Wait 2 seconds
    
    announce "Welcome!", bc_self;
    
    // Client has fully loaded!
```

**Why sleep2 and not sleep?**
- `sleep` = pauses ENTIRE NPC (blocks other players)
- `sleep2` = pauses ONLY this player (doesn't affect others)

**Golden rule:** Always use `sleep2 1500-3000` at the start of OnPCLoginEvent!

---

## 📝 Syntax and Structure

### Basic Structure

```javascript
-	script	ScriptName	-1,{
end;

OnPCLoginEvent:
    sleep2 2000;  // ALWAYS wait!
    
    // Code executed for EACH player that logs in
    
    end;
}
```

### Information Available in OnPCLoginEvent

During OnPCLoginEvent, you have access to:

```javascript
OnPCLoginEvent:
    // Character information
    .@name$ = strcharinfo(0);      // Character name
    .@account_id = getcharid(3);   // Account ID
    .@char_id = getcharid(0);      // Char ID
    
    // Connection information
    .@ip$ = getcharip();           // Player's IP
    
    // Temporal information
    .@now = gettimetick(2);        // Current Unix timestamp
    .@hour = gettime(DT_HOUR);     // Current hour (0-23)
    
    // Player status
    .@level = BaseLevel;           // Base level
    .@job = Class;                 // Class
    .@gm = getgmlevel();           // GM level (0 if not GM)
    
    end;
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Welcome Message

**Objective:** Simple greeting on login.

```javascript
-	script	WelcomeMessage	-1,{
end;

OnPCLoginEvent:
	// Wait for client loading
	sleep2 2000;
	
	// Personalized greeting
	announce "Welcome, " + strcharinfo(0) + "!", bc_self | bc_blue;
	
	// Basic information
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Players online: " + getusers(1);
	dispbottom "Server time: " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// Log in server console
	debugmes "[LOGIN] " + strcharinfo(0) + " entered the server";
	debugmes "[LOGIN] IP: " + getcharip();
	
	end;
}
```

**Features:**
- `bc_self` = announcement only for who logged in
- `dispbottom` = message at bottom of screen
- `debugmes` = log in console (players don't see)
- `getusers(1)` = counts online players

---

### Example 2: Intermediate - Daily Rewards System

**Objective:** Automatic daily reward on login.

```javascript
-	script	DailyRewardSystem	-1,{
end;

OnPCLoginEvent:
	// ═══════════════════════════════════════
	// WAIT FOR LOADING
	// ═══════════════════════════════════════
	
	sleep2 2000;
	
	// ═══════════════════════════════════════
	// CHECK FIRST TIME
	// ═══════════════════════════════════════
	
	if (#first_login == 0) {
		#first_login = 1;
		#account_created = gettimetick(2);
		
		announce "════════════════════════════════", bc_self | bc_blue;
		announce "  🎉 FIRST TIME ON SERVER!", bc_self | bc_blue;
		announce "════════════════════════════════", bc_self | bc_blue;
		
		// Welcome package
		getexp 5000, 2500;
		getitem 512, 20;  // 20x Red Potion
		getitem 513, 10;  // 10x Yellow Potion
		Zeny += 50000;
		
		dispbottom "You received a Welcome Package!";
		dispbottom "• 5,000 Base EXP";
		dispbottom "• 2,500 Job EXP";
		dispbottom "• 50,000 Zeny";
		dispbottom "• Potions";
		
		sleep2 3000;
	}
	
	// ═══════════════════════════════════════
	// DAILY REWARD SYSTEM
	// ═══════════════════════════════════════
	
	.@today = gettime(DT_DAYOFYEAR);  // Day of year (1-365)
	
	// Check if already claimed today
	if (#daily_reward_day == .@today) {
		dispbottom "You already received your daily reward today!";
		dispbottom "Come back tomorrow for more!";
		end;
	}
	
	// Give daily reward
	#daily_reward_day = .@today;
	#total_daily_rewards++;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	announce "  🎁 DAILY REWARD!", bc_self | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	
	// Rewards
	.@base_exp = 10000;
	.@job_exp = 5000;
	.@zeny = 10000;
	
	getexp .@base_exp, .@job_exp;
	Zeny += .@zeny;
	getitem 512, 5;  // 5x Red Potion
	
	// Visual effect
	specialeffect2 EF_ANGEL;
	
	dispbottom "Daily Reward Received:";
	dispbottom "• " + .@base_exp + " Base EXP";
	dispbottom "• " + .@job_exp + " Job EXP";
	dispbottom "• " + .@zeny + " Zeny";
	dispbottom "• 5x Red Potion";
	dispbottom " ";
	dispbottom "Total days logged: " + #total_daily_rewards;
	
	debugmes "[DAILY] " + strcharinfo(0) + " received daily reward (day " + #total_daily_rewards + ")";
	
	end;
}
```

**New features:**
- `gettime(DT_DAYOFYEAR)` = day of year (1-365)
- Variable `#` = persistent (saved in database)
- `specialeffect2` = visual effect on player
- Check to not give reward multiple times per day

---

### Example 3: Advanced - Complete System with Login Streak

**Objective:** Robust system with consecutive login streak.

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE LOGIN AND STREAK SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AdvancedLoginSystem	-1,{
end;

OnPCLoginEvent:
	// ═══════════════════════════════════════
	// WAIT FOR LOADING
	// ═══════════════════════════════════════
	
	sleep2 2000;
	
	// ═══════════════════════════════════════
	// TEMPORARY VARIABLES
	// ═══════════════════════════════════════
	
	.@name$ = strcharinfo(0);
	.@ip$ = getcharip();
	.@today = gettime(DT_DAYOFYEAR);
	.@hour = gettime(DT_HOUR);
	
	// ═══════════════════════════════════════
	// FIRST TIME ON SERVER
	// ═══════════════════════════════════════
	
	if (#first_login == 0) {
		#first_login = 1;
		#account_created = gettimetick(2);
		#login_streak = 0;
		#max_streak = 0;
		
		announce "════════════════════════════════════", bc_self | bc_blue;
		announce "  🎉 WELCOME TO THE SERVER! 🎉", bc_self | bc_blue;
		announce "════════════════════════════════════", bc_self | bc_blue;
		
		sleep2 1000;
		
		dispbottom "This is your first login!";
		dispbottom "You received a Starter Pack:";
		
		// Starter Pack
		getexp 10000, 5000;
		getitem 512, 50;   // Red Potions
		getitem 513, 30;   // Yellow Potions
		getitem 601, 10;   // Fly Wings
		Zeny += 100000;
		
		dispbottom "• 10,000 Base EXP";
		dispbottom "• 5,000 Job EXP";
		dispbottom "• 100,000 Zeny";
		dispbottom "• Potions and Fly Wings";
		
		specialeffect2 EF_LORD;
		
		sleep2 3000;
	}
	
	// ═══════════════════════════════════════
	// PERSONALIZED WELCOME
	// ═══════════════════════════════════════
	
	.@greeting$ = "Welcome";
	
	if (.@hour >= 6 && .@hour < 12) {
		.@greeting$ = "Good morning";
	} else if (.@hour >= 12 && .@hour < 18) {
		.@greeting$ = "Good afternoon";
	} else if (.@hour >= 18 || .@hour < 6) {
		.@greeting$ = "Good evening";
	}
	
	announce .@greeting$ + ", " + .@name$ + "!", bc_self | bc_blue;
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// SERVER INFORMATION
	// ═══════════════════════════════════════
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Players online: ^0000FF" + getusers(1) + "^000000";
	
	// Check active events
	if ($morning_bonus) {
		dispbottom "Morning Bonus: ^00FF00+50% EXP^000000";
	}
	if ($happy_hour) {
		dispbottom "Happy Hour: ^00FF00+100% Drop^000000";
	}
	if ($event_active) {
		dispbottom "Event: ^FFD700" + $event_name$ + "^000000";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// ═══════════════════════════════════════
	// LOGIN STREAK SYSTEM
	// ═══════════════════════════════════════
	
	.@last_login = #last_login_day;
	.@yesterday = .@today - 1;
	
	// Adjust for year change
	if (.@yesterday < 1) {
		.@yesterday = 365;  // Last day of previous year
	}
	
	if (.@last_login == 0) {
		// First day
		#login_streak = 1;
		#last_login_day = .@today;
		
		dispbottom " ";
		dispbottom "Login Streak started!";
		
	} else if (.@today == .@last_login) {
		// Already logged today - do nothing
		
	} else if (.@today == .@yesterday || .@last_login == .@yesterday) {
		// Consecutive login!
		#login_streak++;
		#last_login_day = .@today;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  🔥 " + #login_streak + " DAY STREAK! 🔥", bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Update maximum
		if (#login_streak > #max_streak) {
			#max_streak = #login_streak;
			dispbottom "New personal streak record!";
		}
		
		// Streak bonus
		.@streak_bonus = #login_streak * 5000;  // 5k exp per day
		
		if (.@streak_bonus > 0) {
			getexp .@streak_bonus, .@streak_bonus / 2;
			dispbottom "Streak Bonus: +" + .@streak_bonus + " EXP";
		}
		
		// Special bonus at milestones
		if (#login_streak == 7) {
			announce "🎁 7 CONSECUTIVE DAYS BONUS!", bc_self | bc_yellow;
			getexp 100000, 50000;
			getitem 674, 5;  // Mithril Coins
			dispbottom "You received 5x Mithril Coin!";
		}
		else if (#login_streak == 30) {
			announce "🎁 30 CONSECUTIVE DAYS BONUS!", bc_self | bc_yellow;
			getexp 500000, 250000;
			getitem 674, 20;
			dispbottom "You received 20x Mithril Coin!";
		}
		
	} else {
		// Streak broken
		if (#login_streak > 1) {
			announce "Streak broken! It was: " + #login_streak + " days", bc_self | bc_red;
			dispbottom "Try to maintain streak by logging every day!";
		}
		
		#login_streak = 1;
		#last_login_day = .@today;
	}
	
	// ═══════════════════════════════════════
	// DAILY REWARD
	// ═══════════════════════════════════════
	
	if (#daily_reward_day != .@today) {
		#daily_reward_day = .@today;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  🎁 DAILY REWARD!", bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		// Base reward
		.@base_exp = 20000;
		.@job_exp = 10000;
		.@zeny = 20000;
		
		// Streak multiplier
		.@multiplier = 100 + (#login_streak * 10);  // +10% per day
		if (.@multiplier > 300) .@multiplier = 300;  // Max +200%
		
		.@base_exp = .@base_exp * .@multiplier / 100;
		.@job_exp = .@job_exp * .@multiplier / 100;
		.@zeny = .@zeny * .@multiplier / 100;
		
		// Give rewards
		getexp .@base_exp, .@job_exp;
		Zeny += .@zeny;
		getitem 512, 5 + #login_streak;  // More potions per streak
		
		specialeffect2 EF_ANGEL;
		
		dispbottom " ";
		dispbottom "Daily Reward:";
		dispbottom "• " + .@base_exp + " Base EXP";
		dispbottom "• " + .@job_exp + " Job EXP";
		dispbottom "• " + .@zeny + " Zeny";
		dispbottom "• " + (5 + #login_streak) + "x Red Potion";
		
		if (#login_streak > 1) {
			dispbottom " ";
			dispbottom "Streak Bonus: ^00FF00+" + ((#login_streak * 10) > 200 ? 200 : (#login_streak * 10)) + "%^000000";
		}
	}
	
	// ═══════════════════════════════════════
	// STATISTICS AND LOGS
	// ═══════════════════════════════════════
	
	#total_logins++;
	#last_login_time = gettimetick(2);
	
	// Check IP change (security)
	if (#last_ip$ != "" && #last_ip$ != .@ip$) {
		announce "⚠️ ALERT: New IP detected!", bc_self | bc_yellow;
		dispbottom "Previous IP: " + #last_ip$;
		dispbottom "Current IP: " + .@ip$;
		
		debugmes "[SECURITY] IP changed for " + .@name$ + ": " + #last_ip$ + " -> " + .@ip$;
	}
	
	#last_ip$ = .@ip$;
	
	// Detailed log
	debugmes "═══════════════════════════════════";
	debugmes "[LOGIN] Player: " + .@name$;
	debugmes "[LOGIN] Account ID: " + getcharid(3);
	debugmes "[LOGIN] IP: " + .@ip$;
	debugmes "[LOGIN] Level: " + BaseLevel + "/" + JobLevel;
	debugmes "[LOGIN] Total Logins: " + #total_logins;
	debugmes "[LOGIN] Streak: " + #login_streak + " days (max: " + #max_streak + ")";
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// LOGIN STATISTICS NPC
// ═══════════════════════════════════════

prontera,155,150,4	script	Login Stats	4_F_SISTER	{
	mes "[Login Statistics]";
	mes "View your statistics?";
	next;
	
	mes "[Your Statistics]";
	mes " ";
	mes "^FFD700General Information:^000000";
	mes "• Total Logins: ^0000FF" + #total_logins + "^000000";
	mes "• Member since: " + gettime(DT_DAYOFMONTH, #account_created) + "/" + 
	    gettime(DT_MONTH, #account_created) + "/" + 
	    gettime(DT_YEAR, #account_created);
	mes " ";
	mes "^FFD700Login Streak:^000000";
	mes "• Current Streak: ^00FF00" + #login_streak + " days^000000";
	mes "• Personal Record: ^FFD700" + #max_streak + " days^000000";
	mes " ";
	
	// Calculate next milestone
	.@next_milestone = 7;
	if (#login_streak >= 7) .@next_milestone = 30;
	if (#login_streak >= 30) .@next_milestone = 60;
	if (#login_streak >= 60) .@next_milestone = 90;
	
	mes "^FFD700Next Milestone:^000000";
	mes "• " + .@next_milestone + " days (" + (.@next_milestone - #login_streak) + " remaining)";
	next;
	
	mes "[Tips]";
	mes "Maintain your streak by logging";
	mes "every day to earn:";
	mes " ";
	mes "• More EXP in Daily Reward";
	mes "• More free potions";
	mes "• Special bonuses at milestones";
	mes " ";
	mes "^FF0000Don't miss a day!^000000";
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Critical Section)

Let's analyze the streak calculation:

```javascript
.@last_login = #last_login_day;
```
**→** Gets the last day player logged in (saved permanently)  
**→** `#` = permanent variable in database

```javascript
.@yesterday = .@today - 1;
```
**→** Calculates what was the previous day  
**→** Necessary to check consecutive login

```javascript
if (.@yesterday < 1) {
	.@yesterday = 365;
}
```
**→** Adjustment for year change  
**→** If today is day 1 (January 1st), yesterday was day 365 (December 31st)  
**→** Ensures streak doesn't break at year turnover!

```javascript
else if (.@today == .@yesterday || .@last_login == .@yesterday) {
```
**→** Checks if it's consecutive login  
**→** Accepts both if last login was yesterday or if it's the same day after midnight

```javascript
#login_streak++;
```
**→** Increments streak counter  
**→** `++` = adds 1 to current value

```javascript
.@multiplier = 100 + (#login_streak * 10);
```
**→** Calculates reward multiplier  
**→** Base 100% + 10% per day of streak  
**→** Ex: 5 days = 100 + 50 = 150% (+50% bonus)

```javascript
if (.@multiplier > 300) .@multiplier = 300;
```
**→** Limits multiplier at 300% (max +200% bonus)  
**→** Prevents absurd values with very long streaks

```javascript
.@base_exp = .@base_exp * .@multiplier / 100;
```
**→** Applies multiplier to reward  
**→** Math: value × multiplier ÷ 100  
**→** Ex: 20000 × 150 ÷ 100 = 30000

---

## 🎯 Real Use Cases

### When to Use OnPCLoginEvent?

✅ **Welcome Messages**
```javascript
OnPCLoginEvent:
    announce "Welcome to MyRO!", bc_self;
```

✅ **Daily Rewards**
```javascript
// Encourage daily login
```

✅ **Event Notifications**
```javascript
if ($pvp_event_active) {
    announce "PvP Event happening NOW!", bc_self;
}
```

✅ **Security Checks**
```javascript
// Detect suspicious IPs
```

✅ **Auto-Buff**
```javascript
// Apply automatic buffs
```

### When NOT to Use OnPCLoginEvent?

❌ **Very Heavy Code**
```javascript
// DON'T DO:
OnPCLoginEvent:
    for (.@i = 0; .@i < 100000; .@i++) {
        // Giant loop freezes login!
    }
```

❌ **Multiple Dialog Windows**
```javascript
// BAD:
OnPCLoginEvent:
    mes "Message 1";  // Opens window
    next;
    mes "Message 2";
    next;
    // Player wants to play, not read!
```

**Use:** `announce` or `dispbottom` that don't block the player!

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Using sleep2

```javascript
// ✗ WRONG:
OnPCLoginEvent:
    announce "Welcome!", bc_self;
    // Client is still loading!
```

```javascript
// ✓ CORRECT:
OnPCLoginEvent:
    sleep2 2000;  // Wait 2 seconds
    announce "Welcome!", bc_self;
```

---

### Error 2: Using `mes` in OnPCLoginEvent

```javascript
// ✗ WRONG:
OnPCLoginEvent:
    sleep2 2000;
    mes "Welcome!";  // Opens dialog window!
    close;
    // Player needs to close window to play
```

```javascript
// ✓ CORRECT:
OnPCLoginEvent:
    sleep2 2000;
    announce "Welcome!", bc_self;  // Doesn't block
    dispbottom "Use @commands for help";
```

---

### Error 3: Forgetting to Save Last Login

```javascript
// ✗ PROBLEM:
OnPCLoginEvent:
    if (#last_login_day != .@today) {
        // Give reward
        // Forgot: #last_login_day = .@today;
    }
    // Player can relog and get reward again!
```

```javascript
// ✓ CORRECT:
OnPCLoginEvent:
    if (#last_login_day != .@today) {
        // Give reward
        #last_login_day = .@today;  // CRITICAL!
    }
```

---

### Error 4: Not Handling Year Change

```javascript
// ✗ PROBLEM:
.@yesterday = .@today - 1;
// If today is day 1, yesterday = 0 (invalid!)
```

```javascript
// ✓ CORRECT:
.@yesterday = .@today - 1;
if (.@yesterday < 1) {
    .@yesterday = 365;  // Last day of year
}
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Personalized Message by Time

**Objective:** Greeting that changes based on hour

**Requirements:**
- "Good morning" (6am-12pm)
- "Good afternoon" (12pm-6pm)
- "Good evening" (6pm-6am)
- Use `gettime(DT_HOUR)`
- Announce with different color for each period

---

### Challenge 2: Intermediate - Weekly Rewards System

**Objective:** Weekly reward (7 days)

**Requirements:**
- Check if 7 days have passed since last weekly
- Reward bigger than daily
- Reset counter
- Use `gettime(DT_DAYOFYEAR)`

---

### Challenge 3: Advanced - Streak Ranking

**Objective:** System that shows top 10 streaks

**Requirements:**
- Global variables for ranking
- Compare player's streak with ranking
- Insert in ranking if among top 10
- NPC that shows ranking
- Update on each login

---

## 📚 Lesson Summary

You learned:

✅ **OnPCLoginEvent** = executed on login  
✅ **Always** use `sleep2 2000` at start  
✅ `sleep2` = pauses only this player (not others)  
✅ **DON'T** use `mes` (use `announce` or `dispbottom`)  
✅ Login Streak = encourages players to return daily  
✅ Daily Rewards = player retention  
✅ Variables `#` = persistent between logins  
✅ `gettime(DT_DAYOFYEAR)` = day of year (1-365)  
✅ Handle year change in streak calculations  
✅ Security log with IP tracking  

### Verification Checklist

- [ ] Can I create basic OnPCLoginEvent?
- [ ] Do I remember to use sleep2 at start?
- [ ] Do I understand difference between announce and mes?
- [ ] Can I create daily reward system?
- [ ] Can I implement login streak?
- [ ] Do I understand how to detect IP change?
- [ ] Can I limit multipliers?

---

## 🔗 Next Steps

**Next Lesson:** [OnPCDieEvent and OnPCKillEvent](lesson-04-onpcdie.md)

In the next lesson you will learn:
- OnPCDieEvent when player dies
- OnPCKillEvent when player kills another
- Custom death penalties
- Kill tracking and PvP systems
- Kill ranking systems

**Get ready to:** Create death and PvP mechanics!

---

**[→ Next Lesson: OnPCDieEvent](lesson-04-onpcdie.md)**

[← Previous Lesson: OnClock](lesson-02-onclock.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
