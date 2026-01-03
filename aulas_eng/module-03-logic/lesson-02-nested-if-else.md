# Lesson 02: Nested if/else - Complex Conditionals

## 🎯 Lesson Objective

Master creating nested conditionals for complex multi-level validations, understanding when and how to use this technique, and learning cleaner alternatives when appropriate.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lesson 01 (basic if/else)

---

## 📖 What Are Nested Conditionals?

Nested conditionals are **if inside if** - when you need to do **layered** checks, where each level depends on the previous one.

### Real World Analogy

```
MULTI-LEVEL SECURITY GATE:

Gate 1: Has ID?
    ├─ NO → Blocked ❌
    └─ YES → Passes to Gate 2
               │
               Gate 2: Is ID valid?
                   ├─ NO → Blocked ❌
                   └─ YES → Passes to Gate 3
                              │
                              Gate 3: Authorized today?
                                  ├─ NO → Blocked ❌
                                  └─ YES → ACCESS GRANTED ✅
```

**Each level is only tested IF the previous one passed!**

---

## 💡 Nesting Structure

### Simple Nesting (2 Levels)

```javascript
if (CONDITION_1) {
	// Passed condition 1
	
	if (CONDITION_2) {
		// Passed conditions 1 AND 2
		// EXECUTE HERE
	}
	else {
		// Passed 1, but failed 2
	}
}
else {
	// Failed condition 1
}
```

### Visualization

```
         ┌──────────────┐
         │  CONDITION 1  │
         └──────┬───────┘
                │
        ┌───────┴───────┐
        │               │
      TRUE           FALSE
        │               │
   ┌────┴────┐         [End]
   │CONDITION│
   │   2    │
   └────┬───┘
        │
   ┌────┴────┐
   │         │
 TRUE      FALSE
   │         │
[Success] [Fail]
```

---

## 📊 Progressive Examples

### Example 1: Double Access (2 Levels)

```javascript
prontera,150,150,4	script	Guard#level2	4_M_JOB_KNIGHT1	{
	
	mes "[Guard]";
	mes "Checking access...";
	next;
	
	// ══════ LEVEL 1: LEVEL ══════
	if (BaseLevel >= 50) {
		// Passed level 1
		mes "[Guard]";
		mes "✓ Level OK (" + BaseLevel + ")";
		next;
		
		// ══════ LEVEL 2: ZENY ══════
		if (Zeny >= 10000) {
			// Passed levels 1 AND 2
			emotion e_no1;
			
			mes "[Guard]";
			mes "✓ Zeny OK (" + Zeny + "z)";
			next;
			
			mes "[Guard]";
			mes "^00FF00ACCESS GRANTED!^000000";
			warp "prt_are01", 100, 100;
			end;
		}
		else {
			// Passed level 1, failed level 2
			emotion e_cash;
			
			mes "[Guard]";
			mes "✗ Insufficient Zeny!";
			mes " ";
			mes "Required: ^FFD70010,000z^000000";
			mes "You have: ^FF0000" + Zeny + "z^000000";
		}
	}
	else {
		// Failed level 1
		emotion e_an;
		
		mes "[Guard]";
		mes "✗ Level too low!";
		mes " ";
		mes "Minimum level: ^FFD70050^000000";
		mes "Your level: ^FF0000" + BaseLevel + "^000000";
	}
	
	close;
}
```

**Execution Flow:**

```
Player Level 30, Zeny 15000:
└─ if (30 >= 50)  → FALSE
   └─ Shows "Level too low" → END

Player Level 60, Zeny 5000:
└─ if (60 >= 50)  → TRUE
   └─ if (5000 >= 10000) → FALSE
      └─ Shows "Insufficient Zeny" → END

Player Level 60, Zeny 15000:
└─ if (60 >= 50)  → TRUE
   └─ if (15000 >= 10000) → TRUE
      └─ "ACCESS GRANTED" + Warp → END
```

---

### Example 2: Triple Nesting (3 Levels)

