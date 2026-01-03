# Lesson 19: Debugging and Testing - Finding and Fixing Bugs

## 🎯 Lesson Objective

Master debugging techniques, create robust logging systems, implement automated tests, use diagnostic tools, identify and fix bugs quickly, and develop preventive error development practices.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-18

---

## 📖 What Is Debugging?

**Debugging** = Finding and ELIMINATING bugs (errors) in code!

### Real World Analogy

```
DEVELOPMENT:

WITHOUT DEBUGGING:       WITH DEBUGGING:
══════════════           ══════════════

"Doesn't work!"          1. Identify problem
*frustration*            2. Isolate cause
*tries randomly*         3. Reproduce bug
*more frustration*       4. Fix
                         5. Verify fix
Result: ???              
                         Result: ✓ WORKS!
```

---

## 💡 Debugging Techniques

### 1. Print Debugging (dispbottom/announce)

```javascript
prontera,150,150,4	script	Debug Demo	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// DEBUG WITH dispbottom
	// ══════════════════════════════════════════════════════
	
	.@value = 100;
	dispbottom "DEBUG: .@value = " + .@value;  // ← Show to player
	
	.@value *= 2;
	dispbottom "DEBUG: After multiply = " + .@value;
	
	// ══════════════════════════════════════════════════════
	// DEBUG WITH announce
	// ══════════════════════════════════════════════════════
	
	announce "DEBUG: Checkpoint 1 reached!", bc_self;  // ← Only to you
	
	// ══════════════════════════════════════════════════════
	// CONDITIONAL DEBUG
	// ══════════════════════════════════════════════════════
	
	if ($debug_mode) {
		announce "DEBUG: System in debug mode!", bc_all;
	}
	
	close;
}
```

### 2. Complete Log System

```javascript
//═══════════════════════════════════════════════════════════
// PROFESSIONAL LOG SYSTEM
//═══════════════════════════════════════════════════════════

function	script	Log	{
	.@level$ = getarg(0);   // "DEBUG", "INFO", "WARN", "ERROR"
	.@system$ = getarg(1);  // "Quest", "Shop", "Combat"
	.@msg$ = getarg(2);     // Message
	
	// ══════════════════════════════════════════════════════
	// TIMESTAMP
	// ══════════════════════════════════════════════════════
	
	.@year = gettime(7);
	.@month = gettime(6);
	.@day = gettime(5);
	.@hour = gettime(3);
	.@min = gettime(2);
	.@sec = gettime(1);
	
	// Format: YYYY-MM-DD HH:MM:SS
	.@timestamp$ = .@year + "-" +
	               ((.@month < 10) ? "0" : "") + .@month + "-" +
	               ((.@day < 10) ? "0" : "") + .@day + " " +
	               ((.@hour < 10) ? "0" : "") + .@hour + ":" +
	               ((.@min < 10) ? "0" : "") + .@min + ":" +
	               ((.@sec < 10) ? "0" : "") + .@sec;
	
	// ══════════════════════════════════════════════════════
	// FORMAT LOG
	// ══════════════════════════════════════════════════════
	
	.@player$ = strcharinfo(0);
	.@map$ = strcharinfo(3);
	
	.@log$ = "[" + .@timestamp$ + "] [" + .@level$ + "] [" + .@system$ + "] " +
	         .@player$ + " @ " + .@map$ + ": " + .@msg$;
	
	// ══════════════════════════════════════════════════════
	// SAVE LOG
	// ══════════════════════════════════════════════════════
	
	logmes .@log$;  // Save to npc_log.log
	
	// ══════════════════════════════════════════════════════
	// SHOW IN GAME (IF DEBUG ACTIVE)
	// ══════════════════════════════════════════════════════
	
	if ($debug_mode || .@level$ == "ERROR") {
		// Colors by level
		if (.@level$ == "DEBUG") .@color$ = "^999999";
		else if (.@level$ == "INFO") .@color$ = "^00FF00";
		else if (.@level$ == "WARN") .@color$ = "^FFD700";
		else if (.@level$ == "ERROR") .@color$ = "^FF0000";
		
		dispbottom .@color$ + "[" + .@level$ + "] " + .@msg$ + "^000000";
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// LOG SYSTEM USAGE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Logger Demo	4_M_SAGE_A	{
	
	callfunc("Log", "INFO", "Quest", "Player started conversation");
	
	mes "[Logger Demo]";
	mes "Want to start quest?";
	next;
	
	if (select("Yes:No") == 2) {
		callfunc("Log", "INFO", "Quest", "Player refused quest");
		close;
	}
	
	// Validations with log
	if (BaseLevel < 50) {
		callfunc("Log", "WARN", "Quest", "Insufficient level (Level: " + BaseLevel + ")");
		
		mes "[Logger Demo]";
		mes "^FF0000Insufficient level!^000000";
		close;
	}
	
	if (countitem(501) < 10) {
		callfunc("Log", "ERROR", "Quest", "Insufficient item (Has: " + countitem(501) + ", Needs: 10)");
		
		mes "[Logger Demo]";
		mes "^FF0000You need 10 Red Potions!^000000";
		close;
	}
	
	// Success
	delitem 501, 10;
	Zeny += 10000;
	
	callfunc("Log", "INFO", "Quest", "Quest complete! Reward: 10000z");
	
	mes "[Logger Demo]";
	mes "^00FF00Quest complete!^000000";
	
	close;
}
```

