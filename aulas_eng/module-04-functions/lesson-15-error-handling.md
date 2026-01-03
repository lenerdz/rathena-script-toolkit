# Lesson 15: Error Handling - Robustness and Reliability

## 🎯 Lesson Objective

Implement robust error handling, create fail-safe systems, develop structured logs, build automatic recovery, prevent crashes, and ensure user experience even in error situations.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-14

---

## 📖 What Are Errors?

**Error** = Unexpected situation that can break the normal script flow!

### Real World Analogy

```
AIRPLANE PILOT:

Without Handling:         With Handling:
═══════════════          ═══════════════

Engine fails              Engine fails
└─ PANIC!                 ├─ DETECT problem
   └─ CRASH!              ├─ ACTIVATE backup engine
                          ├─ ALERT tower
                          ├─ LAND safely
                          └─ LOG incident

Catastrophe               Problem solved!
```

**Error Handling** = Plan B, C, D... for when something goes wrong!

---

## 💡 Error Types

```javascript
//═══════════════════════════════════════════════════════════
// ERROR CATEGORIES
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. INPUT ERRORS
// ══════════════════════════════════════════════════════

User enters invalid value
Value outside expected range
Incorrect data type

// ══════════════════════════════════════════════════════
// 2. STATE ERRORS
// ══════════════════════════════════════════════════════

Operation in invalid state
Prerequisites not met
Insufficient resources

// ══════════════════════════════════════════════════════
// 3. LOGIC ERRORS
// ══════════════════════════════════════════════════════

Division by zero
Array out of bounds
Null/undefined access

// ══════════════════════════════════════════════════════
// 4. SYSTEM ERRORS
// ══════════════════════════════════════════════════════

Variable doesn't exist
Function not found
Invalid command
```

---

## 📊 Error Handling System

