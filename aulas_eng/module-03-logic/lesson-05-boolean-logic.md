# Lesson 05: Boolean Logic - AND, OR, NOT

## 🎯 Lesson Objective

Master logical operators (AND, OR, NOT) to create complex conditions, combine multiple checks, and create sophisticated validations in a single expression.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-04

---

## 📖 What Is Boolean Logic?

Boolean logic allows you to **COMBINE** multiple conditions in a single check. It's like asking **several questions at once**!

### Real World Analogy

```
SECURITY GATE:

WITHOUT BOOLEAN LOGIC:
├─ if (has_ID) { ... }
└─ if (ID_valid) { ... }
   └─ if (time_ok) { ... }
      └─ ENTER

WITH BOOLEAN LOGIC:
└─ if (has_ID AND ID_valid AND time_ok) {
      ENTER
   }

One line vs three levels!
```

---

## 💡 The 3 Logical Operators

### 1. AND (&&) - And

**Meaning:** ALL conditions must be true

```javascript
if (A && B) {
    // Only executes if A AND B are true
}
```

**Truth Table:**

```
A       B       A && B
═════   ═════   ══════
true    true    true   ← Only here is true!
true    false   false
false   true    false
false   false   false
```

**Visualization:**

```
    A?          B?
    ↓           ↓
  ┌───┐     ┌───┐
  │ ✓ │ AND │ ✓ │  → ✓ PASS
  └───┘     └───┘

  ┌───┐     ┌───┐
  │ ✓ │ AND │ ✗ │  → ✗ BLOCKED
  └───┘     └───┘

  ┌───┐     ┌───┐
  │ ✗ │ AND │ ✓ │  → ✗ BLOCKED
  └───┘     └───┘
```

### 2. OR (||) - Or

**Meaning:** AT LEAST ONE condition must be true

```javascript
if (A || B) {
    // Executes if A OR B (or both) are true
}
```

**Truth Table:**

```
A       B       A || B
═════   ═════   ══════
true    true    true
true    false   true   ← Any one true = true
false   true    true
false   false   false  ← Only here is false
```

**Visualization:**

```
    A?          B?
    ↓           ↓
  ┌───┐      ┌───┐
  │ ✓ │ OR  │ ✓ │  → ✓ PASS
  └───┘      └───┘

  ┌───┐      ┌───┐
  │ ✓ │ OR  │ ✗ │  → ✓ PASS (A is true)
  └───┘      └───┘

  ┌───┐      ┌───┐
  │ ✗ │ OR  │ ✗ │  → ✗ BLOCKED
  └───┘      └───┘
```

### 3. NOT (!) - Not

**Meaning:** INVERT the condition

```javascript
if (!A) {
    // Executes if A is FALSE
}
```

**Truth Table:**

```
A       !A
═════   ═════
true    false
false   true
```

**Visualization:**

```
    A?          !A
    ↓           ↓
  ┌───┐       ┌───┐
  │ ✓ │  NOT  │ ✗ │
  └───┘       └───┘

  ┌───┐       ┌───┐
  │ ✗ │  NOT  │ ✓ │
  └───┘       └───┘
```

---

## 📊 Progressive Examples

### Example 1: AND - All Must Be True

```javascript
prontera,150,150,4	script	AND Gate	4_M_JOB_KNIGHT1	{
	
	mes "[Guard]";
	mes "Checking access...";
	next;
	
	// ══════════════════════════════════════════════════════
	// USING AND (&&)
	// ══════════════════════════════════════════════════════
	
	// ALL conditions must pass
	if (BaseLevel >= 50 && Zeny >= 10000 && countitem(7227) >= 1) {
		// ✅ PASSED EVERYTHING!
		emotion e_no1;
		
		mes "[Guard]";
		mes "^00FF00ACCESS GRANTED!^000000";
		mes " ";
		mes "✓ Level: " + BaseLevel + " (≥50)";
		mes "✓ Zeny: " + Zeny + "z (≥10,000)";
		mes "✓ Ticket: OK";
		next;
		
		delitem 7227, 1;
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ FAILED SOME
		emotion e_an;
		
		mes "[Guard]";
		mes "^FF0000ACCESS DENIED!^000000";
		mes " ";
		
		// Show what's missing
		if (BaseLevel < 50) {
			mes "✗ Level: ^FF0000" + BaseLevel + "^000000 (needs ≥50)";
		} else {
			mes "✓ Level: ^00FF00" + BaseLevel + "^000000";
		}
		
		if (Zeny < 10000) {
			mes "✗ Zeny: ^FF0000" + Zeny + "z^000000 (needs ≥10,000)";
		} else {
			mes "✓ Zeny: ^00FF00" + Zeny + "z^000000";
		}
		
		if (countitem(7227) < 1) {
			mes "✗ Ticket: ^FF0000NO^000000 (needs 1)";
		} else {
			mes "✓ Ticket: ^00FF00OK^000000";
		}
	}
	
	close;
}
```