**Generated Log Example:**

```
[2025-12-27 15:30:45] [INFO] [Quest] PlayerName @ prontera: Player started conversation
[2025-12-27 15:30:48] [WARN] [Quest] PlayerName @ prontera: Insufficient level (Level: 35)
[2025-12-27 15:31:05] [ERROR] [Quest] OtherPlayer @ prontera: Insufficient item (Has: 5, Needs: 10)
[2025-12-27 15:32:10] [INFO] [Quest] PlayerName @ prontera: Quest complete! Reward: 10000z
```

---

## 🎮 Example: Assert System

```javascript
//═══════════════════════════════════════════════════════════
// ASSERTION SYSTEM (CHECKS)
//═══════════════════════════════════════════════════════════

function	script	Assert	{
	.@condition = getarg(0);
	.@msg$ = getarg(1);
	
	if (!.@condition) {
		// ASSERTION FAILED!
		.@stack$ = "Assert Failed: " + .@msg$;
		
		// Log
		callfunc("Log", "ERROR", "Assert", .@stack$);
		
		// Warn player
		mes "^FF0000═══ ASSERTION ERROR ═══^000000";
		mes .@msg$;
		mes " ";
		mes "Contact a GM!";
		
		// Warn GMs
		announce "ASSERTION FAILED: " + .@msg$, bc_all;
		
		close;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Assert Demo	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// CHECKS WITH ASSERT
	// ══════════════════════════════════════════════════════
	
	.@item_id = 501;
	.@quantity = 10;
	
	// Assert: quantity must be > 0
	callfunc("Assert", .@quantity > 0, "Quantity must be positive!");
	
	// Assert: item must exist
	.@name$ = getitemname(.@item_id);
	callfunc("Assert", .@name$ != "", "Item ID " + .@item_id + " doesn't exist!");
	
	// Assert: player has inventory space
	callfunc("Assert", checkweight(.@item_id, .@quantity), "Inventory full!");
	
	// If reached here, all assertions passed!
	getitem .@item_id, .@quantity;
	
	mes "[Assert Demo]";
	mes "^00FF00Item delivered successfully!^000000";
	
	close;
}
```

---

## 🔢 Example: Automated Testing System

