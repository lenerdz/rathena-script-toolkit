# Lesson 07: Runtime Syntax and Basic Commands

## 🎯 Lesson Objective

Completely master runtime syntax (executable code inside `{ }`) and all fundamental rAthena commands to create robust and functional scripts.

**Estimated duration:** 2 hours  
**Level:** Beginner/Intermediate  
**Type:** Theoretical/Practical

---

## 📖 Why Does This Matter?

Until now you've learned the **structure** (top-level) - where the NPC is and how it looks. But the **real power** is in the **runtime** - the code that **executes** and makes things happen!

### Real World Analogy

```
HOUSE:                       SCRIPT:
├─ Address (X Street, 123)  ├─ Top-level (prontera,150,150)
├─ External appearance      ├─ Sprite (4_F_KAFRA1)
└─ WHAT HAPPENS INSIDE:     └─ RUNTIME { ... }
   ├─ Cook                    ├─ mes, next, close
   ├─ Sleep                   ├─ percentheal
   ├─ Work                    ├─ if/else
   └─ Live                    └─ switch/case
```

The address tells **where** you live, but **what you do inside** is the runtime!

---

## 💡 Two Syntax Levels (Deep Review)

### Top-Level (OUTSIDE `{ }`)

```javascript
prontera,150,150,4	script	NPC	1_M_01	{
└─────────────────────────────────────┘
        TOP-LEVEL
        (Defines WHAT IT IS)
        Uses TABS
```

**Characteristics:**
- Defines **type** of object (script, warp, shop...)
- Defines **location** (map, coordinates)
- Defines **appearance** (sprite)
- Uses **TABs** as separators
- **DOESN'T execute** - only declares

### Runtime (INSIDE `{ }`)

```javascript
{
	mes "Hello!";
	next;
	close;
}
└─────────┘
  RUNTIME
  (Defines WHAT IT DOES)
  Uses semicolons ;
```

**Characteristics:**
- Code that **executes**
- One command per line (recommended)
- Ends with **;** (semicolon)
- Follows programming logic
- Case-sensitive (`mes` ≠ `Mes`)

---

## 🎨 Dialog Commands (Complete Detail)

### 1. `mes` - Display Message

**Syntax:**
```javascript
mes "text";
mes expression;
mes "[Name]";
```

**How it works:**

```javascript
mes "Hello!";
  │    │    └─ Semicolon mandatory
  │    └─ String in double quotes
  └─ mes command (message)

RESULT:
┌───────────┐
│ Hello!    │
└───────────┘
```

**Multiple lines:**

```javascript
mes "Line 1";
mes "Line 2";
mes "Line 3";

RESULT:
┌───────────┐
│ Line 1    │
│ Line 2    │
│ Line 3    │
└───────────┘
```

**Limit:** ~255 characters per `mes`

**With NPC name:**

```javascript
mes "[Vendor]";
mes "Hello!";

RESULT:
┌───────────────┐
│ [Vendor]      │
│ Hello!        │
└───────────────┘
```

**Why use `[Name]`?**
- Makes it clear who's talking
- Official RO standard
- Professional

**Dynamic expressions:**

```javascript
.@count = 10;
mes "You have " + .@count + " items";

// Result: "You have 10 items"
```

**Colors:**

```javascript
mes "^FF0000Red^000000";
mes "^00FF00Green^000000";
mes "^0000FFBlue^000000";
mes "^FFD700Gold^000000";

// Format: ^RRGGBB...^000000
```

**Special characters:**

```javascript
mes "Use \" for quotes inside";
// Result: Use " for quotes inside

mes "Line 1\nLine 2";  // \n doesn't work in mes!
// Use multiple mes instead
```

### 2. `next` - Next Page

**Syntax:**
```javascript
next;
```

**How it works:**

```javascript
mes "Page 1";
next;  // ← Shows [Next] button

mes "Page 2";
next;  // ← Shows [Next] button

mes "Page 3";
close; // ← Shows [Close] button
```

**Visualization:**