```javascript
//═══════════════════════════════════════════════════════════
// TRIPLE ACCESS SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Supreme Guard	4_M_JOB_KNIGHT2	{
	
	mes "[Supreme Guard]";
	mes "Maximum security area!";
	mes "3 checks required!";
	next;
	
	// ═══════════════════════════════════════════════════════
	// LEVEL 1: MINIMUM LEVEL
	// ═══════════════════════════════════════════════════════
	
	mes "[Supreme Guard]";
	mes "^FFD700[1/3]^000000 Checking level...";
	next;
	
	if (BaseLevel >= 70) {
		// ✅ PASSED LEVEL 1
		emotion e_ok;
		
		mes "[Supreme Guard]";
		mes "✓ Level: ^00FF00" + BaseLevel + " (OK)^000000";
		next;
		
		// ═══════════════════════════════════════════════════
		// LEVEL 2: ALLOWED CLASS
		// ═══════════════════════════════════════════════════
		
		mes "[Supreme Guard]";
		mes "^FFD700[2/3]^000000 Checking class...";
		next;
		
		if (Class == Job_Knight || Class == Job_Crusader) {
			// ✅ PASSED LEVEL 2
			emotion e_ok;
			
			mes "[Supreme Guard]";
			mes "✓ Class: ^00FF00" + jobname(Class) + " (OK)^000000";
			next;
			
			// ═══════════════════════════════════════════════
			// LEVEL 3: HAS SPECIAL PASS?
			// ═══════════════════════════════════════════════
			
			mes "[Supreme Guard]";
			mes "^FFD700[3/3]^000000 Checking pass...";
			next;
			
			if (countitem(7227) >= 1) {
				// ✅ PASSED ALL 3 LEVELS!
				emotion e_no1;
				specialeffect2 EF_ANGEL;
				
				mes "[Supreme Guard]";
				mes "✓ Pass: ^00FF00OK^000000";
				next;
				
				mes "[Supreme Guard]";
				mes "^00FF00═══ ACCESS GRANTED ═══^000000";
				mes " ";
				mes "✓ Level: " + BaseLevel;
				mes "✓ Class: " + jobname(Class);
				mes "✓ Pass: Confirmed";
				next;
				
				// Consume pass
				delitem 7227, 1;
				
				mes "[Supreme Guard]";
				mes "Welcome to Secret Area!";
				
				warp "job_hunte", 50, 50;
				end;
			}
			else {
				// ❌ FAILED LEVEL 3
				emotion e_dots;
				
				mes "[Supreme Guard]";
				mes "✓ Level: OK";
				mes "✓ Class: OK";
				mes "✗ Pass: ^FF0000NOT FOUND^000000";
				next;
				
				mes "[Supreme Guard]";
				mes "You need a ^FFD700Special Pass^000000!";
				mes "Get it from the Commander.";
			}
		}
		else {
			// ❌ FAILED LEVEL 2
			emotion e_an;
			
			mes "[Supreme Guard]";
			mes "✓ Level: OK";
			mes "✗ Class: ^FF0000NOT ALLOWED^000000";
			next;
			
			mes "[Supreme Guard]";
			mes "Only ^FFD700Knight^000000 or ^FFD700Crusader^000000";
			mes "can enter!";
			mes " ";
			mes "Your class: ^FF0000" + jobname(Class) + "^000000";
		}
	}
	else {
		// ❌ FAILED LEVEL 1
		emotion e_sry;
		
		mes "[Supreme Guard]";
		mes "✗ Level: ^FF0000INSUFFICIENT^000000";
		next;
		
		mes "[Supreme Guard]";
		mes "Minimum level: ^FFD70070^000000";
		mes "Your level: ^FF0000" + BaseLevel + "^000000";
		mes " ";
		mes "Difference: ^FF0000-" + (70 - BaseLevel) + " levels^000000";
	}
	
	close;
}
```

**Results Table:**

```
LEVEL   CLASS      PASS     RESULT
═════   ═══════    ═════    ═════════════════════════
60      Knight     Yes      ❌ Fails Level 1 (level)
75      Wizard     Yes      ❌ Fails Level 2 (class)
75      Knight     No       ❌ Fails Level 3 (pass)
75      Knight     Yes      ✅ ACCESS GRANTED!
```

---

## 🔀 Alternatives to Deep Nesting

### Problem: "Pyramid of Doom"

```javascript
// ❌ BAD - Too nested!
if (cond1) {
	if (cond2) {
		if (cond3) {
			if (cond4) {
				if (cond5) {
					// Code here
				}
			}
		}
	}
}
```

### Solution 1: Early Return

```javascript
// ✅ BETTER - Flat is better than nested

if (cond1 == false) {
	mes "Failed condition 1";
	close;
}

if (cond2 == false) {
	mes "Failed condition 2";
	close;
}

if (cond3 == false) {
	mes "Failed condition 3";
	close;
}

// If reached here, all passed!
mes "Success!";
```

### Visual Comparison

