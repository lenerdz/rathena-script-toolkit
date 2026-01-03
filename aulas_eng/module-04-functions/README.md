# Module 4: Functions and System Commands

## 📋 Overview

This module explores in depth the rAthena function system, essential built-in commands, advanced NPC manipulation, time control, randomness, and integration with server systems.

**Estimated workload:** 40-45 hours  
**Level:** Intermediate/Advanced  
**Prerequisite:** Modules 1, 2, and 3

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:

- ✅ Create complex local and global functions
- ✅ Use all essential rAthena commands
- ✅ Manipulate time and dates dynamically
- ✅ Implement randomness systems
- ✅ Control NPCs programmatically
- ✅ Integrate with server events
- ✅ Create reusable libraries
- ✅ Build advanced modular systems

---

## 📚 Module Structure

### Block 1: Advanced Functions (Lessons 1-5)
**Focus:** Master function creation and usage

- **Lesson 01:** Local vs Global Functions
- **Lesson 02:** Parameters and Return
- **Lesson 03:** Recursion
- **Lesson 04:** Higher-Order Functions
- **Lesson 05:** Useful Function Library

### Block 2: Time Commands (Lessons 6-9)
**Focus:** Time and date manipulation

- **Lesson 06:** gettime and Timestamps
- **Lesson 07:** Temporal Events
- **Lesson 08:** Cooldowns and Timers
- **Lesson 09:** Calendar System

### Block 3: Randomness (Lessons 10-12)
**Focus:** Generation and control of random numbers

- **Lesson 10:** rand and Probabilities
- **Lesson 11:** String Functions
- **Lesson 12:** Array Functions

### Block 4: Mathematics (Lesson 13)
**Focus:** Advanced calculations

- **Lesson 13:** Mathematics and Calculations

### Block 5: Validation and Error Handling (Lessons 14-15)
**Focus:** Secure and robust code

- **Lesson 14:** Validation and Sanitization
- **Lesson 15:** Error Handling

### Block 6: Quality and Optimization (Lessons 16-19)
**Focus:** Professional code

- **Lesson 16:** Debug and Testing
- **Lesson 17:** Performance and Optimization
- **Lesson 18:** Patterns and Best Practices
- **Lesson 19:** Refactoring

### Block 7: Final Project (Lesson 20)
**Focus:** Complete integration

- **Lesson 20:** Project - Complete Economy System

---

## 🗺️ Concept Map

```
FUNCTIONS
├─ Local (callsub)
│  ├─ Parameters
│  ├─ Return
│  └─ Scope
│
├─ Global (callfunc)
│  ├─ Libraries
│  ├─ Reusability
│  └─ Modularity
│
└─ Advanced
   ├─ Recursion
   ├─ Higher-Order
   └─ Closures (simulated)

TIME
├─ gettime()
│  ├─ Year, Month, Day
│  ├─ Hour, Minute, Second
│  └─ Day of week
│
├─ gettimetick()
│  ├─ Timestamps
│  └─ Differences
│
└─ Applications
   ├─ Temporal events
   ├─ Cooldowns
   └─ Calendar

RANDOMNESS
├─ rand()
│  ├─ Intervals
│  └─ Seed
│
├─ Probabilities
│  ├─ Percentages
│  ├─ Weights
│  └─ Distribution
│
└─ Applications
   ├─ Loot tables
   ├─ Draws
   └─ Random spawn

STRINGS
├─ Manipulation
├─ Formatting
├─ Parsing
└─ Validation

ARRAYS
├─ Searching
├─ Sorting
├─ Filtering
└─ Transformation

MATHEMATICS
├─ Basic operations
├─ Advanced formulas
├─ Game calculations
└─ Economy

VALIDATION
├─ Input
├─ Resources
├─ State
└─ Permissions

ERROR HANDLING
├─ Try-catch pattern
├─ Logging
├─ Recovery
└─ Transactions

QUALITY
├─ Debug
├─ Testing
├─ Performance
├─ Patterns
└─ Refactoring
```

---

## 💡 Key Concepts

### 1. Functions
Reusable blocks of code that can receive parameters and return values.