**Scenarios:**

```
Level 60, Zeny 15k, Ticket YES  → ✅ PASS (all true)
Level 40, Zeny 15k, Ticket YES  → ❌ FAIL (level false)
Level 60, Zeny 5k,  Ticket YES  → ❌ FAIL (zeny false)
Level 60, Zeny 15k, Ticket NO   → ❌ FAIL (ticket false)
```

---

### Example 2: OR - At Least One Truth

```javascript
prontera,155,155,4	script	OR Gate	4_M_JOB_KNIGHT2	{
	
	mes "[Guard]";
	mes "Checking access...";
	next;
	
	// ══════════════════════════════════════════════════════
	// USING OR (||)
	// ══════════════════════════════════════════════════════
	
	// ANY ONE condition suffices
	if (#vip == 1 || BaseLevel >= 99 || #rep_castle >= 100) {
		// ✅ PASSED AT LEAST ONE!
		emotion e_no1;
		
		mes "[Guard]";
		mes "^00FF00ACCESS GRANTED!^000000";
		mes " ";
		
		// Show reason
		if (#vip == 1) {
			mes "Reason: ^FFD700VIP^000000";
		}
		else if (BaseLevel >= 99) {
			mes "Reason: ^FFD700MAX Level^000000";
		}
		else {
			mes "Reason: ^FFD700High Reputation^000000";
		}
		
		next;
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ DIDN'T PASS ANY
		emotion e_sry;
		
		mes "[Guard]";
		mes "^FF0000ACCESS DENIED!^000000";
		mes " ";
		mes "You need AT LEAST ONE:";
		mes " ";
		mes "• Be VIP: ^FF0000NO^000000";
		mes "• Level 99: ^FF0000" + BaseLevel + "^000000";
		mes "• Reputation 100: ^FF0000" + #rep_castle + "^000000";
	}
	
	close;
}
```

**Scenarios:**

```
VIP YES, Level 50, Rep 30   → ✅ PASS (VIP true)
VIP NO, Level 99, Rep 30    → ✅ PASS (Level true)
VIP NO, Level 50, Rep 100   → ✅ PASS (Rep true)
VIP NO, Level 50, Rep 30    → ❌ FAIL (all false)
```

---

### Example 3: NOT - Inverting Conditions

```javascript
prontera,160,160,4	script	NOT Gate	4_M_JOB_KNIGHT1	{
	
	mes "[Guard]";
	mes "Restricted area!";
	next;
	
	// ══════════════════════════════════════════════════════
	// USING NOT (!)
	// ══════════════════════════════════════════════════════
	
	// Block if thief
	if (!(Class == Job_Thief || Class == Job_Assassin || Class == Job_Rogue)) {
		// NOT thief = can enter
		emotion e_ok;
		
		mes "[Guard]";
		mes "You may pass!";
		mes "Class: " + jobname(Class);
		next;
		
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// Is thief = blocked
		emotion e_an;
		
		mes "[Guard]";
		mes "^FF0000THIEVES DON'T ENTER!^000000";
		mes " ";
		mes "Your class: ^FF0000" + jobname(Class) + "^000000";
	}
	
	close;
}
```

**Scenarios:**

```
Knight    → ✅ PASS (NOT thief = true)
Wizard    → ✅ PASS (NOT thief = true)
Thief     → ❌ BLOCKED (NOT thief = false)
Assassin  → ❌ BLOCKED (NOT thief = false)
```