```javascript
//═══════════════════════════════════════════════════════════
// ERROR HANDLING FRAMEWORK
//═══════════════════════════════════════════════════════════

-	script	ErrorHandler	-1	{

OnInit:
	// Settings
	$error_log_enabled = 1;
	$error_notify_gm = 1;
	$error_auto_recover = 1;
	
	end;

// ═══════════════════════════════════════════════════════════
// FUNCTION: LOG_ERROR
// ═══════════════════════════════════════════════════════════
function	script	LogError	{
	.@severity$ = getarg(0);  // "INFO", "WARNING", "ERROR", "CRITICAL"
	.@message$ = getarg(1);
	.@location$ = getarg(2);  // NPC/function name
	
	// Timestamp
	.@time$ = "[" + gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
	          gettime(3) + ":" + gettime(2) + ":" + gettime(1) + "]";
	
	// Build log
	.@log$ = .@time$ + " [" + .@severity$ + "] " + .@location$ + ": " + .@message$;
	
	// Player info (if applicable)
	if (getcharid(0) > 0) {
		.@log$ += " (Player: " + strcharinfo(0) + " / AID: " + getcharid(3) + ")";
	}
	
	// Log to console
	debugmes .@log$;
	
	// Save to file (simulated with global variable)
	$error_log$[$error_log_count] = .@log$;
	$error_log_count++;
	
	// Limit log size (last 100)
	if ($error_log_count > 100) {
		deletearray $error_log$[0], 1;
		$error_log_count--;
	}
	
	// Notify GMs if critical
	if ($error_notify_gm && (.@severity$ == "ERROR" || .@severity$ == "CRITICAL")) {
		announce "[ERROR SYSTEM] " + .@message$ + " (" + .@location$ + ")", bc_all, 0xFF0000;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SAFE_DIVIDE (Safe division)
// ═══════════════════════════════════════════════════════════
function	script	SafeDivide	{
	.@numerator = getarg(0);
	.@denominator = getarg(1);
	.@default_value = (getargcount() >= 3) ? getarg(2) : 0;
	
	if (.@denominator == 0) {
		callfunc("LogError", "WARNING", "Division by zero attempted", "SafeDivide");
		return .@default_value;
	}
	
	return .@numerator / .@denominator;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SAFE_ARRAY_GET (Safe array access)
// ═══════════════════════════════════════════════════════════
function	script	SafeArrayGet	{
	// getarg(0) = index
	// getarg(1..N) = array
	// getarg(last) = default value
	
	.@index = getarg(0);
	.@size = getargcount() - 2;  // -2 (index and default)
	.@default = getarg(getargcount() - 1);
	
	if (.@index < 0 || .@index >= .@size) {
		callfunc("LogError", "WARNING", 
			"Array index out of bounds: " + .@index + " (size: " + .@size + ")",
			"SafeArrayGet");
		return .@default;
	}
	
	return getarg(.@index + 1);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: TRY_EXECUTE (Execute with fallback)
// ═══════════════════════════════════════════════════════════
function	script	TryExecute	{
	.@command$ = getarg(0);
	
	// Execute command (simulated)
	// In production, use atcommand or donpcevent
	
	// If fails, return 0
	// If success, return 1
	
	return 1;
}
}

//═══════════════════════════════════════════════════════════
// USAGE EXAMPLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Error Demo	4_M_SAGE_C	{
	
	mes "[Error Demo]";
	mes "Error Handling Demonstration";
	next;
	
L_Menu:
	mes "[Error Demo]";
	mes "Choose a test:";
	next;
	
	switch(select("Division by Zero:Array Out of Bounds:Negative Value:View Logs:Exit")) {
		case 1: callsub(L_TestDivision); break;
		case 2: callsub(L_TestArray); break;
		case 3: callsub(L_TestNegative); break;
		case 4: callsub(L_ViewLogs); break;
		case 5: close;
	}
	
	goto L_Menu;

L_TestDivision:
	// ══════════════════════════════════════════════════════
	// TEST: DIVISION BY ZERO
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "Enter a number to divide 100:";
	next;
	
	input .@divisor;
	
	// WITHOUT handling (DANGEROUS!)
	// .@result = 100 / .@divisor;  // CRASH if .@divisor = 0!
	
	// WITH handling
	.@result = callfunc("SafeDivide", 100, .@divisor, -1);
	
	mes "[Error Demo]";
	
	if (.@result == -1) {
		mes "^FF0000Error: Division by zero!^000000";
		mes " ";
		mes "Default result returned: -1";
	}
	else {
		mes "Result: ^00FF00" + .@result + "^000000";
	}
	
	next;
	return;

L_TestArray:
	// ══════════════════════════════════════════════════════
	// TEST: ARRAY OUT OF BOUNDS
	// ══════════════════════════════════════════════════════
	
	setarray .@items$[0], "Sword", "Shield", "Potion";
	.@size = getarraysize(.@items$);
	
	mes "[Error Demo]";
	mes "Array: Sword, Shield, Potion";
	mes "Size: " + .@size;
	mes " ";
	mes "Enter an index (0-" + (.@size - 1) + "):";
	next;
	
	input .@index;
	
	// WITHOUT handling (DANGEROUS!)
	// .@item$ = .@items$[.@index];  // Can access invalid index!
	
	// WITH handling
	.@item$ = callfunc("SafeArrayGet", .@index,
		.@items$[0], .@items$[1], .@items$[2],
		"(not found)");
	
	mes "[Error Demo]";
	
	if (.@item$ == "(not found)") {
		mes "^FF0000Error: Invalid index!^000000";
		mes " ";
		mes "Index: " + .@index;
		mes "Valid: 0-" + (.@size - 1);
	}
	else {
		mes "Item: ^00FF00" + .@item$ + "^000000";
	}
	
	next;
	return;

L_TestNegative:
	// ══════════════════════════════════════════════════════
	// TEST: NEGATIVE VALUE
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "Enter your age:";
	next;
	
	input .@age;
	
	// Validate
	if (.@age < 0) {
		callfunc("LogError", "WARNING", 
			"Negative age entered: " + .@age,
			"Error Demo");
		
		mes "[Error Demo]";
		mes "^FF0000Error: Age cannot be negative!^000000";
		mes " ";
		mes "Value entered: " + .@age;
		mes "Error was logged.";
		next;
		return;
	}
	
	if (.@age > 150) {
		callfunc("LogError", "INFO",
			"Suspicious age entered: " + .@age,
			"Error Demo");
		
		mes "[Error Demo]";
		mes "^FFD700Warning: Age too high!^000000";
		mes " ";
		mes "Value entered: " + .@age;
		mes "Proceeding anyway...";
		next;
	}
	
	mes "[Error Demo]";
	mes "Age registered: ^00FF00" + .@age + "^000000";
	
	next;
	return;

L_ViewLogs:
	// ══════════════════════════════════════════════════════
	// VIEW ERROR LOGS
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "^FFD700═══ ERROR LOGS ═══^000000";
	mes " ";
	
	if ($error_log_count == 0) {
		mes "No errors logged.";
	}
	else {
		.@start = ($error_log_count > 5) ? ($error_log_count - 5) : 0;
		mes "Last " + ($error_log_count - .@start) + " errors:";
		mes " ";
		
		for (.@i = .@start; .@i < $error_log_count; .@i++) {
			mes "^777777" + $error_log$[.@i] + "^000000";
		}
	}
	
	next;
	return;
}
```