```
CODE:                  RESULT:

mes "Hello!";         ┌──────────┐
next;                 │ Hello!   │
                  →   │          │
mes "How are you?";   │  [Next]  │
close;                └──────────┘
                           ↓ (player clicks)
                      ┌──────────┐
                      │ How are  │
                      │ you?     │
                      │ [Close]  │
                      └──────────┘
```

**When to use:**
- Split long texts
- Create dramatic pauses
- Separate information

**When NOT to use:**
- Between each `mes` (unnecessary)
- Before `close` (redundant)

### 3. `close` - Close Window

**Syntax:**
```javascript
close;
```

**How it works:**
- Closes dialog window
- Camera returns to player
- **ALWAYS** needed at the end
- Finishes script execution

**Example:**

```javascript
mes "Goodbye!";
close;
// ← Window closes here

// COMMON ERROR: Forgetting close
mes "Test";
// ← Window stays open, doesn't close!
```

### 4. `close2` - Close Without Camera Return

**Syntax:**
```javascript
close2;
```

**Difference:**

```
close:                 close2:
- Closes window        - Closes window
- Camera returns       - Camera DOESN'T return
- Use: 99% of cases    - Use: Special scripts
```

**When to use `close2`:**
- Warps (to avoid seeing camera return before warp)
- Automatic events
- Scripts that use `end` after

### 5. `end` - End Script

**Syntax:**
```javascript
end;
```

**Difference from `close`:**

```
close:                 end:
- Closes window        - DOESN'T close window
- Ends dialog          - Ends execution
- Player can act       - Script stops
- Use: Clickable NPCs  - Use: Background scripts
```

**Example:**

```javascript
// Script running in background
-	script	AutoEvent	HIDDEN_NPC	{
	
OnInit:
	announce "Server started!", bc_all;
	end;  // ← No window to close!
}
```

---

## 🔢 Variable System (Deep Dive)

### Scope Types

#### 1. Local Variable (`.@`)

```javascript
.@count = 10;
.@name$ = "John";
.@values[0] = 100;
```

**Characteristics:**

```
SCOPE: Only this NPC/function
LIFE: Until close dialog or end
SPEED: Very fast
PERSISTENCE: DOESN'T save
VISIBILITY: Private

USE: Temporary calculations, loops
```

**Example:**

```javascript
prontera,150,150,4	script	Test1	1_M_01	{
	.@x = 10;
	mes "X = " + .@x;  // 10
	close;
}

geffen,120,100,4	script	Test2	1_M_01	{
	mes "X = " + .@x;  // 0 (doesn't exist here!)
	close;
}
```

#### 2. Temporary Variable (`@`)

```javascript
@gold = 500;
@quest_step = 1;
@party_name$ = "Heroes";
```

**Characteristics:**

```
SCOPE: Player session
LIFE: Until logout
SPEED: Fast
PERSISTENCE: Logout = lose
VISIBILITY: All NPCs see

USE: Temporary quests, events
```

**Example:**

```javascript
// NPC 1 in Prontera
prontera,150,150,4	script	QuestGiver	1_M_01	{
	@quest_active = 1;
	@monsters_to_kill = 10;
	mes "Quest accepted!";
	close;
}

// NPC 2 in Geffen
geffen,120,100,4	script	QuestCheck	1_M_01	{
	if (@quest_active) {
		mes "Kill " + @monsters_to_kill + " mobs!";
	} else {
		mes "No active quest.";
	}
	close;
}

// Player logs out → @quest_active = 0
```

#### 3. Permanent Variable (`#`)

```javascript
#tutorial_done = 1;
#kills_total = 500;
#first_login_date = gettimetick(2);
```

**Characteristics:**

```
SCOPE: Account (char)
LIFE: PERMANENT
SPEED: Medium (accesses DB)
PERSISTENCE: Saved in database
VISIBILITY: Only this char

USE: Quest progress, achievements
```

**Example:**

```javascript
prontera,150,150,4	script	Tutorial	1_M_01	{
	if (#tutorial_done) {
		mes "You already did the tutorial!";
		mes "Completed on: " + #tutorial_date$;
		close;
	}
	
	mes "Welcome to the tutorial!";
	next;
	
	// ... tutorial ...
	
	#tutorial_done = 1;
	#tutorial_date$ = gettime(7) + "/" + gettime(6);
	
	mes "Tutorial complete!";
	close;
}

// Player logs out and back in → variable still exists!
```

