# Lesson 01: Introduction to Navigation System

## 🎯 Lesson Objective

Understand the fundamentals of the navigation system in rAthena, including coordinates, maps, and the importance of good movement design.

**Estimated duration:** 45 minutes  
**Level:** Beginner

---

## 📖 What is Navigation in rAthena?

Navigation is how players move through your server. It seems simple, but a good navigation system can make the difference between a frustrating server and a pleasant one to play on.

### Why is Navigation Important?

Imagine a new player on your server:
- They want to go to the Poring dungeon
- Don't know where it is
- Don't know the map name
- Get lost trying to get there

**Result:** Frustration and possible server abandonment.

**Solution:** Well-planned navigation system!

---

## 🗺️ Understanding Maps and Coordinates

### Map Structure

Every map in Ragnarok Online has:

1. **Map Name**: Unique identifier (e.g., `prontera`, `geffen`, `pay_dun01`)
2. **Dimensions**: Width and height in cells
3. **Coordinates**: X,Y system ranging from 0,0 to width,height

```
Map: prontera
Dimensions: 400x400
Valid coordinates: X(0-400), Y(0-400)
```

### How Do Coordinates Work?

```
        Y (North)
         ↑
         |
    0,400|         prontera
         |
         |
    0,200|      [Center]
         |
         |
      0,0|________________________→ X (East)
         0        200        400
```

**Important point:** 
- X increases to the RIGHT (East)
- Y increases UPWARD (North)
- Origin (0,0) is at the BOTTOM LEFT corner

### Practical Example

The center of Prontera is approximately at `150,150`:

```javascript
// Teleport player to center
warp "prontera", 150, 150;
```

**Why 150,150?** Because Prontera has ~300x300 usable area, so 150,150 is in the middle.

---

## 🎓 Fundamental Concepts

### 1. Warp vs Teleport

Many people confuse them, but there are differences:

| Warp | Teleport |
|------|----------|
| Scripter controls | Player controls |
| Instantaneous | May have delay |
| Forces movement | Player can cancel |
| Used in NPCs/Events | Used via skills/items |

**In this lesson**: We'll focus on WARP (script-controlled).

### 2. Types of Navigation

#### a) Fixed Warp
Always goes to the same place:
```javascript
warp "geffen", 120, 100;  // Always goes to this coordinate
```

#### b) Random Warp
Coordinate 0,0 = random valid position:
```javascript
warp "prontera", 0, 0;  // Spawns anywhere on the map
```

#### c) Relative Warp
Moves based on current position:
```javascript
// Move 10 cells forward (concept, not real command)
.@x = getmapxy(.@map$, .@x, .@y, 0);
warp .@map$, .@x + 10, .@y;
```

---

## 💡 Why You Need to Understand This?

### Real Scenario 1: Poorly Positioned Warp NPC

```javascript
// BAD: Warp player inside a wall
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 5, 5;  // Coordinate 5,5 might be blocked!
	end;
}
```

**Problem:** Player gets stuck!

**Solution:** Always test coordinates:
```javascript
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;  // Tested and safe coordinate
	end;
}
```

### Real Scenario 2: Lack of Feedback

```javascript
// BAD: No warning
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;
	end;
}
```

**Problem:** Player clicks, gets teleported without knowing what happened.

**Solution:** Always give feedback:
```javascript
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	mes "[Warper]";
	mes "Do you want to go to Geffen?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "Teleporting...";
		close2;
		warp "geffen", 120, 100;
		end;
	}
	
	mes "Ok, see you!";
	close;
}
```

---

## 🔍 Exploring the warp Command

### Basic Syntax

```javascript
warp "map", x, y;
```

### Parameters Explained

1. **"map"**: Destination map name
   - Must be in quotes
   - Case-sensitive
   - Must exist on the server
   
2. **x**: X coordinate (horizontal)
   - Integer number
   - 0 = random position
   - Must be within map limits
   
3. **y**: Y coordinate (vertical)
   - Integer number
   - 0 = random position
   - Must be within map limits

### Commented Examples

```javascript
// Example 1: Fixed warp to Prontera center
warp "prontera", 150, 150;

// Example 2: Random warp in Geffen
warp "geffen", 0, 0;

// Example 3: Warp to dungeon
warp "pay_dun00", 21, 183;  // Pyramid entrance

// Example 4: Warp to PvP
warp "pvp_y_1-1", 0, 0;  // Random spawn in PvP arena
```

---

## ✅ First Practical Script

Let's create your first warp NPC with best practices:

```javascript
//═══════════════════════════════════════════════════════════
// MY FIRST WARPER - TUTORIAL
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	My First Warper	4_M_SAGE_C	{
	// Greeting
	mes "[Warper Tutorial]";
	mes "Hello! I'm a teleport NPC!";
	mes " ";
	mes "I can take you to Geffen.";
	next;
	
	// Explain destination
	mes "[Warper Tutorial]";
	mes "Geffen is the city of mages,";
	mes "located north of Prontera.";
	mes " ";
	mes "Do you want to go there?";
	next;
	
	// Give player choice
	mes "[Warper Tutorial]";
	if (select("Yes, take me!:No, thanks") == 2) {
		mes "No problem!";
		mes "Come back when you want to travel.";
		close;
	}
	
	// Confirm before warping
	mes "[Warper Tutorial]";
	mes "Great! Preparing teleport...";
	mes " ";
	mes "You will be taken to";
	mes "Geffen center!";
	close2;  // Closes window
	
	// Execute warp
	warp "geffen", 120, 100;
	end;
}
```

### 📝 Script Analysis

Let's understand each part:

**1. NPC Header:**
```javascript
prontera,150,150,4	script	My First Warper	4_M_SAGE_C
```
- `prontera` = map where NPC is
- `150,150` = NPC position
- `4` = direction NPC faces
- `My First Warper` = displayed name
- `4_M_SAGE_C` = sprite (appearance)

**2. Informative Dialogue:**
```javascript
mes "[Warper Tutorial]";
mes "Hello! I'm a teleport NPC!";
```
- Always explain what the NPC does
- Use name in brackets to identify speaker

**3. Give Context:**
```javascript
mes "Geffen is the city of mages,";
mes "located north of Prontera.";
```
- Explain WHERE the player is going
- Give useful information about destination

**4. Ask for Confirmation:**
```javascript
if (select("Yes, take me!:No, thanks") == 2) {
```
- ALWAYS give option to cancel
- Use `select()` for simple choices

**5. Feedback Before Warp:**
```javascript
mes "Great! Preparing teleport...";
close2;  // Important: close2 closes AND continues script
```
- `close2` closes window but allows script to continue
- This allows executing `warp` right after

**6. Execute Warp:**
```javascript
warp "geffen", 120, 100;
end;
```
- Warp is executed AFTER closing window
- `end;` terminates script

---

## ⚠️ Common Errors and How to Avoid Them

### Error 1: Using `close` instead of `close2`

```javascript
// WRONG:
mes "Teleporting...";
close;  // ❌ Script stops here!
warp "geffen", 120, 100;  // Never executed
end;

// CORRECT:
mes "Teleporting...";
close2;  // ✅ Closes AND continues
warp "geffen", 120, 100;  // Is executed!
end;
```

### Error 2: Wrong Map Name

```javascript
// WRONG:
warp "Prontera", 150, 150;  // ❌ "Prontera" with capital P doesn't exist!

// CORRECT:
warp "prontera", 150, 150;  // ✅ Lowercase
```

### Error 3: Invalid Coordinates

```javascript
// WRONG:
warp "prontera", 999, 999;  // ❌ Out of bounds!

// CORRECT:
warp "prontera", 150, 150;  // ✅ Within map
// OR
warp "prontera", 0, 0;      // ✅ Random (always safe)
```

### Error 4: No Feedback

```javascript
// BAD:
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;  // ❌ Player is teleported without knowing why
	end;
}

// GOOD:
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	mes "[Warper]";
	mes "Going to Geffen!";
	close2;
	warp "geffen", 120, 100;  // ✅ Player knows what's happening
	end;
}
```

---

## 🎯 Practical Exercise

**Challenge:** Create an NPC that teleports the player to 3 different cities!

**Requirements:**
1. Offer 3 options: Prontera, Geffen, Payon
2. Briefly explain each city
3. Ask for confirmation before teleporting
4. Use safe coordinates (city centers)

**Coordinate Hints:**
- Prontera: 150, 150
- Geffen: 120, 100
- Payon: 152, 75

Try it yourself before seeing the solution in the next lesson!

---

## 📚 Lesson Summary

In this lesson you learned:

✅ What navigation is and why it's important  
✅ How map coordinates work (X,Y system)  
✅ Difference between warp and teleport  
✅ `warp` command syntax  
✅ Importance of `close2` vs `close`  
✅ Best practices: feedback, confirmation, valid coordinates  
✅ Common errors and how to avoid them  

---

## 🔜 Next Lesson

In the next lesson, we'll learn about **Warpers with Menus**, where you'll create NPCs that offer multiple destinations in an organized way!

**Preview:** You'll learn to create elegant menus, organize destinations by category, and even charge teleport fees!

---

## 💭 Reflect

Before proceeding, think about:
- How many warpers do you need on your server?
- Where should they be located?
- Which destinations are most important for new players?
- How to make navigation intuitive?

A good navigation system can be your server's differentiator! 🚀

---

**[→ Next Lesson: Warpers with Menu](lesson-02-warper-menu.md)**

[Back to Module](README.md)
