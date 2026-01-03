# Lesson 16: Debug and Testing - Finding and Fixing Bugs

## 🎯 Lesson Objective

Master debugging techniques, create automated tests, implement assertion system, develop diagnostic tools, build test suites, and ensure code quality.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-15

---

## 📖 What Is Debug?

**Debug** = Process of finding and fixing bugs (errors) in code!

### Real World Analogy

```
DOCTOR INVESTIGATING DISEASE:

Without Debug:            With Debug:
══════════               ══════════

"You're sick"            1. SYMPTOMS (what hurts?)
└─ Random medicine       2. EXAMS (tests)
   └─ Doesn't work       3. DIAGNOSIS (cause)
      └─ Gives up        4. TREATMENT (fix)
                         5. VERIFY cure

Shot in the dark         Scientific methodology!
```

**Debug** = Detective investigating a crime in code!

---

## 💡 Debug Techniques

```javascript
//═══════════════════════════════════════════════════════════
// DEBUG TECHNIQUES
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. PRINT DEBUGGING (debugmes)
// ══════════════════════════════════════════════════════

debugmes "Value of .@x: " + .@x;
debugmes "Got here!";

// ══════════════════════════════════════════════════════
// 2. VISUAL MESSAGES (mes)
// ══════════════════════════════════════════════════════

mes "[DEBUG] .@x = " + .@x;
mes "[DEBUG] State: " + .@state$;

// ══════════════════════════════════════════════════════
// 3. DISPMES (floating message)
// ══════════════════════════════════════════════════════

dispbottom "DEBUG: Value = " + .@value;

// ══════════════════════════════════════════════════════
// 4. ASSERTIONS (check conditions)
// ══════════════════════════════════════════════════════

if (.@value < 0) {
	debugmes "ERROR: Negative value detected!";
	end;
}

// ══════════════════════════════════════════════════════
// 5. SIMULATED BREAKPOINTS (pause execution)
// ══════════════════════════════════════════════════════

mes "BREAKPOINT: Check variables";
mes ".@x = " + .@x;
mes ".@y = " + .@y;
next;  // Pause here
```

---

## 📊 Assertion System

```javascript
//═══════════════════════════════════════════════════════════
// ASSERTION LIBRARY
//═══════════════════════════════════════════════════════════

-	script	AssertLib	-1	{

// ═══════════════════════════════════════════════════════════
// FUNCTION: ASSERT (Check condition)
// ═══════════════════════════════════════════════════════════
function	script	Assert	{
	.@condition = getarg(0);
	.@message$ = getarg(1);
	
	if (!.@condition) {
		debugmes "╔═══════════════════════════════════════╗";
		debugmes "║ ASSERTION FAILED!                     ║";
		debugmes "╚═══════════════════════════════════════╝";
		debugmes "Message: " + .@message$;
		debugmes "Location: " + getarg(2, "Unknown");
		debugmes "Player: " + strcharinfo(0);
		debugmes "═══════════════════════════════════════";
		
		// Show to player (if in debug mode)
		if ($debug_mode) {
			mes "^FF0000[ASSERT FAILED]^000000";
			mes .@message$;
			next;
		}
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ASSERT_EQUALS
// ═══════════════════════════════════════════════════════════
function	script	AssertEquals	{
	.@expected = getarg(0);
	.@actual = getarg(1);
	.@message$ = getarg(2);
	
	if (.@expected != .@actual) {
		debugmes "ASSERT EQUALS FAILED!";
		debugmes "Message: " + .@message$;
		debugmes "Expected: " + .@expected;
		debugmes "Actual: " + .@actual;
		debugmes "Difference: " + (.@actual - .@expected);
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ASSERT_TRUE / ASSERT_FALSE
// ═══════════════════════════════════════════════════════════
function	script	AssertTrue	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value == 1, .@message$);
}

function	script	AssertFalse	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value == 0, .@message$);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ASSERT_RANGE
// ═══════════════════════════════════════════════════════════
function	script	AssertRange	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	.@message$ = getarg(3);
	
	if (.@value < .@min || .@value > .@max) {
		debugmes "ASSERT RANGE FAILED!";
		debugmes "Message: " + .@message$;
		debugmes "Value: " + .@value;
		debugmes "Expected range: " + .@min + "-" + .@max;
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ASSERT_NOT_NULL
// ═══════════════════════════════════════════════════════════
function	script	AssertNotNull	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value != 0, .@message$ + " (NULL detected)");
}
}

//═══════════════════════════════════════════════════════════
// USAGE EXAMPLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Assert Demo	4_M_SAGE_C	{
	
	mes "[Assert Demo]";
	mes "Assertion System!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TEST 1: BASIC ASSERT
	// ══════════════════════════════════════════════════════
	
	.@x = 10;
	
	callfunc("Assert", .@x > 0, "X must be positive", "Assert Demo");
	
	mes "[Assert Demo]";
	mes "✓ Assert 1 passed!";
	mes "(.@x > 0)";
	next;
	
	// ══════════════════════════════════════════════════════
	// TEST 2: ASSERT EQUALS
	// ══════════════════════════════════════════════════════
	
	.@expected = 100;
	.@actual = 50 + 50;
	
	if (callfunc("AssertEquals", .@expected, .@actual, "50 + 50 must be 100")) {
		mes "[Assert Demo]";
		mes "✓ Assert 2 passed!";
		mes "(50 + 50 == 100)";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// TEST 3: ASSERT RANGE
	// ══════════════════════════════════════════════════════
	
	.@level = BaseLevel;
	
	if (callfunc("AssertRange", .@level, 1, 200, "Level must be between 1-200")) {
		mes "[Assert Demo]";
		mes "✓ Assert 3 passed!";
		mes "(Level is in valid range)";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// TEST 4: ASSERT FAIL (intentional)
	// ══════════════════════════════════════════════════════
	
	.@impossible = 1 + 1;
	
	if (!callfunc("AssertEquals", 3, .@impossible, "1 + 1 must be 3 (FAIL TEST)")) {
		mes "[Assert Demo]";
		mes "^FF0000✗ Assert 4 failed!^000000";
		mes "(As expected - failure test)";
		mes " ";
		mes "Check console for details.";
		next;
	}
	
	mes "[Assert Demo]";
	mes "Tests complete!";
	
	close;
}
```

