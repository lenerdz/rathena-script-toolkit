# Lesson 01: Advanced Guild Storage - Complete Management

## 🎯 Lesson Objective

Completely master the guild storage system, understanding permissions, detailed logs, access control, and advanced management of shared items.

**Estimated Duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Is Guild Storage?

**Guild Storage** is a SHARED warehouse among all guild members.

### Real-World Analogy:

```
PERSONAL SAFE (Normal Storage):
- Only you have the key
- Your private items
- Nobody else accesses

COMPANY SAFE (Guild Storage):
- Multiple employees have access
- Company's shared items
- Needs CONTROL and RECORDS
- Logs of who took what
```

### Why Does Guild Storage Exist?

**Problem without Guild Storage:**
```
Guild with 50 members
    ↓
Wants to share equipment
    ↓
Must trade item by item
    ↓
Doesn't know who has what
    ↓
Total disorganization ❌
```

**With Guild Storage:**
```
Centralized Guild Storage
    ↓
Everyone deposits/withdraws
    ↓
Permission system
    ↓
Automatic logs
    ↓
Organization and control ✅
```

---

## 💡 Differences: Normal Storage vs Guild Storage

### Personal Storage

```javascript
// Open personal storage
openstorage();

Characteristics:
- 600 slots (default)
- Only you access
- No permissions needed
- No logs
- Instant
```

### Guild Storage

```javascript
// Open guild storage
guildopenstorage();

Characteristics:
- 600 SHARED slots
- All members access
- NEEDS permissions
- Logs recommended
- Access control
```

### Visual Comparison:

```
PERSONAL STORAGE:
Player A → Storage A (600 slots)
Player B → Storage B (600 slots)
Player C → Storage C (600 slots)

Total: 1800 individual slots

GUILD STORAGE:
Player A ─┐
Player B ─┼→ Guild Storage (600 SHARED slots)
Player C ─┘

Total: 600 slots for EVERYONE
```

---

## 🔍 Guild Permission System

### How It Works?

Each guild has **positions** (ranks) and each position has **permissions**.

### Position Structure:

```
Guild Master (Position 0)
    ↓ Can do everything
Vice Master (Position 1)
    ↓ Almost everything
Officer (Position 2)
    ↓ Some things
Member (Position 3+)
    ↓ Basic
```

### Binary Permissions:

rAthena uses **bits** for permissions:

```javascript
0x01 = Guild Master
0x02 = Use Guild Storage
0x04 = Expel members
0x08 = Adjust positions
0x10 = Summon members
// etc...
```

### Check Permissions:

```javascript
// Check if player has specific permission
guild_has_permission(guild_id, permission)

// Returns:
// 1 = Has permission
// 0 = Doesn't have
```

---

## 🎨 Basic Guild Storage NPC (Educational)

Let's create an NPC step by step, explaining EACH line:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD STORAGE NPC - BASIC VERSION
// Each step explained in detail
//═══════════════════════════════════════════════════════════

prontera,150,190,4	script	Guild Storage	4_M_MANAGER	{
	
	// ────────────────────────────────────
	// STEP 1: CHECK IF IN GUILD
	// ────────────────────────────────────
	
	// getcharid(2) returns player's guild ID
	// If returns 0 = not in guild
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		// Player is NOT in guild
		mes "[Storage Manager]";
		mes "Sorry, you need to be";
		mes "in a ^FF0000guild^000000 to use";
		mes "guild storage!";
		close;
	}
	
	// If reached here, player HAS guild
	
	// ────────────────────────────────────
	// STEP 2: SHOW INFORMATION
	// ────────────────────────────────────
	
	mes "[Storage Manager]";
	mes "Welcome to Guild Storage!";
	mes " ";
	
	// getguildname() gets guild name
	mes "Guild: ^0000FF" + getguildname(.@guild_id) + "^000000";
	next;
	
	// ────────────────────────────────────
	// STEP 3: CHECK PERMISSION
	// ────────────────────────────────────
	
	// guild_has_permission checks if player can use storage
	// 0x02 = Permission to use guild storage
	if (!guild_has_permission(.@guild_id, 0x02)) {
		// Player does NOT have permission!
		mes "[Storage Manager]";
		mes "^FF0000You don't have permission^000000";
		mes "to use guild storage!";
		mes " ";
		mes "Talk to your ^0000FFGuild Master^000000";
		mes "to get permission.";
		close;
	}
	
	// If reached here, HAS permission!
	
	// ────────────────────────────────────
	// STEP 4: OPEN GUILD STORAGE
	// ────────────────────────────────────
	
	mes "[Storage Manager]";
	mes "Opening guild storage...";
	mes " ";
	mes "^FFD700Remember:^000000";
	mes "- Items are SHARED";
	mes "- Don't take without notifying guild";
	mes "- Organize items";
	close2;
	
	// guildopenstorage() opens storage
	// Returns: 1 = success, 0 = error
	if (guildopenstorage() == 0) {
		// Error opening!
		dispbottom "Error opening guild storage!";
		dispbottom "Try again or contact a GM.";
	}
	
	end;
}
```

### Why Each Check?

**1. Check Guild:**
- Prevents server error
- Clear message for player

**2. Show Info:**
- Player knows which guild
- Visual confirmation

**3. Check Permission:**
- Guild security
- Only authorized access

**4. Open Storage:**
- Check error
- Feedback to player

---

## 🔥 Advanced System: Guild Storage with Complete Logs

Now let's create a PROFESSIONAL system with detailed logs:

### Why Are Logs Important?

```
WITHOUT LOGS:
Items disappear from storage
    ↓
