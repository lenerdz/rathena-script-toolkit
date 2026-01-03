# Lesson 05: Savepoint and Return System

## 🎯 Lesson Objective

Understand and implement the savepoint (save point) system and return commands, essential for player experience.

**Estimated duration:** 1 hour  
**Level:** Intermediate

---

## 📖 What is Savepoint?

**Savepoint** is the location where the player "reappears" when:
- Dies in combat
- Uses Butterfly Wing item
- Uses `@go 0` command (if allowed)
- Logout and login again (on some servers)

### Why is Savepoint Important?

Imagine these scenarios:

**Without Save System:**
- Player explores dungeon far away
- Dies to a boss
- Reappears... where? (bug!)

**With Save System:**
- Player saves in Prontera
- Dies in dungeon
- Returns to Prontera (safe!)

**Savepoint is the game's "checkpoint"!**

---

## 💾 Basic Command: `savepoint`

### Syntax:

```javascript
savepoint "map", x, y;
```

**Function:** Defines where player will reappear.

### Simple Example:

```javascript
prontera,150,150,4	script	Save Point	4_M_SAGE_C	{
	mes "[Save Point]";
	mes "Do you want to save your location?";
	next;
	
	if (select("Yes:No") == 1) {
		// Save in Prontera
		savepoint "prontera", 150, 150;
		
		mes "[Save Point]";
		mes "Location saved!";
		mes " ";
		mes "If you die, you'll return";
		mes "to this point.";
	}
	
	close;
}
```

**What happens:**
1. Player clicks NPC
2. Confirms they want to save
3. Savepoint is set to Prontera 150,150
4. Upon death, reappears there!

---

## 🎓 How Does It Work Internally?

When you use `savepoint`, the server saves 3 pieces of information in the player's account:

```
last_map: "prontera"
last_x: 150
last_y: 150
```

This information is **permanent** (saved in database).

### Visualization:

```
Player explores world
         ↓
   Saves in Prontera (savepoint)
         ↓
   Goes to dangerous Dungeon
         ↓
      Dies! ☠️
         ↓
   System reads: last_map, last_x, last_y
         ↓
   Respawn in Prontera!
```

---

## 🏥 Strategic Save NPC

Let's create a save NPC that explains everything to the player:

```javascript
//═══════════════════════════════════════════════════════════
// EXPLANATORY SAVE POINT NPC
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Save Assistant	4_F_SISTER	{
	
	mes "[Save Assistant]";
	mes "Hello! I'm responsible for";
	mes "managing your ^0000FFSave Point^000000.";
	next;
	
	// Explain concept
	mes "[Save Assistant]";
	mes "^0000FFSave Point^000000 is the location where";
	mes "you return when:";
	mes " ";
	mes "• ^FF0000Die in combat^000000";
	mes "• Use ^0080FFButterfly Wing^000000";
	mes "• Logout (in some cases)";
	next;
	
	// Check current save
	mes "[Save Assistant]";
	mes "Want to see your current save?";
	next;
	
	if (select("Yes:No") == 1) {
		// Get current save
		.@save_map$ = getsavepoint(0);
		.@save_x = getsavepoint(1);
		.@save_y = getsavepoint(2);
		
		mes "[Save Assistant]";
		mes "^00FF00Current Save Point:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Map: ^0000FF" + .@save_map$ + "^000000";
		mes "Coordinates: ^0000FF" + .@save_x + ", " + .@save_y + "^000000";
		next;
	}
	
	// Offer to save here
	mes "[Save Assistant]";
	mes "Do you want to save here in Prontera?";
	mes " ";
	mes "Safe and central location!";
	next;
	
	if (select("Yes, save:No") == 1) {
		savepoint "prontera", 150, 150;
		
		mes "[Save Assistant]";
		mes "✓ Save Point defined!";
		mes " ";
		mes "Now you'll return here";
		mes "if something happens.";
		mes " ";
		mes "Good adventure!";
	} else {
		mes "[Save Assistant]";
		mes "Ok! Your previous save";
		mes "remains unchanged.";
	}
	
	close;
}
```

**New feature:** `getsavepoint()` command!

---

## 🔍 Command `getsavepoint()`

Allows **reading** the player's current savepoint.

### Syntax:

```javascript
getsavepoint(type);
```

**Types:**
- `0` = Map name (string)
- `1` = X coordinate (int)
- `2` = Y coordinate (int)

### Complete Example:

```javascript
prontera,155,150,4	script	Save Info	4_M_SAGE_C	{
	// Read information
	.@map$ = getsavepoint(0);
	.@x = getsavepoint(1);
	.@y = getsavepoint(2);
	
	mes "[Save Info]";
	mes "Your Save Point:";
	mes " ";
	mes "Map: " + .@map$;
	mes "X: " + .@x;
	mes "Y: " + .@y;
	mes " ";
	mes "If you die, you'll return there!";
	close;
}
```

---

## 🎨 Complete System: Save Points Network

Let's create saves in multiple cities:

```javascript
//═══════════════════════════════════════════════════════════
// SAVE POINTS NETWORK
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════
// PRONTERA
// ═══════════════════════════════════════
prontera,150,150,4	script	Save - Prontera	4_F_SISTER	{
	callsub(L_SaveMenu, "prontera", 150, 150, "Prontera");
	end;
}

// ═══════════════════════════════════════
// GEFFEN
// ═══════════════════════════════════════
geffen,120,100,4	script	Save - Geffen	4_F_SISTER	{
	callsub(L_SaveMenu, "geffen", 120, 100, "Geffen");
	end;
}

// ═══════════════════════════════════════
// PAYON
// ═══════════════════════════════════════
payon,152,75,4	script	Save - Payon	4_F_SISTER	{
	callsub(L_SaveMenu, "payon", 152, 75, "Payon");
	end;
}

// ═══════════════════════════════════════
// SHARED SUBROUTINE
// ═══════════════════════════════════════
L_SaveMenu:
	.@map$ = getarg(0);
	.@x = getarg(1);
	.@y = getarg(2);
	.@name$ = getarg(3);
	
	mes "[Save Point - " + .@name$ + "]";
	mes "Save your location here?";
	next;
	
	// Check if already saved here
	if (getsavepoint(0) == .@map$ && 
	    getsavepoint(1) == .@x && 
	    getsavepoint(2) == .@y) {
		mes "[Save Point - " + .@name$ + "]";
		mes "You're already saved here!";
		close;
	}
	
	mes "[Save Point - " + .@name$ + "]";
	mes "By saving here, you'll return";
	mes "to ^0000FF" + .@name$ + "^000000 if you die.";
	next;
	
	if (select("Save here:Cancel") == 1) {
		savepoint .@map$, .@x, .@y;
		
		mes "[Save Point - " + .@name$ + "]";
		mes "✓ ^00FF00Saved successfully!^000000";
		mes " ";
		mes "Save Point updated to:";
		mes "^0000FF" + .@name$ + "^000000";
	}
	
	close;
```

**Advantages:**
- Reusable code
- Easy to add new cities
- Checks if already saved there
- Consistent interface

---

## 🚀 Command `save` (Short Alternative)

There's a shorter alias:

```javascript
save;  // Saves at player's current location
```

**Example:**
```javascript
prontera,150,150,4	script	Quick Save	4_M_SAGE_C	{
	mes "Saving here...";
	close2;
	
	// Get current position and save
	getmapxy(.@map$, .@x, .@y, 0);
	savepoint .@map$, .@x, .@y;
	
	// Or simply:
	// save;  // Does the same thing!
	
	end;
}
```

**Difference:**
- `save` = saves current position
- `savepoint` = choose position manually

---

## 💡 Practical Use Cases

### Case 1: Auto-Save When Entering City

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-SAVE WHEN ENTERING PRONTERA
//═══════════════════════════════════════════════════════════

-	script	AutoSave_Prontera	-1,{
end;

OnPCLoadMapEvent:
	// Check if entered Prontera
	if (strcharinfo(3) == "prontera") {
		// First time here?
		if (#prontera_save == 0) {
			#prontera_save = 1;
			
			savepoint "prontera", 150, 150;
			
			announce "Save Point set to Prontera!", bc_self | bc_blue;
		}
	}
	end;
}
```

**How it works:**
- `OnPCLoadMapEvent` = executed when entering any map
- Checks if it's Prontera
- If first time (#prontera_save == 0), saves
- Marks as saved (#prontera_save = 1)

### Case 2: Save Before Dangerous Boss

```javascript
//═══════════════════════════════════════════════════════════
// SAVE BEFORE BOSS FIGHT
//═══════════════════════════════════════════════════════════