#### 4. Global Permanent Variable (`##`)

```javascript
##account_vip = 1;
##total_logins = 50;
```

**Characteristics:**

```
SCOPE: Account (all chars)
LIFE: PERMANENT
SPEED: Medium (accesses DB)
PERSISTENCE: Saved in database
VISIBILITY: All chars of account

USE: VIP status, account-wide data
```

**Example:**

```javascript
// Char 1 buys VIP
##account_vip = 1;

// Char 2 of same account
if (##account_vip) {
	mes "You are VIP!";  // ← Works!
}
```

#### 5. Server Global Variable (`$`)

```javascript
$event_active = 1;
$players_online = getusers(0);
$server_uptime = gettimetick(2);
```

**Characteristics:**

```
SCOPE: ENTIRE server
LIFE: Until map-server restart
SPEED: Very fast
PERSISTENCE: DOESN'T save (resets on restart)
VISIBILITY: All players see

USE: Global events, counters
```

**Example:**

```javascript
// NPC controls event
-	script	EventController	HIDDEN_NPC	{
OnInit:
	$event_active = 0;
	end;

OnClock1200:  // Noon
	$event_active = 1;
	announce "PvP event started!", bc_all;
	end;

OnClock1300:  // 1 hour later
	$event_active = 0;
	announce "PvP event ended!", bc_all;
	end;
}

// Any NPC can check
prontera,150,150,4	script	EventChecker	1_M_01	{
	if ($event_active) {
		mes "PvP event is ACTIVE!";
		mes "Go to the arena!";
	} else {
		mes "No event now.";
	}
	close;
}
```

#### 6. NPC Variable (`.`)

```javascript
.price = 500;
.max_uses = 10;
.enabled = 1;
```

**Characteristics:**

```
SCOPE: This specific NPC
LIFE: PERMANENT (while NPC exists)
SPEED: Very fast
PERSISTENCE: Resets on @reloadscript
VISIBILITY: All players see SAME value

USE: NPC configurations
```

**Example:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
OnInit:
	.price = 500;
	.cooldown = 30;
	end;

	mes "Healing for: " + .price + "z";
	mes "Cooldown: " + .cooldown + "s";
	
	// All players see .price = 500
	// But each has their individual @cooldown
	
	close;
}
```

---

## 📊 Variable Comparison Table

| Prefix | Name | Scope | Persists? | Speed | Main Use |
|---------|------|--------|-----------|------------|---------------|
| `.@` | Local | Current NPC | No | ⚡⚡⚡ | Loops, calculations |
| `@` | Temp | Session | Logout | ⚡⚡ | Temp quests |
| `#` | Perm | Char | Yes | ⚡ | Progress |
| `##` | Perm Global | Account | Yes | ⚡ | VIP, account data |
| `$` | Global | Server | Restart | ⚡⚡⚡ | Events |
| `.` | NPC | NPC | @reload | ⚡⚡⚡ | NPC config |

---

## 📚 Lesson Summary

You learned:

✅ **Top-level vs Runtime** - Fundamental difference  
✅ **mes** - Display messages with colors and formatting  
✅ **next** - Divide into pages  
✅ **close/close2/end** - Finish scripts  
✅ **6 variable types** - Each with purpose  
✅ **When to use each scope** - Informed decisions  

### Comprehension Checklist

- [ ] Do I know the difference between top-level and runtime?
- [ ] Do I understand the 5 dialog commands?
- [ ] Do I know the 6 variable scopes?
- [ ] Do I know when to use each variable type?
- [ ] Can I explain persistence vs temporary?

If YES to all → **Next lesson!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** Sprites, Location and Orientation

You'll learn:
- Coordinate system in detail
- How to position NPCs perfectly
- Available sprites and how to choose
- Direction system (0-7)
- Location tricks

**Prepare for:** Mastering visual positioning!

---

**[→ Next Lesson: Sprites and Location](lesson-08-sprites-location.md)**

[← Previous Lesson](lesson-06-first-npc.md) | [Back to Module](README.md)