```
NESTED (Pyramid):               EARLY RETURN (Flat):

if (A) {                        if (!A) close;
  if (B) {                      if (!B) close;
    if (C) {                    if (!C) close;
      if (D) {                  if (!D) close;
        SUCCESS                 SUCCESS
      }
    }
  }
}

↑ Hard to read                  ↑ Easy to read
```

---

## 📊 Complete Example: Nested Quest System

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: "THE SAGE TEST"
// Multiple nested validations
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Elder Sage	4_M_SAGE_A	{
	
	mes "[Elder Sage]";
	mes "Ah, an adventurer...";
	mes "Want to do my quest?";
	next;
	
	// ══════════════════════════════════════════════════════
	// NESTED METHOD (Demonstration)
	// ══════════════════════════════════════════════════════
	
	if (select("Yes:No") == 2) {
		mes "[Elder Sage]";
		mes "Too bad...";
		close;
	}
	
	mes "[Elder Sage]";
	mes "Very well! I'll test you!";
	next;
	
	// ═════ TEST 1: INTELLIGENCE ═════
	mes "[Elder Sage]";
	mes "^FFD700[TEST 1: INTELLIGENCE]^000000";
	mes "What is 2 + 2?";
	next;
	
	input .@answer1;
	
	if (.@answer1 == 4) {
		// ✅ PASSED TEST 1
		emotion e_ho;
		
		mes "[Elder Sage]";
		mes "✓ Correct!";
		next;
		
		// ═════ TEST 2: DEXTERITY ═════
		mes "[Elder Sage]";
		mes "^FFD700[TEST 2: DEXTERITY]^000000";
		mes "How many fingers am I holding up?";
		mes "*shows hand*";
		next;
		
		.@fingers = rand(1,5);
		mes "[System]";
		mes "He's showing ^FFD700" + .@fingers + " fingers^000000.";
		next;
		
		input .@answer2;
		
		if (.@answer2 == .@fingers) {
			// ✅ PASSED TEST 2
			emotion e_ho;
			
			mes "[Elder Sage]";
			mes "✓ Correct again!";
			next;
			
			// ═════ TEST 3: LUCK ═════
			mes "[Elder Sage]";
			mes "^FFD700[TEST 3: LUCK]^000000";
			mes "Roll the dice!";
			mes "Need 4 or higher!";
			next;
			
			.@dice = rand(1,6);
			
			specialeffect2 EF_COIN;
			
			mes "[System]";
			mes "🎲 You rolled: ^FFD700" + .@dice + "^000000";
			next;
			
			if (.@dice >= 4) {
				// ✅ PASSED TEST 3 (ALL!)
				emotion e_no1;
				specialeffect2 EF_ANGEL;
				
				mes "[Elder Sage]";
				mes "^00FF00✓ PERFECT!^000000";
				mes "You passed ALL tests!";
				next;
				
				mes "[Elder Sage]";
				mes "^00FF00═══ RESULTS ═══^000000";
				mes "Test 1 (INT): ✓";
				mes "Test 2 (DEX): ✓";
				mes "Test 3 (LUK): ✓";
				next;
				
				// REWARD
				Zeny += 50000;
				getexp 100000, 10000;
				getitem 607, 1;  // Yggdrasil Berry
				
				mes "[Elder Sage]";
				mes "Your reward:";
				mes "• 50,000 Zeny";
				mes "• 100,000 Base EXP";
				mes "• 1x Yggdrasil Berry";
				next;
				
				mes "[Elder Sage]";
				mes "You are truly wise!";
				close;
			}
			else {
				// ❌ FAILED TEST 3
				emotion e_sob;
				
				mes "[Elder Sage]";
				mes "Test 1 (INT): ✓";
				mes "Test 2 (DEX): ✓";
				mes "Test 3 (LUK): ✗ (rolled " + .@dice + ")";
				next;
				
				mes "[Elder Sage]";
				mes "Almost! Bad luck!";
				mes "Try again later!";
			}
		}
		else {
			// ❌ FAILED TEST 2
			emotion e_sry;
			
			mes "[Elder Sage]";
			mes "Test 1 (INT): ✓";
			mes "Test 2 (DEX): ✗";
			next;
			
			mes "[Elder Sage]";
			mes "Wrong! It was " + .@fingers + " fingers!";
			mes "Try again later!";
		}
	}
	else {
		// ❌ FAILED TEST 1
		emotion e_swt;
		
		mes "[Elder Sage]";
		mes "Test 1 (INT): ✗";
		next;
		
		mes "[Elder Sage]";
		mes "Really? 2 + 2 = 4!";
		mes "Come back when you've studied more!";
	}
	
	close;
}
```

---

## 🔄 Same Example with Early Return

```javascript
//═══════════════════════════════════════════════════════════
// SAME QUEST WITH EARLY RETURN (IMPROVED VERSION)
//═══════════════════════════════════════════════════════════

