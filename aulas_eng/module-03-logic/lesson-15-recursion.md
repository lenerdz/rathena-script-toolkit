# Lesson 15: Recursion (Recursive Functions)

## Context & Objective

Recursion is when a function calls itself. Useful for problems that divide into similar subproblems.

**Duration**: 1h 30min

---

## Basic Concept

```javascript
function	script	F_Countdown	{
    .@num = getarg(0);
    
    if (.@num <= 0) {
        mes "BOOM!";
        return;
    }
    
    mes .@num;
    
    // Calls itself with num - 1
    callfunc("F_Countdown", .@num - 1);
    return;
}

// Usage:
callfunc("F_Countdown", 5);
// Output: 5, 4, 3, 2, 1, BOOM!
```

---

## Base Case (Important!)

**ALWAYS** have a stopping condition, or you'll have an infinite loop!

### ❌ WITHOUT base case (ERROR!)

```javascript
function	script	F_Bad	{
    .@n = getarg(0);
    mes .@n;
    callfunc("F_Bad", .@n - 1);  // Never stops!
    return;
}
```

### ✅ WITH base case

```javascript
function	script	F_Good	{
    .@n = getarg(0);
    
    if (.@n <= 0) return;  // BASE CASE!
    
    mes .@n;
    callfunc("F_Good", .@n - 1);
    return;
}
```

---

## Classic Examples

### Factorial

```javascript
function	script	F_Factorial	{
    .@n = getarg(0);
    
    // Base case
    if (.@n <= 1) {
        return 1;
    }
    
    // Recursion
    return .@n * callfunc("F_Factorial", .@n - 1);
}

// 5! = 5 × 4 × 3 × 2 × 1 = 120
.@result = callfunc("F_Factorial", 5);
mes "5! = " + .@result;  // 120
```

**How it works:**
```
F_Factorial(5)
= 5 * F_Factorial(4)
= 5 * (4 * F_Factorial(3))
= 5 * (4 * (3 * F_Factorial(2)))
= 5 * (4 * (3 * (2 * F_Factorial(1))))
= 5 * (4 * (3 * (2 * 1)))
= 5 * (4 * (3 * 2))
= 5 * (4 * 6)
= 5 * 24
= 120
```

### Fibonacci

```javascript
function	script	F_Fibonacci	{
    .@n = getarg(0);
    
    // Base cases
    if (.@n <= 0) return 0;
    if (.@n == 1) return 1;
    
    // Recursion
    return callfunc("F_Fibonacci", .@n - 1) + 
           callfunc("F_Fibonacci", .@n - 2);
}

// Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21...
for (.@i = 0; .@i < 10; .@i++) {
    mes "Fib(" + .@i + ") = " + callfunc("F_Fibonacci", .@i);
}
```

### Power

```javascript
function	script	F_Power	{
    .@base = getarg(0);
    .@exp = getarg(1);
    
    // Base case
    if (.@exp == 0) return 1;
    
    // Recursion
    return .@base * callfunc("F_Power", .@base, .@exp - 1);
}

// 2^5 = 32
mes "2^5 = " + callfunc("F_Power", 2, 5);
```

---

## Project: Skill Tree System

```javascript
//===== Recursive Skill Tree =====

prontera,150,150,4	script	Skill Tree	4_M_SAGE	{
    mes "[Skill Tree]";
    mes "I'll show prerequisites!";
    next;
    
    mes "[Skill Tree]";
    mes "Which skill do you want to check?";
    
    switch(select("Magnum Break:Bowling Bash:Brandish Spear")) {
    case 1:
        callfunc("F_ShowSkillTree", "Magnum Break", 1);
        break;
    case 2:
        callfunc("F_ShowSkillTree", "Bowling Bash", 2);
        break;
    case 3:
        callfunc("F_ShowSkillTree", "Brandish Spear", 3);
        break;
    }
    
    close;
}

function	script	F_ShowSkillTree	{
    .@skill_name$ = getarg(0);
    .@depth = getarg(1, 0);  // Depth (for indentation)
    
    // Indentation based on depth
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "• " + .@skill_name$;
    
    // Check prerequisites and call recursively
    switch (.@skill_name$) {
    case "Magnum Break":
        callfunc("F_ShowSkillTree", "Bash", .@depth + 1);
        break;
        
    case "Bash":
        callfunc("F_ShowSkillTree", "Swordsman Training", .@depth + 1);
        break;
        
    case "Bowling Bash":
        callfunc("F_ShowSkillTree", "Magnum Break", .@depth + 1);
        callfunc("F_ShowSkillTree", "Provoke", .@depth + 1);
        break;
        
    case "Provoke":
        callfunc("F_ShowSkillTree", "Swordsman Training", .@depth + 1);
        break;
        
    case "Brandish Spear":
        callfunc("F_ShowSkillTree", "Pierce", .@depth + 1);
        callfunc("F_ShowSkillTree", "Spear Stab", .@depth + 1);
        break;
        
    case "Pierce":
        callfunc("F_ShowSkillTree", "Spear Mastery", .@depth + 1);
        break;
        
    case "Spear Stab":
        callfunc("F_ShowSkillTree", "Spear Mastery", .@depth + 1);
        break;
        
    case "Spear Mastery":
        callfunc("F_ShowSkillTree", "Knight Training", .@depth + 1);
        break;
        
    // Base cases (no prerequisites)
    case "Swordsman Training":
    case "Knight Training":
        // Don't call recursion (end of tree)
        break;
    }
    
    return;
}
```