---

## 🎮 Example 1: Safe Transaction System

```javascript
//═══════════════════════════════════════════════════════════
// ATOMIC TRANSACTION (ALL OR NOTHING)
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Safe Transaction	4_M_SAGE_A	{
	
	mes "[Safe Transaction]";
	mes "Safe crafting!";
	mes " ";
	mes "^FFD700Recipe: Sword +5^000000";
	mes " ";
	mes "Materials:";
	mes "  • 10x Iron";
	mes "  • 5x Steel";
	mes "  • 1000z";
	next;
	
	// ══════════════════════════════════════════════════════
	// PHASE 1: VALIDATION (EVERYTHING BEFORE EXECUTING)
	// ══════════════════════════════════════════════════════
	
	.@iron_needed = 10;
	.@steel_needed = 5;
	.@zeny_needed = 1000;
	
	.@errors = 0;
	.@error_msg$ = "";
	
	// Validate Iron
	if (countitem(998) < .@iron_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Insufficient Iron^000000\n";
		.@error_msg$ += "  Required: " + .@iron_needed + "\n";
		.@error_msg$ += "  You have: " + countitem(998) + "\n";
		
		callfunc("LogError", "INFO", 
			"Craft failed: Insufficient Iron (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Iron^000000\n";
	}
	
	// Validate Steel
	if (countitem(999) < .@steel_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Insufficient Steel^000000\n";
		.@error_msg$ += "  Required: " + .@steel_needed + "\n";
		.@error_msg$ += "  You have: " + countitem(999) + "\n";
		
		callfunc("LogError", "INFO",
			"Craft failed: Insufficient Steel (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Steel^000000\n";
	}
	
	// Validate Zeny
	if (Zeny < .@zeny_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Insufficient Zeny^000000\n";
		.@error_msg$ += "  Required: " + .@zeny_needed + "z\n";
		.@error_msg$ += "  You have: " + Zeny + "z\n";
		
		callfunc("LogError", "INFO",
			"Craft failed: Insufficient Zeny (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Zeny^000000\n";
	}
	
	// Validate weight
	if (checkweight(1108, 1) == 0) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Insufficient weight^000000\n";
		
		callfunc("LogError", "INFO",
			"Craft failed: Insufficient weight (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Weight^000000\n";
	}
	
	// ══════════════════════════════════════════════════════
	// SHOW VALIDATION
	// ══════════════════════════════════════════════════════
	
	mes "[Safe Transaction]";
	mes "^FFD700Validation:^000000";
	mes .@error_msg$;
	
	if (.@errors > 0) {
		mes " ";
		mes "^FF0000Craft cannot be performed!^000000";
		mes "Fix the errors above.";
		close;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// PHASE 2: CONFIRMATION
	// ══════════════════════════════════════════════════════
	
	mes "[Safe Transaction]";
	mes "Everything validated!";
	mes " ";
	mes "Confirm craft?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Safe Transaction]";
		mes "Craft cancelled.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// PHASE 3: TRANSACTION (ATOMIC)
	// ══════════════════════════════════════════════════════
	
	// Verify AGAIN before executing
	// (may have changed between validation and confirmation)
	
	if (countitem(998) < .@iron_needed ||
	    countitem(999) < .@steel_needed ||
	    Zeny < .@zeny_needed) {
		
		callfunc("LogError", "ERROR",
			"State changed between validation and execution!",
			"Safe Transaction");
		
		mes "[Safe Transaction]";
		mes "^FF0000Error: State changed!^000000";
		mes " ";
		mes "Your resources changed since validation.";
		mes "Try again.";
		close;
	}
	
	// Execute transaction (ALL OR NOTHING)
	.@success = 1;
	
	// Remove materials
	if (delitem(998, .@iron_needed) == 0) {
		.@success = 0;
		callfunc("LogError", "CRITICAL",
			"Failed to remove Iron!",
			"Safe Transaction");
	}
	
	if (.@success && delitem(999, .@steel_needed) == 0) {
		.@success = 0;
		// ROLLBACK: Return Iron
		getitem 998, .@iron_needed;
		
		callfunc("LogError", "CRITICAL",
			"Failed to remove Steel! Rollback executed.",
			"Safe Transaction");
	}
	
	if (.@success) {
		Zeny -= .@zeny_needed;
	}
	else {
		// Complete rollback already done
		mes "[Safe Transaction]";
		mes "^FF0000Critical error in transaction!^000000";
		mes " ";
		mes "Rollback executed.";
		mes "Your items were returned.";
		close;
	}
	
	// Give reward
	getitem 1108, 1;  // Blade
	
	// ══════════════════════════════════════════════════════
	// SUCCESS!
	// ══════════════════════════════════════════════════════
	
	callfunc("LogError", "INFO",
		"Craft completed successfully: Blade (" + strcharinfo(0) + ")",
		"Safe Transaction");
	
	mes "[Safe Transaction]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  CRAFT COMPLETE!          ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "You received:";
	mes "^FFD700Blade [2]^000000";
	
	specialeffect2 EF_ANGEL;
	
	close;
}
```