```javascript
//═══════════════════════════════════════════════════════════
// TESTING FRAMEWORK
//═══════════════════════════════════════════════════════════

function	script	TestEqual	{
	.@expected = getarg(0);
	.@got = getarg(1);
	.@test_name$ = getarg(2);
	
	if (.@expected == .@got) {
		$tests_passed++;
		dispbottom "^00FF00✓ PASS:^000000 " + .@test_name$;
		return 1;
	}
	else {
		$tests_failed++;
		dispbottom "^FF0000✗ FAIL:^000000 " + .@test_name$;
		dispbottom "  Expected: " + .@expected + ", Got: " + .@got;
		return 0;
	}
}

function	script	TestTrue	{
	.@condition = getarg(0);
	.@test_name$ = getarg(1);
	
	if (.@condition) {
		$tests_passed++;
		dispbottom "^00FF00✓ PASS:^000000 " + .@test_name$;
		return 1;
	}
	else {
		$tests_failed++;
		dispbottom "^FF0000✗ FAIL:^000000 " + .@test_name$;
		return 0;
	}
}

//═══════════════════════════════════════════════════════════
// TESTS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Test Runner	4_M_SAGE_C	{
	
	mes "[Test Runner]";
	mes "Running tests...";
	next;
	
	$tests_passed = 0;
	$tests_failed = 0;
	
	// ══════════════════════════════════════════════════════
	// MATH TESTS
	// ══════════════════════════════════════════════════════
	
	callfunc("TestEqual", 5, 2 + 3, "Addition 2 + 3");
	callfunc("TestEqual", 10, 5 * 2, "Multiplication 5 * 2");
	callfunc("TestEqual", 3, 9 / 3, "Division 9 / 3");
	callfunc("TestEqual", 1, 10 % 3, "Modulo 10 % 3");
	
	// ══════════════════════════════════════════════════════
	// STRING TESTS
	// ══════════════════════════════════════════════════════
	
	.@str$ = "Hello";
	callfunc("TestEqual", 5, getstrlen(.@str$), "Length of 'Hello'");
	callfunc("TestEqual", "H", charat(.@str$, 0), "First char of 'Hello'");
	
	// ══════════════════════════════════════════════════════
	// LOGIC TESTS
	// ══════════════════════════════════════════════════════
	
	callfunc("TestTrue", 1 && 1, "AND true");
	callfunc("TestTrue", !(0 && 1), "AND false");
	callfunc("TestTrue", 1 || 0, "OR true");
	
	// ══════════════════════════════════════════════════════
	// ARRAY TESTS
	// ══════════════════════════════════════════════════════
	
	setarray .@arr[0], 10, 20, 30;
	callfunc("TestEqual", 3, getarraysize(.@arr), "Array size");
	callfunc("TestEqual", 10, .@arr[0], "Array[0]");
	callfunc("TestEqual", 30, .@arr[2], "Array[2]");
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	.@total = $tests_passed + $tests_failed;
	.@rate = ($tests_passed * 100) / .@total;
	
	mes "[Test Runner]";
	mes "^FFD700═══ TEST RESULTS ═══^000000";
	mes " ";
	mes "^00FF00Passed:^000000 " + $tests_passed;
	mes "^FF0000Failed:^000000 " + $tests_failed;
	mes "^FFD700Total:^000000 " + .@total;
	mes " ";
	mes "Success rate: " + .@rate + "%";
	mes " ";
	
	if ($tests_failed == 0) {
		emotion e_no1;
		mes "^00FF00✓ ALL TESTS PASSED!^000000";
	}
	else {
		emotion e_sob;
		mes "^FF0000✗ SOME TESTS FAILED!^000000";
	}
	
	close;
}
```

**Test Output:**

```
✓ PASS: Addition 2 + 3
✓ PASS: Multiplication 5 * 2
✓ PASS: Division 9 / 3
✓ PASS: Modulo 10 % 3
✓ PASS: Length of 'Hello'
✓ PASS: First char of 'Hello'
✓ PASS: AND true
✓ PASS: AND false
✓ PASS: OR true
✓ PASS: Array size
✓ PASS: Array[0]
✓ PASS: Array[2]

═══ TEST RESULTS ═══

Passed: 12
Failed: 0
Total: 12

Success rate: 100%

✓ ALL TESTS PASSED!
```

---

## 🎯 Diagnostic Techniques

### 1. Variable Watchdog

```javascript
// Monitor variable changes
prontera,155,155,4	script	Watchdog	4_M_SAGE_A	{
	
	.@old = #my_var;
	
	// ... code that might modify #my_var ...
	
	#my_var = 100;
	
	if (#my_var != .@old) {
		callfunc("Log", "DEBUG", "Watchdog", 
			"#my_var changed from " + .@old + " to " + #my_var);
	}
	
	close;
}
```

### 2. Checkpoint System

```javascript
prontera,160,160,4	script	Checkpoint	4_M_SAGE_B	{
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 1");
	
	// Code 1
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 2");
	
	// Code 2
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 3");
	
	// If log stops at Checkpoint 2, problem is in Code 2!
	
	close;
}
```