**Example output (Bowling Bash):**
```
• Bowling Bash
  • Magnum Break
    • Bash
      • Swordsman Training
  • Provoke
    • Swordsman Training
```

---

## Project: Directory System

```javascript
//===== File System Browser =====

prontera,155,150,4	script	File Browser	4_M_MANAGER	{
    mes "[File Browser]";
    mes "Folder structure:";
    next;
    
    mes "[System]";
    callfunc("F_ShowDirectory", "/", 0);
    
    close;
}

function	script	F_ShowDirectory	{
    .@path$ = getarg(0);
    .@depth = getarg(1);
    
    // Indentation
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "📁 " + .@path$;
    
    // Simulate folder structure
    switch (.@path$) {
    case "/":
        callfunc("F_ShowDirectory", "npc", .@depth + 1);
        callfunc("F_ShowDirectory", "db", .@depth + 1);
        callfunc("F_ShowDirectory", "conf", .@depth + 1);
        break;
        
    case "npc":
        callfunc("F_ShowDirectory", "custom", .@depth + 1);
        callfunc("F_ShowDirectory", "pre-re", .@depth + 1);
        callfunc("F_ShowFile", "scripts_custom.conf", .@depth + 1);
        break;
        
    case "custom":
        callfunc("F_ShowFile", "healer.txt", .@depth + 1);
        callfunc("F_ShowFile", "warper.txt", .@depth + 1);
        break;
        
    case "pre-re":
        callfunc("F_ShowDirectory", "quests", .@depth + 1);
        callfunc("F_ShowDirectory", "merchants", .@depth + 1);
        break;
        
    case "quests":
        callfunc("F_ShowFile", "eden.txt", .@depth + 1);
        callfunc("F_ShowFile", "job_quests.txt", .@depth + 1);
        break;
        
    case "merchants":
        callfunc("F_ShowFile", "shops.txt", .@depth + 1);
        break;
        
    case "db":
        callfunc("F_ShowFile", "item_db.yml", .@depth + 1);
        callfunc("F_ShowFile", "mob_db.yml", .@depth + 1);
        break;
        
    case "conf":
        callfunc("F_ShowFile", "battle.conf", .@depth + 1);
        callfunc("F_ShowFile", "char.conf", .@depth + 1);
        break;
    }
    
    return;
}

function	script	F_ShowFile	{
    .@filename$ = getarg(0);
    .@depth = getarg(1);
    
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "📄 " + .@filename$;
    return;
}
```

**Output:**
```
📁 /
  📁 npc
    📁 custom
      📄 healer.txt
      📄 warper.txt
    📁 pre-re
      📁 quests
        📄 eden.txt
        📄 job_quests.txt
      📁 merchants
        📄 shops.txt
    📄 scripts_custom.conf
  📁 db
    📄 item_db.yml
    📄 mob_db.yml
  📁 conf
    📄 battle.conf
    📄 char.conf
```

---

## Recursion Cautions

### ⚠️ Depth Limit

rAthena has a stack call limit (~100-200). Avoid very deep recursions!

### ❌ BAD: Inefficient recursion (Fibonacci)

```javascript
// Calculates F(5) → calls F(4) + F(3)
// F(4) → calls F(3) + F(2)
// F(3) is calculated TWICE!
// Very slow for n > 20
callfunc("F_Fibonacci", 30);  // SLOW!
```

### ✅ GOOD: Use iteration when possible

```javascript
function	script	F_FibonacciIterative	{
    .@n = getarg(0);
    
    if (.@n <= 0) return 0;
    if (.@n == 1) return 1;
    
    .@prev = 0;
    .@curr = 1;
    
    for (.@i = 2; .@i <= .@n; .@i++) {
        .@next = .@prev + .@curr;
        .@prev = .@curr;
        .@curr = .@next;
    }
    
    return .@curr;
}

callfunc("F_FibonacciIterative", 30);  // FAST!
```

---

## Summary

✅ Function calls itself  
✅ ALWAYS have base case  
✅ Useful for tree structures  
✅ Watch out for depth  
✅ Consider iteration when possible  
✅ Use for naturally recursive problems  

---

**[→ Next Lesson: Advanced Arrays](lesson-16-advanced-arrays.md)**

[← Previous Lesson](lesson-14-variable-scope.md) | [Back to Module](README.md)
