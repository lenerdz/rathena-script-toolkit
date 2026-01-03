# Lesson 01: Dialog System - mes, next, close

## 🎯 Lesson Objective

Completely master the fundamental dialog commands (`mes`, `next`, `close`, `close2`) and create fluid, natural and professional conversations with players.

**Estimated duration:** 1h 30min  
**Level:** Beginner  
**Prerequisite:** Module 1 complete

---

## 📖 Why Do Dialogs Matter?

Dialogs are the **soul** of an NPC! An NPC without interesting dialog is just decoration on the map.

### Real World Analogy

```
BAD CONVERSATION:          GOOD CONVERSATION:
├─ Monotonous              ├─ Engaging
├─ No pauses               ├─ Natural rhythm
├─ Confusing               ├─ Clear and objective
└─ You lose interest       └─ You want to continue
```

**Well-made dialogs** = Players want to interact more!

---

## 💡 The 3 Fundamental Commands

### 1. `mes` - Display Message

**WHAT IT DOES:**
- Displays text in dialog window
- Accumulates multiple lines
- Supports formatting and colors

**Syntax:**

```javascript
mes "text";
mes expression;
mes "[NPC Name]";
```

**Detailed Operation:**

```javascript
mes "Hello!";
  │    │    └─ Semicolon mandatory
  │    └─ Text in double quotes
  └─ mes command (message)

// Result on screen:
┌──────────────┐
│ Hello!       │
│              │
└──────────────┘
```

**Multiple lines accumulate:**

```javascript
mes "Line 1";
mes "Line 2";
mes "Line 3";

// Result:
┌──────────────┐
│ Line 1       │
│ Line 2       │
│ Line 3       │
└──────────────┘
```

**Character limit:**
- ~255 characters per `mes`
- If exceeded → automatic break
- Better: multiple short `mes`

---

### 2. `next` - Advance to Next Page

**WHAT IT DOES:**
- Displays [Next] button
- Waits for player click
- Clears window and continues

**Syntax:**

```javascript
next;
```

**Visual flow:**

```
CODE:                  PLAYER SCREEN:

mes "Hello!";         ┌──────────────┐
next;                 │ Hello!       │ ← Page 1
                  →   │              │
mes "How are you?";   │   [Next]     │
close;                └──────────────┘
                           ↓ (clicks)
                      ┌──────────────┐
                      │ How are you? │ ← Page 2
                      │              │
                      │  [Close]     │
                      └──────────────┘
```

**When to use `next`:**

```
✓ Split long texts
✓ Create dramatic pauses
✓ Separate different topics
✓ Give time for player to read

✗ DON'T use between each mes (pollution)
✗ DON'T use before close (redundant)
```

---

### 3. `close` - Close Window

**WHAT IT DOES:**
- Closes dialog window
- Returns control to player
- Camera returns to character
- **ALWAYS** needed at the end

**Syntax:**

```javascript
close;
```

**COMMON ERROR - Forgetting close:**

```javascript
// ❌ WRONG:
mes "Hello!";
// ← Window stays open! Player can't move!

// ✅ CORRECT:
mes "Hello!";
close;  // ← Window closes, player can act
```

---

### 4. `close2` - Close Without Camera Return

**WHAT IT DOES:**
- Closes window
- Camera DOESN'T return (stays on NPC)
- Used in special cases

**Difference:**

```
close:                 close2:
- Closes window        - Closes window
- Camera returns       - Camera DOESN'T return
- Use: 99% of cases    - Use: Warps, special events
```

**When to use `close2`:**

```javascript
// Example: Warp (avoids seeing camera return)
mes "I'll take you there!";
close2;  // ← Closes without returning camera
warp "prontera", 150, 150;  // ← Warps immediately

// vs with close:
mes "I'll take you!";
close;  // ← Camera returns briefly (ugly)
warp "prontera", 150, 150;  // ← Player sees transition
```

---

## 🎨 Text Formatting

### Colors

**Format:** `^RRGGBB text ^000000`

```javascript
mes "^FF0000Red^000000";
mes "^00FF00Green^000000";
mes "^0000FFBlue^000000";
mes "^FFD700Gold^000000";
mes "^FF00FFMagenta^000000";
mes "^00FFFFCyan^000000";
```

**Common colors table:**

| Color | Code | Use |
|-----|--------|-----|
| Red | `^FF0000` | Error, danger, warning |
| Green | `^00FF00` | Success, confirmation |
| Blue | `^0000FF` | Information, highlight |
| Gold | `^FFD700` | Special, VIP, rare |
| Gray | `^777777` | Secondary, disabled |
| Black | `^000000` | Normal (reset color) |

**IMPORTANT:** Always close with `^000000` to return to normal!

```javascript
// ❌ WRONG:
mes "^FF0000This text is red";
mes "This text is ALSO red!";  // ← Color leaks!

// ✅ CORRECT:
mes "^FF0000This text is red^000000";
mes "This text is normal.";  // ← Color reset
```