---

## 🔀 Combining Multiple Operators

### Example: AND + OR + NOT

```javascript
//═══════════════════════════════════════════════════════════
// COMPLEX ACCESS SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Advanced Gate	4_M_JOB_KNIGHT2	{
	
	mes "[Guard]";
	mes "Checking credentials...";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPLEX LOGIC: AND + OR + NOT
	// ══════════════════════════════════════════════════════
	
	// Conditions:
	// 1. Level >= 50 AND has Zeny
	// 2. OR is VIP
	// 3. AND NOT banned
	
	.@level_ok = (BaseLevel >= 50);
	.@zeny_ok = (Zeny >= 10000);
	.@vip = (#vip == 1);
	.@banned = (#banned == 1);
	
	// Logic: (Level AND Zeny) OR VIP, AND NOT banned
	if (((.@level_ok && .@zeny_ok) || .@vip) && !.@banned) {
		// ✅ ACCESS GRANTED
		emotion e_no1;
		
		mes "[Guard]";
		mes "^00FF00ACCESS GRANTED!^000000";
		next;
		
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ ACCESS DENIED
		emotion e_an;
		
		mes "[Guard]";
		mes "^FF0000ACCESS DENIED!^000000";
		next;
		
		// Detailed diagnostics
		mes "[Guard]";
		mes "^00FF00Status:^000000";
		
		if (.@banned) {
			mes "^FF0000✗ YOU ARE BANNED!^000000";
		}
		else {
			mes "✓ Not banned";
			
			if (.@vip) {
				mes "✓ VIP (access guaranteed)";
			}
			else {
				mes "✗ Not VIP";
				
				if (.@level_ok && .@zeny_ok) {
					mes "✓ Level and Zeny OK";
				}
				else {
					if (!.@level_ok) {
						mes "✗ Level: " + BaseLevel + " (needs ≥50)";
					}
					if (!.@zeny_ok) {
						mes "✗ Zeny: " + Zeny + "z (needs ≥10,000)";
					}
				}
			}
		}
	}
	
	close;
}
```

**Logic Flowchart:**

```
┌─────────────┐
│  Banned?    │
└──────┬──────┘
       │
   ┌───┴───┐
   │       │
  YES     NO
   │       │
  ❌      ↓
     ┌────────┐
     │  VIP?  │
     └───┬────┘
         │
    ┌────┴────┐
    │         │
   YES       NO
    │         │
   ✅        ↓
        ┌──────────┐
        │ Level OK?│
        └────┬─────┘
             │
        ┌────┴────┐
        │         │
       YES       NO
        │         │
        ↓        ❌
   ┌────────┐
   │Zeny OK?│
   └───┬────┘
       │
   ┌───┴───┐
   │       │
  YES     NO
   │       │
  ✅      ❌
```

---

## 🎯 Order of Precedence

### Operator Priority

```
1. !    (NOT)      - Highest priority
2. &&   (AND)
3. ||   (OR)       - Lowest priority
```

### Example without Parentheses

```javascript
// WITHOUT PARENTHESES (confusing)
if (A || B && C) {
    // What is evaluated first?
}

// Is interpreted as:
if (A || (B && C)) {
    // AND has priority!
}
```

### ✅ ALWAYS Use Parentheses!

```javascript
// ✅ CLEAR
if ((A || B) && C) {
    // (A OR B) AND C
}

// ✅ CLEAR
if (A || (B && C)) {
    // A OR (B AND C)
}
```

---