"Who took my 100 White Potions?"
    ↓
Nobody knows
    ↓
Distrust in guild ❌

WITH LOGS:
System records everything
    ↓
"Logs: Player X took 100 White Potions on 12/27/2025 3:30 PM"
    ↓
Transparency
    ↓
Trust in guild ✅
```

### SQL Structure for Logs:

```sql
-- Create log table in MySQL
CREATE TABLE IF NOT EXISTS `guild_storage_log` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `guild_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `action` VARCHAR(20) NOT NULL,
  `item_id` INT DEFAULT 0,
  `item_name` VARCHAR(50) DEFAULT '',
  `amount` INT DEFAULT 0,
  `timestamp` INT NOT NULL,
  INDEX `idx_guild` (`guild_id`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;
```

**Field Explanation:**
- `id`: Unique log identifier
- `guild_id`: Which guild
- `char_id`: Character ID
- `char_name`: Name (for easy reading)
- `action`: What was done (OPEN, DEPOSIT, WITHDRAW)
- `item_id`: Item ID (if applicable)
- `item_name`: Item name (readable)
- `amount`: Quantity
- `timestamp`: When it happened

### Complete NPC with Logs:

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED GUILD STORAGE WITH LOGS
//═══════════════════════════════════════════════════════════

prontera,155,190,4	script	Advanced Guild Storage	4_M_MANAGER	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Advanced Storage]";
		mes "Guild members only!";
		close;
	}
	
	// ────────────────────────────────────
	// MAIN MENU
	// ────────────────────────────────────
	
	mes "[Advanced Storage]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	mes "What would you like to do?";
	next;
	
	switch (select("Open Storage:View Recent Logs:View My Actions:View Statistics:Cancel")) {
		case 1: goto L_OpenStorage;
		case 2: goto L_ViewLogs;
		case 3: goto L_MyActions;
		case 4: goto L_Statistics;
		case 5: close;
	}

// ════════════════════════════════════════════════════════
// OPTION 1: OPEN STORAGE
// ════════════════════════════════════════════════════════

L_OpenStorage:
	// Check permission
	if (!guild_has_permission(.@guild_id, 0x02)) {
		mes "[Advanced Storage]";
		mes "^FF0000No permission!^000000";
		mes " ";
		mes "You need permission";
		mes "to use guild storage.";
		close;
	}
	
	mes "[Advanced Storage]";
	mes "Opening guild storage...";
	mes " ";
	mes "^FFD700Warnings:^000000";
	mes "• Your actions will be logged";
	mes "• Don't take items without notifying";
	mes "• Organize after using";
	close2;
	
	// ────────────────────────────────────
	// LOG ACCESS
	// ────────────────────────────────────
	
	// Build SQL query
	.@query$ = "INSERT INTO guild_storage_log " +
	            "(guild_id, char_id, char_name, action, timestamp) " +
	            "VALUES (" +
	            .@guild_id + ", " +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            "'OPEN', " +
	            gettimetick(2) + ")";
	
	// Execute query
	query_sql(.@query$);
	
	// Open storage
	if (guildopenstorage() == 0) {
		dispbottom "Error opening storage!";
	}
	
	end;

// ════════════════════════════════════════════════════════
// OPTION 2: VIEW RECENT LOGS
// ════════════════════════════════════════════════════════

