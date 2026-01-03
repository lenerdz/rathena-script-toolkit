# Lesson 12: callsub - Subroutines and Code Reusability

## 🎯 Lesson Objective

Master the use of `callsub` to create reusable subroutines, organize complex code, pass parameters, return values and build local functions within NPCs to maximize modularity and maintainability.

**Estimated duration:** 2h  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-11

---

## 📖 What Is callsub?

**callsub** calls a **subroutine** (label) and then **RETURNS** to the calling point!

### Real World Analogy

```
CAKE RECIPE:

WITHOUT SUBROUTINE:        WITH SUBROUTINE:
═══════════════════        ════════════════

1. Get 3 eggs              1. Prepare eggs (call sub)
2. Break egg 1                 └─→ Break 3 eggs
3. Break egg 2                     Return ←─┘
4. Break egg 3             2. Add flour
5. Add flour               3. Prepare eggs (call sub)
6. Get 3 eggs AGAIN            └─→ Break 3 eggs
7. Break egg 1                     Return ←─┘
8. Break egg 2             4. Mix
9. Break egg 3
10. Mix                    LESS REPETITION!
                           MORE ORGANIZED!
```

**callsub** = "Do this, then COME BACK here!"

---

## 💡 Basic Syntax

### Call Subroutine

```javascript
callsub(L_SubroutineName);
```

### Define Subroutine

```javascript
L_SubroutineName:
	// Subroutine code
	return;  // ← Return to calling point
```

### Difference: goto vs callsub

```
goto:              callsub:
════              ════════

A → goto B         A → callsub B
    B                  B
    C                  return
    D              A (continues)
                   C
(NEVER returns)    D

                   (RETURNS!)
```

---

## 📊 Example 1: Simple Subroutine

```javascript
//═══════════════════════════════════════════════════════════
// BASIC CALLSUB
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	callsub Demo	4_M_SAGE_C	{
	
	mes "[Demo]";
	mes "I'll call subroutine!";
	next;
	
	// Call subroutine
	callsub(L_ShowInfo);
	
	mes "[Demo]";
	mes "Returned from subroutine!";
	next;
	
	// Call again
	callsub(L_ShowInfo);
	
	mes "[Demo]";
	mes "Called same subroutine twice!";
	close;

// ═══════════════════════════════════════════════════════════
// SUBROUTINE
// ═══════════════════════════════════════════════════════════

L_ShowInfo:
	mes "[Subroutine]";
	mes "^00FF00Executing subroutine!^000000";
	mes "Level: " + BaseLevel;
	mes "Zeny: " + Zeny;
	next;
	return;  // ← Return to calling point
}
```

**Execution Flow:**

```
START
  ↓
"I'll call"
  ↓
callsub(L_ShowInfo) ───┐
  ↓                     │
  │ (waits)             ↓
  │                L_ShowInfo:
  │                "Executing"
  │                     ↓
  │                   return
  ↓ ←───────────────────┘
"Returned"
  ↓
callsub(L_ShowInfo) ───┐
  ↓                     │
  │ (waits)             ↓
  │                L_ShowInfo:
  │                "Executing"
  │                     ↓
  │                   return
  ↓ ←───────────────────┘
"Called twice"
  ↓
CLOSE
```

---

## 🎮 Example 2: Pass Parameters

```javascript
//═══════════════════════════════════════════════════════════
// SUBROUTINE WITH PARAMETERS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Calculator	4_M_SAGE_A	{
	
	mes "[Calculator]";
	mes "Parameter demonstration!";
	next;
	
	// ══════════════════════════════════════════════════════
	// ADD TWO NUMBERS
	// ══════════════════════════════════════════════════════
	
	.@a = 10;
	.@b = 20;
	
	callsub(L_Add, .@a, .@b);
	
	mes "[Calculator]";
	mes .@a + " + " + .@b + " = ^00FF00" + @result + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// MULTIPLY
	// ══════════════════════════════════════════════════════
	
	.@x = 5;
	.@y = 7;
	
	callsub(L_Multiply, .@x, .@y);
	
	mes "[Calculator]";
	mes .@x + " × " + .@y + " = ^00FF00" + @result + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// POWER
	// ══════════════════════════════════════════════════════
	
	callsub(L_Power, 2, 8);  // 2^8
	
	mes "[Calculator]";
	mes "2^8 = ^00FF00" + @result + "^000000";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROUTINES
// ═══════════════════════════════════════════════════════════

L_Add:
	// getarg(0) = first parameter
	// getarg(1) = second parameter
	@result = getarg(0) + getarg(1);
	return;

L_Multiply:
	@result = getarg(0) * getarg(1);
	return;

L_Power:
	.@base = getarg(0);
	.@exp = getarg(1);
	
	@result = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		@result *= .@base;
	}
	
	return;
}
```