## 📊 Complete Example: Quest with Complex Validation

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH COMPLEX LOGICAL VALIDATIONS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Master	4_M_SAGE_C	{
	
	mes "[Quest Master]";
	mes "Quest: 'The Hero's Journey'";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPLEX VALIDATIONS
	// ══════════════════════════════════════════════════════
	
	// Requirements:
	// 1. Level 50-80 (not too low, not too high)
	// 2. Warrior OR Mage (no other classes)
	// 3. Haven't completed quest before
	// 4. Has at least one: Zeny OR items OR party
	
	.@level_min = (BaseLevel >= 50);
	.@level_max = (BaseLevel <= 80);
	.@level_ok = (.@level_min && .@level_max);
	
	.@is_warrior = (Class == Job_Swordman || Class == Job_Knight);
	.@is_mage = (Class == Job_Mage || Class == Job_Wizard);
	.@class_ok = (.@is_warrior || .@is_mage);
	
	.@not_complete = (#quest_hero == 0);
	
	.@has_zeny = (Zeny >= 50000);
	.@has_items = (countitem(909) >= 100);  // 100 Jellopy
	.@has_party = (getcharid(1) > 0);
	.@resource_ok = (.@has_zeny || .@has_items || .@has_party);
	
	// ══════════════════════════════════════════════════════
	// FINAL LOGIC
	// ══════════════════════════════════════════════════════
	
	if (.@level_ok && .@class_ok && .@not_complete && .@resource_ok) {
		// ✅✅✅✅ ALL OK!
		emotion e_no1;
		specialeffect2 EF_ANGEL;
		
		mes "[Quest Master]";
		mes "^00FF00YOU ARE QUALIFIED!^000000";
		next;
		
		mes "[Quest Master]";
		mes "Validations:";
		mes "✓ Level: " + BaseLevel + " (50-80)";
		mes "✓ Class: " + jobname(Class);
		mes "✓ Quest available";
		
		if (.@has_zeny) mes "✓ Zeny: OK";
		else if (.@has_items) mes "✓ Items: OK";
		else if (.@has_party) mes "✓ Party: OK";
		
		next;
		
		mes "[Quest Master]";
		mes "Accept the quest?";
		next;
		
		if (select("Yes:No") == 1) {
			#quest_hero = 1;
			
			mes "[Quest Master]";
			mes "Quest accepted!";
			mes "Good luck, hero!";
		}
	}
	else {
		// ❌ SOMETHING FAILED
		emotion e_sry;
		
		mes "[Quest Master]";
		mes "^FF0000NOT QUALIFIED!^000000";
		next;
		
		mes "[Quest Master]";
		mes "^00FF00Problems found:^000000";
		
		// Detailed diagnostics
		if (!.@level_ok) {
			if (!.@level_min) {
				mes "✗ Level too low: " + BaseLevel + " (needs ≥50)";
			}
			if (!.@level_max) {
				mes "✗ Level too high: " + BaseLevel + " (needs ≤80)";
			}
		} else {
			mes "✓ Level OK: " + BaseLevel;
		}
		
		if (!.@class_ok) {
			mes "✗ Incorrect class: " + jobname(Class);
			mes "  (Needs: Swordman, Knight, Mage or Wizard)";
		} else {
			mes "✓ Class OK: " + jobname(Class);
		}
		
		if (!.@not_complete) {
			mes "✗ You already completed this quest!";
		} else {
			mes "✓ Quest available";
		}
		
		if (!.@resource_ok) {
			mes "✗ You need AT LEAST ONE:";
			mes "  • 50,000 Zeny";
			mes "  • 100 Jellopy";
			mes "  • Be in party";
		} else {
			mes "✓ Resources OK";
		}
	}
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **AND (&&)** - All must be true  
✅ **OR (||)** - At least one true  
✅ **NOT (!)** - Invert condition  
✅ **Truth tables** - How they work  
✅ **Combine operators** - Complex logic  
✅ **Precedence** - Order of evaluation  
✅ **Always use parentheses** - Clear code  
✅ **Complex validations** - Multiple conditions  

### Mastery Checklist

- [ ] Understand AND (all true)?
- [ ] Understand OR (one true)?
- [ ] Understand NOT (invert)?
- [ ] Know how to combine operators?
- [ ] Always use parentheses?
- [ ] Can debug complex logic?

### Cheat Sheet

```javascript
// AND - All must pass
if (A && B && C) { }

// OR - One suffices
if (A || B || C) { }

// NOT - Invert
if (!A) { }
if (!(A || B)) { }

// Combined
if ((A || B) && !C) { }

// Priority: ! > && > ||
// BUT always use ( )!
```

---

**[→ Next Lesson: while and do-while Loops](lesson-06-while-loops.md)**

[← Previous Lesson](lesson-04-ternary-operator.md) | [Back to Module](README.md)
