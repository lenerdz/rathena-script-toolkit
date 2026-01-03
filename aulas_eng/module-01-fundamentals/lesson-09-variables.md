# Lesson 09: Variables - Types and Scopes

## 🎯 Objective

Deeply understand rAthena's variable system: types, scopes, persistence and best practices.

**Duration:** 2h | **Level:** Beginner/Intermediate

---

## 📖 Why Do Variables Matter?

Variables are like **boxes** that store information.

### Real World Analogy

```
KITCHEN:                   SCRIPT:
├─ Temporary drawer        ├─ .@variable (local)
├─ Refrigerator (session)  ├─ @variable (temporary)
├─ Permanent cabinet       ├─ #variable (permanent)
└─ Shared pantry           └─ $variable (global)
```

---

## 💡 Variable Types

### 1. Local Variable (.@)

```javascript
.@count = 0;
.@name$ = "Test";
```

**Characteristics:**

```
✓ Exists ONLY in this NPC
✓ Disappears when closing dialog
✓ Fast
✓ Doesn't persist

USE: Temporary calculations, loops
```

**Example:**

```javascript
prontera,150,150,4	script	Counter	1_M_01	{
	.@count = 0;
	
	for (.@i = 1; .@i <= 10; .@i++) {
		.@count += .@i;
	}
	
	mes "Sum 1 to 10: " + .@count;
	close;
}
```

### 2. Temporary Variable (@)

```javascript
@gold_collected = 100;
@quest_step = 1;
```

**Characteristics:**

```
✓ Exists during SESSION
✓ Persists between NPCs
✓ Disappears on logout
✓ Per character

USE: Temporary quests, events
```

**Example:**

```javascript
// NPC 1
prontera,150,150,4	script	QuestStart	1_M_01	{
	@quest_started = 1;
	mes "Quest started!";
	close;
}

// NPC 2 (different)
geffen,120,100,4	script	QuestCheck	1_M_01	{
	if (@quest_started) {
		mes "You already started!";
	} else {
		mes "Go to previous NPC!";
	}
	close;
}
```

### 3. Permanent Variable (#)

```javascript
#tutorial_completed = 1;
#kills_total = 500;
```

**Characteristics:**

```
✓ PERMANENT (doesn't disappear)
✓ Saved in database
✓ Per account
✓ Persists between logouts

USE: Quest progress, achievements
```

**Example:**

```javascript
prontera,150,150,4	script	Tutorial	1_M_01	{
	if (#tutorial_completed) {
		mes "You already did the tutorial!";
		close;
	}
	
	mes "Tutorial...";
	next;
	
	#tutorial_completed = 1;
	mes "Tutorial complete!";
	close;
}
```

### 4. Global Variable ($)

```javascript
$event_active = 1;
$server_uptime = gettimetick(2);
```

**Characteristics:**

```
✓ GLOBAL (entire server)
✓ Shared between players
✓ Doesn't persist (resets on restart)

USE: Server-wide events, rankings
```

**Example:**

```javascript
prontera,150,150,4	script	EventCtrl	HIDDEN_NPC	{
	
OnInit:
	$event_active = 0;
	end;

OnClock1200:  // Noon
	$event_active = 1;
	announce "Event started!", bc_all;
	end;
}

// Any NPC can check
if ($event_active) {
	mes "Event active!";
}
```

### 5. NPC Variable (.)

```javascript
.healer_cost = 500;
.max_uses = 3;
```

**Characteristics:**

```
✓ Belongs to NPC
✓ Shared between all players
✓ Persists

USE: NPC configurations
```

**Example:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
OnInit:
	.cost = 500;  // Healing cost
	end;

	mes "Healing: " + .cost + "z";
	
	if (Zeny < .cost) {
		mes "Insufficient Zeny!";
		close;
	}
	
	Zeny -= .cost;
	percentheal 100, 100;
	close;
}
```

---

## 📊 Scope Comparison

| Prefix | Name | Scope | Persists? | Use |
|---------|------|--------|-----------|-----|
| `.@` | Local | Current NPC | No | Loops, calculations |
| `@` | Temp | Session | Logout | Temporary quests |
| `#` | Permanent | Account | Yes | Progress |
| `##` | Perm Global | Account (all chars) | Yes | Account-wide |
| `$` | Global | Server | Restart | Events |
| `.` | NPC | NPC | Yes | NPC config |

---

## 🔤 Data Types

### Integer (Default)

```javascript
.@number = 100;
.@negative = -50;
```

### String ($ at end)

```javascript
.@name$ = "John";
.@message$ = "Hello, world!";
```

**Concatenation:**

```javascript
.@full$ = "Hello, " + .@name$ + "!";
// Result: "Hello, John!"
```

### Array ([])

```javascript
setarray .@numbers[0], 10, 20, 30;

mes .@numbers[0];  // 10
mes .@numbers[1];  // 20
```

---

## ⚠️ Common Errors

### 1. Confusing Scopes

```javascript
// ✗ WRONG:
.@quest_done = 1;  // Local - disappears!

// ✓ CORRECT (for quest):
#quest_done = 1;  // Permanent
```

### 2. Forgetting $ in Strings

```javascript
// ✗ WRONG:
.@name = "John";  // Type error!

// ✓ CORRECT:
.@name$ = "John";
```

### 3. Using @ for Persistence

```javascript
// ✗ WRONG:
@tutorial_done = 1;  // Lost on logout!

// ✓ CORRECT:
#tutorial_done = 1;  // Saved permanently
```

---

## 📚 Summary

✅ **5 scopes**: .@, @, #, $, .  
✅ **Types**: int, string ($), array ([])  
✅ **Local (.@)**: Temporary, fast  
✅ **Temp (@)**: Session, between NPCs  
✅ **Perm (#)**: Saved in DB  
✅ **Global ($)**: Entire server  
✅ **NPC (.)**: NPC config  

### When to Use Each One?

```
.@  → Loops, calculations inside NPC
@   → Temporary quest (until logout)
#   → Permanent quest, progress
$   → Server-wide events
.   → NPC configurations (price, etc)
```

---

**[→ Next Lesson: Built-in Variables](lesson-10-builtin-variables.md)**

[← Previous Lesson](lesson-08-sprites-location.md) | [Back to Module](README.md)