**How getarg() Works:**

```
callsub(L_Subroutine, 10, 20, 30);
                      ↓   ↓   ↓
                     arg  arg  arg
                      0    1    2

Inside subroutine:
getarg(0) → 10
getarg(1) → 20
getarg(2) → 30
```

---

## 🔢 Example 3: Validation System

```javascript
//═══════════════════════════════════════════════════════════
// MODULAR VALIDATION SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Quest Giver	4_M_SAGE_B	{
	
	mes "[Quest Giver]";
	mes "Quest: Kill 100 Porings";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDATIONS (USING SUBROUTINES)
	// ══════════════════════════════════════════════════════
	
	// Validate level
	callsub(L_ValidateLevel, 50);
	if (@valid == 0) close;
	
	// Validate zeny
	callsub(L_ValidateZeny, 10000);
	if (@valid == 0) close;
	
	// Validate item
	callsub(L_ValidateItem, 501, 10);  // 10 Red Potions
	if (@valid == 0) close;
	
	// Validate party
	callsub(L_ValidateParty);
	if (@valid == 0) close;
	
	// ══════════════════════════════════════════════════════
	// ALL VALIDATIONS PASSED
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Quest Giver]";
	mes "^00FF00All validations passed!^000000";
	mes "You can accept the quest!";
	
	close;

// ═══════════════════════════════════════════════════════════
// VALIDATION SUBROUTINES
// ═══════════════════════════════════════════════════════════

L_ValidateLevel:
	.@min_level = getarg(0);
	
	if (BaseLevel < .@min_level) {
		mes "[Quest Giver]";
		mes "^FF0000Insufficient level!^000000";
		mes "Minimum: " + .@min_level;
		mes "Your level: " + BaseLevel;
		@valid = 0;
	} else {
		@valid = 1;
	}
	
	return;

L_ValidateZeny:
	.@min_zeny = getarg(0);
	
	if (Zeny < .@min_zeny) {
		mes "[Quest Giver]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes "Minimum: " + .@min_zeny + "z";
		mes "Your zeny: " + Zeny + "z";
		@valid = 0;
	} else {
		@valid = 1;
	}
	
	return;

L_ValidateItem:
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@has = countitem(.@item_id);
	.@name$ = getitemname(.@item_id);
	
	if (.@has < .@quantity) {
		mes "[Quest Giver]";
		mes "^FF0000Insufficient item!^000000";
		mes "Need: " + .@quantity + "x " + .@name$;
		mes "You have: " + .@has + "x";
		@valid = 0;
	} else {
		@valid = 1;
	}
	
	return;

L_ValidateParty:
	if (getcharid(1) == 0) {
		mes "[Quest Giver]";
		mes "^FF0000You need to be in party!^000000";
		@valid = 0;
	} else {
		@valid = 1;
	}
	
	return;
}
```

**Advantages:**

```
✅ Organized code
✅ Easy to add new validations
✅ Each validation is independent
✅ Reusable in other NPCs
✅ Easy maintenance
✅ Less repetition
```

---

## 🎯 Example 4: Modular Buff System