### NPC Name

**Standard:** `[Name]` in first `mes`

```javascript
mes "[Vendor]";
mes "Hello, adventurer!";

// Result:
┌──────────────────┐
│ [Vendor]         │
│ Hello, adventurer│
└──────────────────┘
```

**Why use:**
- Makes it clear who's talking
- Professional
- Official RO standard

### Special Characters

```javascript
// Quotes inside string
mes "He said: \"Hello!\"";
// Result: He said: "Hello!"

// Doesn't work: \n (line break)
mes "Line 1\nLine 2";  // ← \n doesn't work in mes!
// Use multiple mes:
mes "Line 1";
mes "Line 2";
```

---

## 🎭 Professional Dialog Techniques

### 1. Rhythm and Pauses

```javascript
// ❌ ALL AT ONCE (bad):
mes "Hello! Welcome! I sell items! Want to buy? I have potions, weapons, armors and much more! Check my prices!";
close;

// ✅ DIVIDED WITH PAUSES (good):
mes "[Vendor]";
mes "Hello! Welcome to my shop!";
next;

mes "[Vendor]";
mes "I sell various items:";
mes "Potions, weapons, armors...";
next;

mes "[Vendor]";
mes "Want to take a look?";
close;
```

### 2. Natural Dialog

```javascript
// ❌ ROBOTIC:
mes "Initiate healing process.";
mes "Healing complete.";
mes "End.";

// ✅ NATURAL:
mes "[Healer]";
mes "You look hurt!";
mes "Let me take care of that...";
next;

specialeffect2 EF_HEAL;
percentheal 100, 100;

mes "[Healer]";
mes "There! Good as new!";
mes "Take care out there, ok?";
close;
```

### 3. Personality

```javascript
// FORMAL NPC:
mes "[Royal Counselor]";
mes "Your Majesty requires";
mes "your presence at the castle.";
mes "Please attend.";

// CASUAL NPC:
mes "[Peter]";
mes "Hey, dude! What's up?";
mes "Come over here!";

// MYSTERIOUS NPC:
mes "[???]";
mes "...";
mes "You... can you see... the truth?";
mes "...";
```

---

## 📊 Complete Example: Conversational NPC

```javascript
//═══════════════════════════════════════════════════════════
// CONVERSATIONAL NPC - DIDACTIC EXAMPLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Friendly Vendor	4_M_BARBER	{
	
	// ══════ GREETING ══════
	mes "[Vendor]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to my shop!";
	next;
	
	// ══════ INTRODUCTION ══════
	mes "[Vendor]";
	mes "I've been working here for 10 years.";
	mes "I know ^FFD700all the items^000000";
	mes "from this region!";
	next;
	
	// ══════ OFFER ══════
	mes "[Vendor]";
	mes "Today I have a ^00FF00special promotion^000000";
	mes "on potions!";
	next;
	
	mes "[Vendor]";
	mes "^FF0000● Red Potion^000000 - 50z";
	mes "^FFA500● Orange Potion^000000 - 200z";
	mes "^FFFF00● Yellow Potion^000000 - 550z";
	next;
	
	// ══════ QUESTION ══════
	mes "[Vendor]";
	mes "Interested in anything?";
	mes "I can explain more about";
	mes "any item!";
	next;
	
	// ══════ FAREWELL ══════
	mes "[Vendor]";
	mes "Come back whenever you need!";
	mes "I'll be here. ^_^";
	close;
}
```

**Analysis:**
- ✅ Uses `[Name]` on each page
- ✅ Personalizes with player name
- ✅ Uses colors to highlight
- ✅ Divides with `next` at logical points
- ✅ Friendly and natural tone
- ✅ Emoticon at the end (`^_^`)

---

## 📚 Lesson Summary

You learned:

✅ **mes** - Display messages with formatting  
✅ **next** - Create pauses and pages  
✅ **close** - Close window (always!)  
✅ **close2** - Close without returning camera  
✅ **Colors** - Formatting with `^RRGGBB`  
✅ **NPC Name** - Standard `[Name]`  
✅ **Rhythm** - Natural pauses  
✅ **Personality** - Dialog tone  

### Professional Dialog Checklist

- [ ] Uses `[NPC Name]` consistently?
- [ ] Divides long texts with `next`?
- [ ] Always closes with `close`?
- [ ] Uses colors to highlight information?
- [ ] Dialog has natural rhythm?
- [ ] Tone matches NPC personality?
- [ ] Resets colors with `^000000`?

---

## 🔗 Next Steps

**Next Lesson:** Menu System - menu and select

You'll learn:
- Create interactive menus
- `menu` vs `select`
- Process player choices
- Dynamic menus
- Selection validation

**Prepare for:** Giving choices to players!

---

**[→ Next Lesson: Menu and Select](lesson-02-menu-select.md)**

[← Previous Module](../module-01-fundamentals/README.md) | [Back to Module](README.md)