boss_room,50,50,4	script	Warning Sign	4_BOARD3	{
	mes "[⚠️ WARNING]";
	mes "BOSS area ahead!";
	mes " ";
	mes "Recommended to save before.";
	next;
	
	mes "[⚠️ WARNING]";
	mes "Do you want to save here?";
	next;
	
	if (select("Yes, better save:No, going straight") == 1) {
		savepoint "boss_room", 50, 50;
		
		mes "[✓ Save Point]";
		mes "Saved! If you die,";
		mes "you'll return here (before boss).";
	}
	
	close;
}
```

**Benefit:** Player doesn't need to walk everything again!

### Case 3: VIP Exclusive Save

```javascript
//═══════════════════════════════════════════════════════════
// VIP SAVE POINT
//═══════════════════════════════════════════════════════════

vip_room,50,50,4	script	VIP Save	4_F_KAFRA6	{
	// Check VIP
	if (#vip_status == 0) {
		mes "[VIP Save]";
		mes "This save point is exclusive";
		mes "for VIP members.";
		close;
	}
	
	mes "[VIP Save]";
	mes "Welcome, ^FF0000VIP^000000!";
	mes " ";
	mes "This is an exclusive save point";
	mes "in the VIP room.";
	next;
	
	savepoint "vip_room", 50, 50;
	
	mes "[VIP Save]";
	mes "✓ Saved in VIP room!";
	mes " ";
	mes "You'll return here upon death.";
	close;
}
```

---

## ⚠️ Important Precautions

### 1. Don't Save in Dangerous Locations!

```javascript
// BAD:
savepoint "pvp_room", 50, 50;  // ❌ Will die again!
```

**Problem:** Player dies, respawns in PvP, dies again = infinite loop!

**Solution:** Save in SAFE locations only.

### 2. Valid Coordinates

```javascript
// BAD:
savepoint "prontera", 999, 999;  // ❌ Outside map!
```

**Result:** Player may get stuck or error!

**Solution:** Always test coordinates first.

### 3. Map Must Exist

```javascript
// BAD:
savepoint "map_that_doesnt_exist", 100, 100;  // ❌
```

**Result:** Error when dying/relogging!

---

## 🎯 Advanced System: Save with History

Let's create a system that remembers last saves:

```javascript
//═══════════════════════════════════════════════════════════
// SAVE SYSTEM WITH HISTORY
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Save Manager	4_F_KAFRA6	{
	
	mes "[Save Manager]";
	mes "Advanced save manager!";
	next;
	
	while (1) {
		mes "[Save Manager]";
		mes "^00FF00Current Save:^000000";
		mes getsavepoint(0) + " (" + getsavepoint(1) + "," + getsavepoint(2) + ")";
		mes " ";
		mes "What do you want to do?";
		next;
		
		switch(select("Save Here:View Info:Save in Other City:Exit")) {
			case 1:  // Save here
				getmapxy(.@map$, .@x, .@y, 0);
				savepoint .@map$, .@x, .@y;
				
				// Save in history
				#save_history_1$ = #save_history_0$;
				#save_history_0$ = .@map$ + " (" + .@x + "," + .@y + ")";
				
				mes "[Save Manager]";
				mes "✓ Saved!";
				next;
				break;
				
			case 2:  // View info
				mes "[Save Manager]";
				mes "^0000FFSave History:^000000";
				mes "━━━━━━━━━━━━━━━━━━━━";
				mes " ";
				mes "Current: " + #save_history_0$;
				if (#save_history_1$ != "")
					mes "Previous: " + #save_history_1$;
				next;
				break;
				
			case 3:  // City menu
				mes "[Save Manager]";
				mes "Choose city:";
				next;
				
				switch(select("Prontera:Geffen:Payon:Back")) {
					case 1: savepoint "prontera", 150, 150; break;
					case 2: savepoint "geffen", 120, 100; break;
					case 3: savepoint "payon", 152, 75; break;
					case 4: break;
				}
				
				if (@menu != 4) {
					mes "✓ Save updated!";
					next;
				}
				break;
				
			case 4:  // Exit
				mes "[Save Manager]";
				mes "See you!";
				close;
		}
	}
}
```

---

## 📚 Lesson Summary

You learned:

✅ What savepoint is and why it's important  
✅ `savepoint` command to define return point  
✅ `getsavepoint()` command to read current save  
✅ Create save NPCs in multiple cities  
✅ Auto-save when entering maps  
✅ Special saves (boss, VIP)  
✅ Precautions with dangerous locations  
✅ Save history system  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Advanced Navigation Commands**, including `warpparty`, `warpguild`, `areawarp` and much more!

---

**[→ Next Lesson: Advanced Navigation](lesson-06-navegacao-avancada.md)**

[← Previous Lesson](lesson-04-warp-portals.md) | [Back to Module](README.md)