```javascript
//═══════════════════════════════════════════════════════════
// BUFFER WITH SUBROUTINES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Pro Buffer	4_M_PRIEST	{
	
L_Menu:
	mes "[Pro Buffer]";
	mes "Choose your buff:";
	next;
	
	switch(select("Basic Buff:VIP Buff:Premium Buff:Remove:Exit")) {
		case 1: callsub(L_BasicBuff); break;
		case 2: callsub(L_VIPBuff); break;
		case 3: callsub(L_PremiumBuff); break;
		case 4: callsub(L_RemoveBuffs); break;
		case 5: close;
	}
	
	goto L_Menu;

// ═══════════════════════════════════════════════════════════
// BUFF SUBROUTINES
// ═══════════════════════════════════════════════════════════

L_BasicBuff:
	mes "[Pro Buffer]";
	mes "^00FF00Applying Basic Buff...^000000";
	next;
	
	// Basic buff list
	callsub(L_ApplyBuff, 29, 10);   // Increase AGI
	callsub(L_ApplyBuff, 34, 10);   // Blessing
	
	mes "[Pro Buffer]";
	mes "^00FF00Basic Buff applied!^000000";
	next;
	
	return;

L_VIPBuff:
	mes "[Pro Buffer]";
	mes "^FFD700Applying VIP Buff...^000000";
	next;
	
	// Validate VIP
	if (#vip_status == 0) {
		mes "[Pro Buffer]";
		mes "^FF0000You are not VIP!^000000";
		next;
		return;
	}
	
	// VIP buffs
	callsub(L_ApplyBuff, 29, 10);   // Increase AGI
	callsub(L_ApplyBuff, 34, 10);   // Blessing
	callsub(L_ApplyBuff, 42, 10);   // Angelus
	callsub(L_ApplyBuff, 33, 5);    // Kyrie Eleison
	
	mes "[Pro Buffer]";
	mes "^FFD700VIP Buff applied!^000000";
	next;
	
	return;

L_PremiumBuff:
	mes "[Pro Buffer]";
	mes "^FF00FFApplying Premium Buff...^000000";
	next;
	
	// Validate Premium
	if (#premium_status == 0) {
		mes "[Pro Buffer]";
		mes "^FF0000You are not Premium!^000000";
		next;
		return;
	}
	
	// Premium buffs (all!)
	callsub(L_ApplyBuff, 29, 10);   // Increase AGI
	callsub(L_ApplyBuff, 34, 10);   // Blessing
	callsub(L_ApplyBuff, 42, 10);   // Angelus
	callsub(L_ApplyBuff, 33, 5);    // Kyrie Eleison
	callsub(L_ApplyBuff, 357, 5);   // Assumptio
	callsub(L_ApplyBuff, 366, 5);   // Magnificat
	
	// Bonus stats
	callsub(L_ApplyBuff, 414, 10);  // All Stats +20
	
	mes "[Pro Buffer]";
	mes "^FF00FFPremium Buff applied!^000000";
	next;
	
	return;

L_RemoveBuffs:
	mes "[Pro Buffer]";
	mes "Removing all buffs...";
	
	sc_end SC_ALL;
	
	next;
	mes "[Pro Buffer]";
	mes "Buffs removed!";
	next;
	
	return;

// ═══════════════════════════════════════════════════════════
// HELPER SUBROUTINE: APPLY INDIVIDUAL BUFF
// ═══════════════════════════════════════════════════════════

L_ApplyBuff:
	.@skill_id = getarg(0);
	.@skill_lv = getarg(1);
	
	// Apply buff
	sc_start .@skill_id, 600000, .@skill_lv;  // 10 minutes
	
	// Log (optional)
	.@name$ = getskillname(.@skill_id);
	dispbottom "Buff applied: " + .@name$ + " Lv." + .@skill_lv;
	
	return;
}
```

**Modularity:**

```
L_BasicBuff
├─→ L_ApplyBuff (29, 10)
└─→ L_ApplyBuff (34, 10)

L_VIPBuff
├─→ L_ApplyBuff (29, 10)
├─→ L_ApplyBuff (34, 10)
├─→ L_ApplyBuff (42, 10)
└─→ L_ApplyBuff (33, 5)

L_PremiumBuff
├─→ L_ApplyBuff (29, 10)
├─→ L_ApplyBuff (34, 10)
├─→ L_ApplyBuff (42, 10)
├─→ L_ApplyBuff (33, 5)
├─→ L_ApplyBuff (357, 5)
├─→ L_ApplyBuff (366, 5)
└─→ L_ApplyBuff (414, 10)

1 subroutine reused 17 times!
```

---

## 🔄 Example 5: Nested Subroutines

```javascript
//═══════════════════════════════════════════════════════════
// CALLSUB WITHIN CALLSUB
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Nesting	4_M_SAGE_C	{
	
	mes "[Nesting]";
	mes "Nested callsub demonstration!";
	next;
	
	callsub(L_Level1);
	
	mes "[Nesting]";
	mes "All subroutines completed!";
	close;

L_Level1:
	mes "[Level 1]";
	mes "Executing Level 1...";
	mes "I'll call Level 2!";
	next;
	
	callsub(L_Level2);  // ← Call another subroutine
	
	mes "[Level 1]";
	mes "Returned from Level 2!";
	next;
	
	return;

L_Level2:
	mes "[Level 2]";
	mes "Executing Level 2...";
	mes "I'll call Level 3!";
	next;
	
	callsub(L_Level3);  // ← Call another subroutine
	
	mes "[Level 2]";
	mes "Returned from Level 3!";
	next;
	
	return;

L_Level3:
	mes "[Level 3]";
	mes "Executing Level 3...";
	mes "I'm the deepest!";
	next;
	
	return;
}
```