### 2. Timestamps
Numerical representation of date/time for temporal calculations.

### 3. Controlled Randomness
Generation of pseudo-random numbers with specific distribution.

### 4. String Manipulation
Advanced text processing and formatting.

### 5. Array Operations
Efficient data structure manipulation.

### 6. Mathematics
Complex calculations and formulas.

### 7. Validation
Input verification and data sanitization.

### 8. Error Handling
Robust error management and recovery.

### 9. Code Quality
Debug, testing, performance, and refactoring.

---

## 🎯 Integrative Project

Throughout the module, you will build components for the **Complete Economy System**:

### Components:
1. **Function Library** (Lessons 1-5)
   - Utility functions
   - Validations
   - Formatting

2. **Time System** (Lessons 6-9)
   - Time-based events
   - Daily reset
   - Event calendar

3. **Randomness System** (Lesson 10)
   - Random generation
   - Probabilities
   - Dynamic rewards

4. **String System** (Lesson 11)
   - Text manipulation
   - Formatting
   - Parsing

5. **Array System** (Lesson 12)
   - Data structures
   - Searching/Sorting
   - Transformation

6. **Mathematics** (Lesson 13)
   - Calculations
   - Formulas
   - Economy

7. **Validation** (Lesson 14)
   - Input validation
   - Sanitization
   - Security

8. **Error Handling** (Lesson 15)
   - Robustness
   - Recovery
   - Logging

9. **Quality** (Lessons 16-19)
   - Debug
   - Testing
   - Performance
   - Patterns
   - Refactoring

10. **Final Integration** (Lesson 20)
    - Complete economy
    - Dynamic shop
    - Bank system
    - Stock market

---

## 📊 Main Module Commands

### Functions
```javascript
callsub(L_Label, args...)      // Call local subroutine
callfunc("Name", args...)      // Call global function
return value;                   // Return from function
getarg(index, default)          // Get argument
```

### Time
```javascript
gettime(type)                   // Get date/time
gettimetick(type)               // Get timestamp
sleep(ms)                       // Pause execution
sleep2(ms)                      // Pause (non-blocking)
```

### Randomness
```javascript
rand(min, max)                  // Random number
rand(max)                       // 0 to max-1
```

### Strings
```javascript
getstrlen(str)                  // String length
substr(str, pos, len)           // Substring
strtoupper(str)                 // To uppercase
strtolower(str)                 // To lowercase
```

### Arrays
```javascript
setarray arr[0], ...            // Set array
getarraysize(arr)               // Array size
deletearray arr[idx], count     // Delete elements
copyarray dest[0], src[0], count // Copy array
```

---

## 🔧 Tools and Resources

### Debug
- Log system
- Automated tests
- Assertions

### Libraries
- Mathematical functions
- Text formatting
- Validations

### Design Patterns
- Factory (object creation)
- Strategy (behaviors)
- Singleton (global state)

---

## ✅ Completion Criteria

To consider the module complete, you must:

- [ ] Create local and global functions
- [ ] Implement utility library
- [ ] Master time manipulation
- [ ] Create cooldown system
- [ ] Implement string manipulation
- [ ] Implement array operations
- [ ] Master mathematics and calculations
- [ ] Implement validation system
- [ ] Implement error handling
- [ ] Master debug and testing
- [ ] Optimize performance
- [ ] Apply design patterns
- [ ] Refactor code
- [ ] Complete integrated final project

---

## 📈 Difficulty Progression

```
Lessons 1-5:   ████░░░░░░  Intermediate
Lessons 6-10:  █████░░░░░  Intermediate
Lessons 11-13: ██████░░░░  Intermediate/Advanced
Lessons 14-15: ███████░░░  Advanced
Lessons 16-20: ████████░░  Advanced
```

---

## 🎓 Important Prerequisites

Before starting, make sure you master:
- Loops and conditionals (Module 3)
- Arrays and strings (Module 3)
- Variable scope (Module 3)
- Basic debugging (Module 3)

---

## 🚀 Let's Begin!

**Next step:** [Lesson 01 - Local vs Global Functions](lesson-01-local-global-functions.md)

---

**Good luck and happy learning!** 💪🔥