---

## 🎮 Example 1: Test Suite

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE TEST SUITE
//═══════════════════════════════════════════════════════════

-	script	TestSuite	-1	{

OnInit:
	$test_total = 0;
	$test_passed = 0;
	$test_failed = 0;
	
	end;

// ═══════════════════════════════════════════════════════════
// FUNCTION: RUN_TEST
// ═══════════════════════════════════════════════════════════
function	script	RunTest	{
	.@test_name$ = getarg(0);
	.@condition = getarg(1);
	
	$test_total++;
	
	if (.@condition) {
		$test_passed++;
		debugmes "[✓] " + .@test_name$;
		return 1;
	}
	else {
		$test_failed++;
		debugmes "[✗] " + .@test_name$ + " FAILED!";
		return 0;
	}
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PRINT_REPORT
// ═══════════════════════════════════════════════════════════
function	script	PrintTestReport	{
	debugmes "═══════════════════════════════════════";
	debugmes "TEST REPORT";
	debugmes "═══════════════════════════════════════";
	debugmes "Total: " + $test_total;
	debugmes "Passed: " + $test_passed;
	debugmes "Failed: " + $test_failed;
	
	.@success_rate = ($test_total > 0) ? (($test_passed * 100) / $test_total) : 0;
	debugmes "Success Rate: " + .@success_rate + "%";
	debugmes "═══════════════════════════════════════";
	
	return (.@success_rate >= 100) ? 1 : 0;
}
}

prontera,155,155,4	script	Run Tests	4_M_SAGE_A	{
	
	mes "[Run Tests]";
	mes "Execute test suite?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	// Reset counters
	$test_total = 0;
	$test_passed = 0;
	$test_failed = 0;
	
	mes "[Run Tests]";
	mes "Running tests...";
	mes " ";
	
	// ══════════════════════════════════════════════════════
	// SUITE 1: MATHEMATICAL TESTS
	// ══════════════════════════════════════════════════════
	
	debugmes "=== MATHEMATICAL TESTS ===";
	
	// Test 1: Addition
	callfunc("RunTest", "Addition", (2 + 2 == 4));
	
	// Test 2: Subtraction
	callfunc("RunTest", "Subtraction", (10 - 5 == 5));
	
	// Test 3: Multiplication
	callfunc("RunTest", "Multiplication", (3 * 4 == 12));
	
	// Test 4: Division
	callfunc("RunTest", "Division", (20 / 4 == 5));
	
	// Test 5: Modulo
	callfunc("RunTest", "Modulo", (10 % 3 == 1));
	
	// Test 6: Pow
	.@pow_result = callfunc("Pow", 2, 3);
	callfunc("RunTest", "Power (2^3)", (.@pow_result == 8));
	
	// Test 7: Sqrt
	.@sqrt_result = callfunc("Sqrt", 16);
	callfunc("RunTest", "Square Root (√16)", (.@sqrt_result == 4));
	
	// ══════════════════════════════════════════════════════
	// SUITE 2: STRING TESTS
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== STRING TESTS ===";
	
	// Test 8: getstrlen
	.@str$ = "Hello";
	callfunc("RunTest", "String Length", (getstrlen(.@str$) == 5));
	
	// Test 9: substr
	.@sub$ = substr("Ragnarok", 0, 3);
	callfunc("RunTest", "Substring", (strcmp(.@sub$, "Rag") == 0));
	
	// Test 10: strtoupper
	.@upper$ = strtoupper("hello");
	callfunc("RunTest", "ToUpper", (strcmp(.@upper$, "HELLO") == 0));
	
	// Test 11: strtolower
	.@lower$ = strtolower("WORLD");
	callfunc("RunTest", "ToLower", (strcmp(.@lower$, "world") == 0));
	
	// Test 12: PadLeft
	.@padded$ = callfunc("PadLeft", "5", 3, "0");
	callfunc("RunTest", "PadLeft", (strcmp(.@padded$, "005") == 0));
	
	// ══════════════════════════════════════════════════════
	// SUITE 3: ARRAY TESTS
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== ARRAY TESTS ===";
	
	// Test 13: setarray
	setarray .@arr[0], 10, 20, 30;
	callfunc("RunTest", "Array Creation", (getarraysize(.@arr) == 3));
	
	// Test 14: Array access
	callfunc("RunTest", "Array Access", (.@arr[1] == 20));
	
	// Test 15: ArrayFind
	.@idx = callfunc("ArrayFind", 30, .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Find", (.@idx == 2));
	
	// Test 16: ArrayMin
	.@min = callfunc("ArrayMin", .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Min", (.@min == 10));
	
	// Test 17: ArrayMax
	.@max = callfunc("ArrayMax", .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Max", (.@max == 30));
	
	// ══════════════════════════════════════════════════════
	// SUITE 4: VALIDATION TESTS
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== VALIDATION TESTS ===";
	
	// Test 18: ValidateNumber
	callfunc("RunTest", "Validate Number (valid)", 
		callfunc("ValidateNumber", 50, 0, 100));
	
	// Test 19: ValidateNumber (invalid)
	callfunc("RunTest", "Validate Number (invalid)",
		!callfunc("ValidateNumber", 150, 0, 100));
	
	// Test 20: ValidatePositive
	callfunc("RunTest", "Validate Positive",
		callfunc("ValidatePositive", 10));
	
	// Test 21: ValidateStringLength
	callfunc("RunTest", "Validate String Length",
		callfunc("ValidateStringLength", "Hello", 3, 10));
	
	// Test 22: ValidateNotEmpty
	callfunc("RunTest", "Validate Not Empty",
		callfunc("ValidateNotEmpty", "NotEmpty"));
	
	// ══════════════════════════════════════════════════════
	// SUITE 5: PROBABILITY TESTS
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== PROBABILITY TESTS ===";
	
	// Test 23: rand range
	.@random = rand(1, 10);
	callfunc("RunTest", "Random Range",
		(.@random >= 1 && .@random <= 10));
	
	// Test 24: Chance always true (100%)
	callfunc("RunTest", "Chance 100%",
		callfunc("Chance", 100));
	
	// Test 25: Chance never true (0%)
	callfunc("RunTest", "Chance 0%",
		!callfunc("Chance", 0));
	
	// ══════════════════════════════════════════════════════
	// GENERATE REPORT
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	callfunc("PrintTestReport");
	
	mes "[Run Tests]";
	mes "^FFD700═══ RESULT ═══^000000";
	mes " ";
	mes "Total: " + $test_total;
	mes "^00FF00Passed: " + $test_passed + "^000000";
	mes "^FF0000Failed: " + $test_failed + "^000000";
	mes " ";
	
	.@rate = ($test_total > 0) ? (($test_passed * 100) / $test_total) : 0;
	mes "Success rate: ^FFD700" + .@rate + "%^000000";
	
	// Visual bar
	mes " ";
	mes callfunc("ProgressBar", .@rate, 100, 20);
	
	if (.@rate >= 100) {
		mes " ";
		mes "^00FF00✓ ALL TESTS PASSED!^000000";
		specialeffect2 EF_ANGEL;
	}
	else if (.@rate >= 80) {
		mes " ";
		mes "^FFD700! Some tests failed^000000";
	}
	else {
		mes " ";
		mes "^FF0000✗ MANY TESTS FAILED!^000000";
	}
	
	mes " ";
	mes "Check console for details.";
	
	close;
}
```

---

## 🔢 Example 2: Interactive Debugger

```javascript
//═══════════════════════════════════════════════════════════
// INTERACTIVE DEBUGGER
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Debugger	4_M_SAGE_B	{
	
	mes "[Debugger]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  INTERACTIVE DEBUGGER      ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Debugger]";
	mes "Choose an option:";
	next;
	
	switch(select("Player Variables:Global Variables:Server State:Error Logs:Execute Command:Exit")) {
		case 1: callsub(L_PlayerVars); break;
		case 2: callsub(L_GlobalVars); break;
		case 3: callsub(L_ServerState); break;
		case 4: callsub(L_ErrorLogs); break;
		case 5: callsub(L_ExecuteCmd); break;
		case 6: close;
	}
	
	goto L_Menu;

L_PlayerVars:
	// ══════════════════════════════════════════════════════
	// PLAYER VARIABLES
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^00FF00PLAYER VARIABLES^000000";
	mes "════════════════════════";
	mes " ";
	mes "Name: ^FFD700" + strcharinfo(0) + "^000000";
	mes "Account ID: " + getcharid(3);
	mes "Char ID: " + getcharid(0);
	mes " ";
	mes "Base Level: ^00FF00" + BaseLevel + "^000000";
	mes "Job Level: ^00FF00" + JobLevel + "^000000";
	mes "Zeny: ^FFD700" + Zeny + "z^000000";
	mes " ";
	mes "HP: " + Hp + "/" + MaxHp;
	mes "SP: " + Sp + "/" + MaxSp;
	mes " ";
	mes "STR: " + readparam(bStr);
	mes "AGI: " + readparam(bAgi);
	mes "VIT: " + readparam(bVit);
	mes "INT: " + readparam(bInt);
	mes "DEX: " + readparam(bDex);
	mes "LUK: " + readparam(bLuk);
	
	next;
	return;

L_GlobalVars:
	// ══════════════════════════════════════════════════════
	// GLOBAL VARIABLES (examples)
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^FFD700GLOBAL VARIABLES^000000";
	mes "════════════════════════";
	mes " ";
	
	if ($error_log_count > 0) {
		mes "Error Log Count: ^FF0000" + $error_log_count + "^000000";
	}
	else {
		mes "Error Log Count: ^00FF000^000000";
	}
	
	if ($estacao_atual >= 0) {
		setarray .@seasons$[0], "Summer", "Autumn", "Winter", "Spring";
		mes "Current Season: ^00FF00" + .@seasons$[$estacao_atual] + "^000000";
	}
	
	if ($total_eventos > 0) {
		mes "Total Events: " + $total_eventos;
	}
	
	if ($rank_total > 0) {
		mes "Total Ranking: " + $rank_total;
	}
	
	next;
	return;

L_ServerState:
	// ══════════════════════════════════════════════════════
	// SERVER STATE
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^00FFFFSERVER STATE^000000";
	mes "════════════════════════";
	mes " ";
	
	// Date/Time
	.@day = gettime(5);
	.@month = gettime(6);
	.@year = gettime(7);
	.@hour = gettime(3);
	.@min = gettime(2);
	.@sec = gettime(1);
	
	mes "Date: " + .@day + "/" + .@month + "/" + .@year;
	mes "Time: " + .@hour + ":" + .@min + ":" + .@sec;
	mes " ";
	
	// Weekday
	setarray .@days$[0], "Sunday", "Monday", "Tuesday", "Wednesday",
	                     "Thursday", "Friday", "Saturday";
	mes "Weekday: " + .@days$[gettime(4)];
	mes " ";
	
	// Timestamp
	mes "Timestamp: " + gettimetick(2);
	
	next;
	return;

L_ErrorLogs:
	// ══════════════════════════════════════════════════════
	// ERROR LOGS
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^FF0000ERROR LOGS^000000";
	mes "════════════════════════";
	mes " ";
	
	if ($error_log_count == 0) {
		mes "^00FF00No errors logged.^000000";
	}
	else {
		mes "Total errors: ^FF0000" + $error_log_count + "^000000";
		mes " ";
		mes "Last 5 errors:";
		mes " ";
		
		.@start = ($error_log_count > 5) ? ($error_log_count - 5) : 0;
		
		for (.@i = .@start; .@i < $error_log_count; .@i++) {
			mes "^777777" + ((.@i - .@start + 1) + ". " + $error_log$[.@i]) + "^000000";
		}
	}
	
	next;
	return;

L_ExecuteCmd:
	// ══════════════════════════════════════════════════════
	// EXECUTE DEBUG COMMAND
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "Available commands:";
	mes " ";
	mes "^00FF00heal^000000 - Full heal";
	mes "^00FF00zeny^000000 - Gain 1M zeny";
	mes "^00FF00levelup^000000 - Gain 1 level";
	mes "^00FF00reset_errors^000000 - Clear logs";
	next;
	
	mes "[Debugger]";
	mes "Enter command:";
	next;
	
	input .@cmd$;
	
	.@cmd$ = strtolower(.@cmd$);
	
	mes "[Debugger]";
	
	switch (.@cmd$) {
		case "heal":
			percentheal 100, 100;
			mes "^00FF00✓ HP/SP restored!^000000";
			break;
		
		case "zeny":
			Zeny += 1000000;
			mes "^00FF00✓ +1,000,000z^000000";
			break;
		
		case "levelup":
			if (BaseLevel < 200) {
				BaseLevel += 1;
				mes "^00FF00✓ Level Up!^000000";
			}
			else {
				mes "^FF0000Max level!^000000";
			}
			break;
		
		case "reset_errors":
			$error_log_count = 0;
			deletearray $error_log$[0], 128;
			mes "^00FF00✓ Logs cleared!^000000";
			break;
		
		default:
			mes "^FF0000Unknown command!^000000";
			break;
	}
	
	next;
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Debug techniques** - Print, visual, breakpoints  
✅ **Assertions** - Assert, AssertEquals, AssertRange  
✅ **Test Suite** - 25 automated tests  
✅ **RunTest()** - Test framework  
✅ **Interactive debugger** - Real-time inspection  
✅ **Test Report** - Success/failure report  
✅ **debugmes** - Console logging  
✅ **Methodology** - Scientific approach to finding bugs  

### Mastery Checklist

- [ ] Write tests for critical code?
- [ ] Use assertions to check conditions?
- [ ] debugmes to trace execution?
- [ ] Test suite covers important cases?
- [ ] Test edge cases?
- [ ] Debugger helps diagnose problems?
- [ ] Logs are clear and informative?

### Debug Methodology

```
1. REPRODUCE the bug
   └─ Exact steps to cause the error

2. ISOLATE the cause
   └─ Use debugmes to trace flow
   └─ Check variables at key points

3. DIAGNOSE the problem
   └─ What's the root cause?
   └─ Why is it happening?

4. FIX the bug
   └─ Implement solution
   └─ Test the fix

5. VERIFY no new bugs created
   └─ Run complete test suite
   └─ Test related cases

6. DOCUMENT the fix
   └─ What was the bug?
   └─ How was it fixed?
   └─ How to prevent in future?
```

### Testing Best Practices

```
✅ Test code BEFORE deploy
✅ Create tests for fixed bugs
✅ Cover normal AND edge cases
✅ Tests must be reproducible
✅ One test = one thing
✅ Descriptive names for tests
✅ Clear assertions
✅ Fast test suite (< 1 minute)
```

---

**[→ Next Lesson: Performance and Optimization](lesson-17-performance.md)**

[← Previous Lesson](lesson-15-error-handling.md) | [Back to Module](README.md)