### 3. Manual Stack Trace

```javascript
function	script	MyFunction	{
	callfunc("Log", "DEBUG", "Stack", "Entered MyFunction");
	
	// ... code ...
	
	callsub(L_Subroutine);
	
	callfunc("Log", "DEBUG", "Stack", "Exited MyFunction");
	return;

L_Subroutine:
	callfunc("Log", "DEBUG", "Stack", "  Entered L_Subroutine");
	
	// ... code ...
	
	callfunc("Log", "DEBUG", "Stack", "  Exited L_Subroutine");
	return;
}
```

---

## 📚 Common Bugs and Solutions

### 1. Undefined Variable

```javascript
// ❌ PROBLEM
mes "Value: " + .@undefined;  // Shows 0 or empty!

// ✅ SOLUTION: Always initialize
.@value = 0;
mes "Value: " + .@value;
```

### 2. Array Out of Bounds

```javascript
// ❌ PROBLEM
setarray .@arr[0], 10, 20, 30;
mes .@arr[5];  // Index doesn't exist!

// ✅ SOLUTION: Check size
.@size = getarraysize(.@arr);
if (.@index < .@size) {
	mes .@arr[.@index];
}
```

### 3. Infinite Loop

```javascript
// ❌ PROBLEM
.@i = 0;
while (.@i < 10) {
	mes "Loop";
	// Forgot to increment .@i!
}

// ✅ SOLUTION: Always increment
.@i = 0;
while (.@i < 10) {
	mes "Loop " + .@i;
	.@i++;  // ← CRITICAL!
}
```

### 4. Variable Scope

```javascript
// ❌ PROBLEM
callsub(L_Calc);
mes .@result;  // EMPTY! Local variable died

L_Calc:
	.@result = 100;
	return;

// ✅ SOLUTION: Use appropriate variable
callsub(L_Calc);
mes @result;  // OK! Temporary variable

L_Calc:
	@result = 100;
	return;
```

### 5. Division by Zero

```javascript
// ❌ PROBLEM
.@result = 100 / .@divisor;  // If .@divisor = 0, ERROR!

// ✅ SOLUTION: Validate first
if (.@divisor != 0) {
	.@result = 100 / .@divisor;
}
else {
	callfunc("Log", "ERROR", "Math", "Division by zero attempt!");
	.@result = 0;
}
```

---

## 📚 Summary

You learned:

✅ **Print debugging** - dispbottom, announce  
✅ **Log system** - Levels, timestamp, colors  
✅ **Assertions** - Automatic checks  
✅ **Automated tests** - TestEqual, TestTrue  
✅ **Diagnostics** - Watchdog, checkpoint, stack  
✅ **Common bugs** - And how to avoid them  
✅ **Best practices** - Professional logging  
✅ **Debugging mindset** - Systematic approach  

### Mastery Checklist

- [ ] Use logging extensively?
- [ ] Implement tests for critical functions?
- [ ] Always validate user input?
- [ ] Initialize variables correctly?
- [ ] Check array bounds?
- [ ] Handle division by zero?
- [ ] Use assertions for guarantees?
- [ ] Debug systematically (not randomly)?

### Debugging Flow

```
1. REPRODUCE BUG
   └─ Exact steps for error to occur

2. ISOLATE PROBLEM
   └─ Binary search (checkpoint)
   └─ Which part of code fails?

3. IDENTIFY CAUSE
   └─ Add logs
   └─ Inspect variables

4. FORMULATE FIX
   └─ How to fix?
   └─ Are there side effects?

5. IMPLEMENT FIX
   └─ Make minimal change

6. TEST FIX
   └─ Original bug fixed?
   └─ Didn't break something else?

7. PREVENT RECURRENCE
   └─ Add test
   └─ Add assertion
```

### Recommended Log Levels

```
DEBUG:  Detailed information (development)
INFO:   Important normal events
WARN:   Abnormal but recoverable situation
ERROR:  Error that needs attention
FATAL:  System cannot continue
```

---

**[→ Next Lesson: Module Final Project](lesson-20-final-project.md)**

[← Previous Lesson](lesson-18-advanced-strings.md) | [Back to Module](README.md)