L_ViewLogs:
	mes "[Recent Logs]";
	mes "Last 15 accesses:";
	mes "════════════════════";
	mes " ";
	
	// SQL query to get recent logs
	.@query$ = "SELECT char_name, action, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_storage_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 15";
	
	// Execute query
	.@rows = query_sql(.@query$, .@names$, .@actions$, .@times$);
	
	if (.@rows == 0) {
		mes "^FF0000No logs yet!^000000";
		mes " ";
		mes "Logs will appear here when";
		mes "members access storage.";
		close;
	}
	
	// Display logs
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Format action
		switch (.@actions$[.@i]) {
			case "OPEN":
				.@action_text$ = "^0000FFOpened^000000";
				break;
			case "DEPOSIT":
				.@action_text$ = "^00FF00Deposited^000000";
				break;
			case "WITHDRAW":
				.@action_text$ = "^FF0000Withdrew^000000";
				break;
			default:
				.@action_text$ = .@actions$[.@i];
		}
		
		mes "• " + .@names$[.@i] + " - " + .@action_text$;
		mes "  " + .@times$[.@i];
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "[Recent Logs]";
	mes "These are the last 15 accesses.";
	mes " ";
	mes "For complete logs,";
	mes "talk to the Guild Master.";
	close;

// ════════════════════════════════════════════════════════
// OPTION 3: VIEW MY ACTIONS
// ════════════════════════════════════════════════════════

L_MyActions:
	mes "[My Actions]";
	mes "Your last 10 accesses:";
	mes "════════════════════";
	mes " ";
	
	// Query only this player's actions
	.@query$ = "SELECT action, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_storage_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "AND char_id = " + getcharid(0) + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@actions$, .@times$);
	
	if (.@rows == 0) {
		mes "You haven't accessed";
		mes "guild storage yet!";
		close;
	}
	
	// Display
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes "• " + .@actions$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "[My Actions]";
	mes "Total accesses: ^0000FF" + .@rows + "^000000";
	close;

// ════════════════════════════════════════════════════════
// OPTION 4: VIEW STATISTICS
// ════════════════════════════════════════════════════════

L_Statistics:
	mes "[Statistics]";
	mes "Guild: " + getguildname(.@guild_id);
	mes "════════════════════";
	mes " ";
	
	// Total accesses
	.@query1$ = "SELECT COUNT(*) FROM guild_storage_log WHERE guild_id = " + .@guild_id;
	query_sql(.@query1$, .@total_access);
	
	mes "Total accesses: ^0000FF" + .@total_access + "^000000";
	
	// Most active member
	.@query2$ = "SELECT char_name, COUNT(*) as count " +
	             "FROM guild_storage_log " +
	             "WHERE guild_id = " + .@guild_id + " " +
	             "GROUP BY char_name " +
	             "ORDER BY count DESC " +
	             "LIMIT 1";
	
	if (query_sql(.@query2$, .@top_name$, .@top_count) > 0) {
		mes "Most active member: ^FFD700" + .@top_name$ + "^000000";
		mes "  (" + .@top_count + " accesses)";
	}
	
	// Accesses today
	.@query3$ = "SELECT COUNT(*) " +
	             "FROM guild_storage_log " +
	             "WHERE guild_id = " + .@guild_id + " " +
	             "AND timestamp >= UNIX_TIMESTAMP(CURDATE())";
	
	query_sql(.@query3$, .@today_count);
	
	mes "Accesses today: ^00FF00" + .@today_count + "^000000";
	
	close;
}
```

---

## ⚠️ Common Problems and Solutions

### Problem 1: "Error opening storage"

**Cause:** Player doesn't have permission OR guild doesn't have active storage.

**Solution:**
```javascript
// Check BEFORE trying to open
if (!guild_has_permission(.@guild_id, 0x02)) {
	mes "No permission!";
	close;
}

// Try to open and check return
if (guildopenstorage() == 0) {
	// Failed!
	mes "Error! Contact a GM.";
}
```

### Problem 2: Logs not saving

**Cause:** Table doesn't exist OR query with error.

**Solution:**
```javascript
// Always use escape_sql for names
.@name$ = escape_sql(strcharinfo(0));

// Check if query worked
if (!query_sql(.@query$)) {
	debugmes "SQL query error!";
	debugmes .@query$;
}
```

---

## 📚 Lesson Summary

You learned:

✅ What guild storage is and why it exists  
✅ Differences between personal and guild storage  
✅ Permission system (guild_has_permission)  
✅ How to open guild storage (guildopenstorage)  
✅ Create basic NPC with checks  
✅ Advanced system with SQL logs  
✅ Automatically log accesses  
✅ Query logs and statistics  
✅ Solve common problems  

---

## 🔜 Next Lesson

Next lesson: **Guild Skills and Buffs** - guild abilities and member benefits!

---

**[→ Next Lesson: Guild Skills and Buffs](lesson-02-guild-skills.md)**

[← Back to Module](README.md)