**Call Stack:**

```
START:
Main

AFTER callsub(L_Level1):
Main
└─ L_Level1

AFTER callsub(L_Level2):
Main
└─ L_Level1
   └─ L_Level2

AFTER callsub(L_Level3):
Main
└─ L_Level1
   └─ L_Level2
      └─ L_Level3

AFTER return from L_Level3:
Main
└─ L_Level1
   └─ L_Level2

AFTER return from L_Level2:
Main
└─ L_Level1

AFTER return from L_Level1:
Main

END
```

---

## ⚠️ Important Cautions

### 1. Always Use return

```javascript
// ❌ ERROR - No return
L_Subroutine:
	mes "Doing something";
	// Code continues to next label!

L_AnotherSubroutine:
	mes "Oops!";
	// Executed two subroutines!

// ✅ CORRECT - With return
L_Subroutine:
	mes "Doing something";
	return;  // ← Stop here!

L_AnotherSubroutine:
	mes "Now correct!";
	return;
```

### 2. Variables @temp vs .@local

```javascript
// @temp = Persists after return
callsub(L_Calc);
mes @result;  // ✅ Works!

L_Calc:
	@result = 100;
	return;

// .@local = Dies after return
callsub(L_Calc2);
mes .@result;  // ❌ EMPTY!

L_Calc2:
	.@result = 100;  // Local variable
	return;  // .@result DISAPPEARS!
```

### 3. Nesting Limit

```javascript
// ⚠️ Be careful with many levels
// Limit: ~10-20 levels (depends on server)

callsub(L_1);
  └─ callsub(L_2);
       └─ callsub(L_3);
            └─ callsub(L_4);
                 └─ ... (Stack overflow!)
```

---

## 📚 callsub vs goto

```
CHARACTERISTIC       callsub         goto
══════════════       ═══════         ════
Returns to point     YES             NO
Nestable             YES             NO
Reusable             YES             LIMITED
Organization         BETTER          WORSE
Parameters           YES (getarg)    NO
Call stack           YES             NO

WHEN TO USE:
callsub → Reusable, modular code
goto    → State machines, simple menus
```

---

## 📚 Summary

You learned:

✅ **callsub** - Call subroutines  
✅ **return** - Return to calling point  
✅ **getarg()** - Pass parameters  
✅ **Variables @temp** - Return values  
✅ **Modularity** - Reusable code  
✅ **Nesting** - callsub within callsub  
✅ **Organization** - Clean and maintainable code  
✅ **callsub vs goto** - Differences and uses  

### Mastery Checklist

- [ ] Understand difference between callsub and goto?
- [ ] Use return correctly?
- [ ] Pass parameters with getarg()?
- [ ] Return values with @temp?
- [ ] Create modular code?
- [ ] Avoid excessive nesting?
- [ ] Name subroutines descriptively?

### Best Practices

```
✅ One subroutine = one responsibility
✅ Clear name (L_ValidateLevel, not L_A)
✅ Always use return
✅ Document parameters
✅ Use @temp to return values
✅ Limit nesting to 5 levels
✅ Group related subroutines
```

### Templates

```javascript
// TEMPLATE: Simple subroutine
L_SubroutineName:
	// Code
	return;

// TEMPLATE: With parameters
L_ProcessData:
	.@param1 = getarg(0);
	.@param2 = getarg(1);
	
	// Process
	@result = .@param1 + .@param2;
	
	return;

// TEMPLATE: Validation
L_Validate:
	.@value = getarg(0);
	
	if (.@value < 0) {
		@valid = 0;
		@error$ = "Invalid value!";
	} else {
		@valid = 1;
	}
	
	return;

// TEMPLATE: Apply effect
L_ApplyEffect:
	.@type = getarg(0);
	.@level = getarg(1);
	
	// Logic
	sc_start .@type, 300000, .@level;
	
	@applied = 1;
	return;
```

---

**[→ Next Lesson: callfunc and Global Functions](lesson-13-callfunc.md)**

[← Previous Lesson](lesson-11-labels-goto.md) | [Back to Module](README.md)