prontera,156,155,4	script	Modern Sage	4_M_SAGE_B	{
	
	mes "[Modern Sage]";
	mes "Sage Quest! Improved version!";
	next;
	
	if (select("Accept:Refuse") == 2) {
		mes "[Modern Sage]";
		mes "Ok!";
		close;
	}
	
	// ═════ TEST 1: INTELLIGENCE ═════
	mes "[Modern Sage]";
	mes "^FFD700[TEST 1]^000000 What is 2 + 2?";
	next;
	
	input .@resp1;
	
	if (.@resp1 != 4) {
		// ❌ FAILED - RETURN IMMEDIATELY
		emotion e_swt;
		mes "[Modern Sage]";
		mes "✗ Test 1: FAILED";
		mes "2 + 2 = 4! Study more!";
		close;
	}
	
	// ✅ Passed test 1, continues
	emotion e_ho;
	mes "[Modern Sage]";
	mes "✓ Test 1: OK!";
	next;
	
	// ═════ TEST 2: DEXTERITY ═════
	mes "[Modern Sage]";
	mes "^FFD700[TEST 2]^000000 How many fingers?";
	next;
	
	.@fingers = rand(1,5);
	mes "[System]";
	mes "^FFD700" + .@fingers + " fingers^000000";
	next;
	
	input .@resp2;
	
	if (.@resp2 != .@fingers) {
		// ❌ FAILED - RETURN IMMEDIATELY
		emotion e_sry;
		mes "[Modern Sage]";
		mes "✓ Test 1: OK";
		mes "✗ Test 2: FAILED (was " + .@fingers + ")";
		close;
	}
	
	// ✅ Passed test 2, continues
	emotion e_ho;
	mes "[Modern Sage]";
	mes "✓ Test 2: OK!";
	next;
	
	// ═════ TEST 3: LUCK ═════
	mes "[Modern Sage]";
	mes "^FFD700[TEST 3]^000000 Dice (4+)!";
	next;
	
	.@dice = rand(1,6);
	
	mes "[System]";
	mes "🎲 Result: ^FFD700" + .@dice + "^000000";
	next;
	
	if (.@dice < 4) {
		// ❌ FAILED - RETURN IMMEDIATELY
		emotion e_sob;
		mes "[Modern Sage]";
		mes "✓ Test 1: OK";
		mes "✓ Test 2: OK";
		mes "✗ Test 3: FAILED (rolled " + .@dice + ")";
		close;
	}
	
	// ✅✅✅ PASSED ALL TESTS!
	emotion e_no1;
	specialeffect2 EF_ANGEL2;
	
	mes "[Modern Sage]";
	mes "^00FF00ALL TESTS PASSED!^000000";
	next;
	
	// REWARD (clean and direct code)
	Zeny += 50000;
	getexp 100000, 10000;
	getitem 607, 1;
	
	mes "[Modern Sage]";
	mes "Reward received!";
	mes "You are wise!";
	
	close;
}
```

**Early Return Advantages:**

```
NESTED:                      EARLY RETURN:
- Code shifts right          - Code stays left (flat)
- Hard to follow logic       - Clear linear logic
- Many braces { }            - Fewer braces
- Hard to read               - Easy to read
- Depth 4-5                  - Depth 1-2
```

---

## 📚 Summary

You learned:

✅ **Basic nesting** - if inside if  
✅ **Multiple nesting** - 3+ levels  
✅ **Flow visualization** - How code decides  
✅ **Pyramid of Doom** - Excessive nesting problem  
✅ **Early Return** - Cleaner alternative  
✅ **When to use each** - Trade-offs  
✅ **Practical examples** - Guards, quests  

### When to Use Each Technique

**Use NESTED when:**
- Each level needs different messages/actions
- Logic is sequential and dependent
- Maximum 2-3 levels

**Use EARLY RETURN when:**
- Only simple validations
- Many levels (4+)
- Clean code is priority

---

**[→ Next Lesson: switch/case](lesson-03-switch-case.md)**

[← Previous Lesson](lesson-01-basic-if-else.md) | [Back to Module](README.md)