---

## 🔢 Example 2: Automatic Recovery

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-RECOVERY SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AutoRecovery	-1	{

OnInit:
	// Recovery system in case of crash/disconnection
	$recovery_enabled = 1;
	
	end;

// ═══════════════════════════════════════════════════════════
// SAVE STATE (CHECKPOINT)
// ═══════════════════════════════════════════════════════════
function	script	SaveCheckpoint	{
	.@location$ = getarg(0);
	.@data$ = getarg(1);
	
	// Save current state
	#checkpoint_time = gettimetick(2);
	#checkpoint_location$ = .@location$;
	#checkpoint_data$ = .@data$;
	
	callfunc("LogError", "INFO",
		"Checkpoint saved: " + .@location$,
		"AutoRecovery");
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// RESTORE STATE
// ═══════════════════════════════════════════════════════════
function	script	RestoreCheckpoint	{
	if (#checkpoint_time == 0) return 0;
	
	.@now = gettimetick(2);
	.@elapsed = .@now - #checkpoint_time;
	
	// If checkpoint is too old (> 1 hour), ignore
	if (.@elapsed > 3600) {
		#checkpoint_time = 0;
		return 0;
	}
	
	callfunc("LogError", "INFO",
		"Checkpoint restored: " + #checkpoint_location$,
		"AutoRecovery");
	
	return 1;
}
}

prontera,160,160,4	script	Recovery Demo	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// CHECK RECOVERY
	// ══════════════════════════════════════════════════════
	
	if (callfunc("RestoreCheckpoint")) {
		mes "[Recovery Demo]";
		mes "^FFD700RECOVERY DETECTED!^000000";
		mes " ";
		mes "It seems you were disconnected";
		mes "during an operation.";
		mes " ";
		mes "Last location:";
		mes "^00FF00" + #checkpoint_location$ + "^000000";
		mes " ";
		mes "Saved data:";
		mes "^00FF00" + #checkpoint_data$ + "^000000";
		next;
		
		mes "[Recovery Demo]";
		mes "Do you want to continue from where you left off?";
		next;
		
		if (select("Yes:No") == 1) {
			mes "[Recovery Demo]";
			mes "^00FF00Recovering state...^000000";
			mes " ";
			mes "You can continue normally!";
			
			// Clear checkpoint
			#checkpoint_time = 0;
			
			close;
		}
		else {
			// Clear checkpoint
			#checkpoint_time = 0;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// NORMAL OPERATION
	// ══════════════════════════════════════════════════════
	
	mes "[Recovery Demo]";
	mes "Start long operation?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	// Save checkpoint
	callfunc("SaveCheckpoint", "Recovery Demo", "Operation started");
	
	mes "[Recovery Demo]";
	mes "Operation in progress...";
	mes " ";
	mes "If you disconnect now,";
	mes "you can continue later!";
	next;
	
	// Simulate operation
	sleep2 2000;
	
	// Clear checkpoint (operation complete)
	#checkpoint_time = 0;
	
	mes "[Recovery Demo]";
	mes "^00FF00Operation complete!^000000";
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Error types** - Input, state, logic, system  
✅ **LogError()** - Structured logging system  
✅ **SafeDivide()** - Prevent division by zero  
✅ **SafeArrayGet()** - Safe array access  
✅ **Prior validation** - Check BEFORE executing  
✅ **Atomic transaction** - All or nothing (with rollback)  
✅ **Checkpoints** - Save state for recovery  
✅ **Clear messages** - Inform what went wrong  

### Mastery Checklist

- [ ] Validate EVERYTHING before executing irreversible actions?
- [ ] Implement rollback for transactions?
- [ ] Log errors in structured way?
- [ ] Error messages are clear and helpful?
- [ ] Handle division by zero?
- [ ] Check array bounds?
- [ ] System has recovery in case of crash?
- [ ] Notify GMs of critical errors?

### Safe Transaction Pattern

```javascript
// ═══════════════════════════════════════════════════════════
// RECOMMENDED PATTERN
// ═══════════════════════════════════════════════════════════

// 1. VALIDATE
if (!ValidateEverything()) {
	// Show errors
	// Return without executing
	return;
}

// 2. CONFIRM
if (!ConfirmWithUser()) {
	return;
}

// 3. RE-VALIDATE (state may have changed)
if (!ValidateAgain()) {
	LogError("State changed!");
	return;
}

// 4. EXECUTE (with rollback on failure)
if (!ExecuteTransaction()) {
	Rollback();
	LogError("Transaction failed!");
	return;
}

// 5. SUCCESS LOG
LogError("INFO", "Transaction complete");
```

### Log Severities

```
INFO     - Normal operations (general logging)
WARNING  - Suspicious but not critical situations
ERROR    - Errors that affect operation but don't crash
CRITICAL - Serious errors that can cause severe problems
```

---

**[→ Next Lesson: Debug and Testing](lesson-16-debug-testes.md)**

[← Previous Lesson](lesson-14-validation.md) | [Back to Module](README.md)
