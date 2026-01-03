# Lesson 06: Viewpoint - Minimap Markers

## 🎯 Lesson Objective

Master the `viewpoint` system to add visual markers on the minimap, creating intuitive navigation systems that guide players to specific locations.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-05

---

## 📖 Why Do Viewpoints Matter?

New players often get **lost** in large maps. Viewpoints are the **visual compass** that guides them!

### Real World Analogy

```
WITHOUT GPS:               WITH GPS:
├─ "Turn on 3rd street"   ├─ 📍 Point on map
├─ Confusing              ├─ Visual and clear
├─ Can make mistakes      ├─ Impossible to miss
└─ Frustrating            └─ Convenient

WITHOUT VIEWPOINT:        WITH VIEWPOINT:
"The bank is to north"    📍 Blue marker on map
```

**Viewpoints** = Visual navigation = Friendly experience!

---

## 💡 `viewpoint` Command - Map Markers

### What Are Viewpoints?

**Viewpoints** are colored markers that appear on the player's **minimap**, indicating important locations.

```
┌─────────────────┐
│   MINIMAP       │
│                 │
│       📍←────── Viewpoint
│     /           │
│   🚶 Player      │
│                 │
└─────────────────┘
```

### Complete Syntax

```javascript
viewpoint action, x, y, id, color;

// Actions:
1 = Add marker
2 = Remove specific marker  
3 = Remove all markers
```

### Command Anatomy

```javascript
viewpoint 1, 150, 180, 1, 0xFF0000;
  │       │  │    │    │  └─ Color (hexadecimal RRGGBB)
  │       │  │    │    └─ Unique ID (1-255)
  │       │  │    └─ Y coordinate
  │       │  └─ X coordinate
  └─ Action (1, 2 or 3)

// RESULT:
// Adds RED marker at coords (150,180)
// with ID 1 (to be able to remove later)
```

---

## 🎨 Color System

### Hexadecimal Colors

```javascript
// Format: 0xRRGGBB
// RR = Red
// GG = Green
// BB = Blue

0xFF0000  // Pure red
0x00FF00  // Pure green
0x0000FF  // Pure blue
```

### Recommended Color Palette

```javascript
// PRIMARY COLORS
0xFF0000  // 🔴 Red - Weapon shop, danger
0x00FF00  // 🟢 Green - Kafra, services
0x0000FF  // 🔵 Blue - Bank, water
0xFFFF00  // 🟡 Yellow - Attention, important

// SPECIAL COLORS
0xFFD700  // 🟡 Gold - VIP locations, rare
0xFF00FF  // 🟣 Magenta - Magic, mystery
0x00FFFF  // 🔷 Cyan - Ice, technology
0xFFA500  // 🟠 Orange - Fire, energy

// MEDIUM TONES
0xFF8C00  // 🟠 Dark Orange - Medium highlight
0x32CD32  // 🟢 Lime Green - Vibrant green
0x1E90FF  // 🔵 Dodger Blue - Light blue
0xFF1493  // 🩷 Deep Pink - Strong pink

// NEUTRAL
0xFFFFFF  // ⚪ White - Universal
0x808080  // ⚫ Gray - Secondary
0x000000  // ⬛ Black - Rare (invisible)
```

### How to Choose Colors

**By Function:**

```javascript
// SERVICES
0x00FF00  // Green - Kafra, Storage
0x0000FF  // Blue - Bank, Zeny
0xFFD700  // Gold - Premium, VIP

// COMMERCE
0xFF0000  // Red - Weapons
0xFFA500  // Orange - Armors
0xFF00FF  // Magenta - Accessories
0x00FFFF  // Cyan - Consumables

// LOCATIONS
0xFFFF00  // Yellow - Center/Square
0x32CD32  // Light green - Parks
0xFF8C00  // Orange - Entrances
```

---

## 📍 Viewpoint Actions

### Action 1: Add Marker

```javascript
viewpoint 1, 150, 180, 1, 0xFF0000;
  └─ Action 1 = ADD

// Adds red marker at (150,180) with ID 1
```

### Action 2: Remove Specific Marker

```javascript
// First add
viewpoint 1, 150, 180, 1, 0xFF0000;

// Then remove THIS marker (ID 1)
viewpoint 2, 150, 180, 1, 0xFF0000;
  └─ Action 2 = REMOVE specific

// Must pass EXACTLY the same parameters!
```

### Action 3: Remove All

```javascript
viewpoint 3, 0, 0, 0, 0;
  └─ Action 3 = CLEAR ALL

// Parameters ignored, can pass 0
// Removes ALL markers from map
```

---

## 🎯 Basic Example: City Guide

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Do you want to see important locations?";
	next;
	
	if (select("Yes, show me:No, thanks") == 2) {
		mes "[Guide]";
		mes "See you later!";
		close;
	}
	
	// ══════ ADD MARKERS ══════
	mes "[Guide]";
	mes "Marking locations...";
	
	viewpoint 1, 132, 217, 1, 0x0000FF;  // Bank (blue)
	viewpoint 1, 175, 185, 2, 0xFF0000;  // Weapons (red)
	viewpoint 1, 143, 165, 3, 0x00FF00;  // Kafra (green)
	viewpoint 1, 156, 360, 4, 0xFFD700;  // Castle (gold)
	
	next;
	
	// ══════ LEGEND ══════
	mes "[Guide]";
	mes "^00FF00═══ Marked Locations ═══^000000";
	mes " ";
	mes "^0000FF●^000000 Bank (north)";
	mes "   Coordinates: (132, 217)";
	mes " ";
	mes "^FF0000●^000000 Weapon Shop (east)";
	mes "   Coordinates: (175, 185)";
	mes " ";
	mes "^00FF00●^000000 Kafra (center)";
	mes "   Coordinates: (143, 165)";
	mes " ";
	mes "^FFD700●^000000 Castle (north)";
	mes "   Coordinates: (156, 360)";
	next;
	
	// ══════ CLEAR OPTION ══════
	mes "[Guide]";
	mes "Do you want to clear the markers?";
	next;
	
	if (select("Yes, clear:No, keep them") == 1) {
		viewpoint 3, 0, 0, 0, 0;  // Clear ALL
		
		mes "[Guide]";
		mes "Markers removed!";
	} else {
		mes "[Guide]";
		mes "OK! The markers will";
		mes "remain on your map.";
	}
	
	close;
}
```

---

## 🔄 Managing Multiple Markers

### System with Unique IDs

```javascript
// Each marker has unique ID for control

// ADD
viewpoint 1, 100, 100, 1, 0xFF0000;  // ID 1 - Red
viewpoint 1, 200, 200, 2, 0x00FF00;  // ID 2 - Green
viewpoint 1, 300, 300, 3, 0x0000FF;  // ID 3 - Blue

// REMOVE ONLY ID 2 (green)
viewpoint 2, 200, 200, 2, 0x00FF00;

// IDs 1 and 3 remain on map!
```

### Example: Selective Location Menu

```javascript
prontera,155,180,4	script	Advanced Guide	4_F_KAFRA1	{
	
	mes "[Guide]";
	mes "What type of location do you want to mark?";
	next;
	
	while (1) {
		mes "[Guide]";
		mes "Choose a category:";
		next;
		
		switch(select(
			"Services:" +
			"Commerce:" +
			"Special Locations:" +
			"Clear All:" +
			"Exit"
		)) {
			
			case 1:  // Services
				mes "[Guide]";
				mes "Marking services...";
				
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Bank
				
				next;
				mes "[Guide]";
				mes "^00FF00●^000000 Kafra";
				mes "^0000FF●^000000 Bank";
				next;
				break;
			
			case 2:  // Commerce
				mes "[Guide]";
				mes "Marking shops...";
				
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Weapons
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armors
				
				next;
				mes "[Guide]";
				mes "^FF0000●^000000 Weapon Shop";
				mes "^FFA500●^000000 Armor Shop";
				next;
				break;
			
			case 3:  // Special
				mes "[Guide]";
				mes "Marking special locations...";
				
				viewpoint 1, 156, 360, 5, 0xFFD700;  // Castle
				viewpoint 1, 150, 150, 6, 0xFF00FF;  // Center
				
				next;
				mes "[Guide]";
				mes "^FFD700●^000000 Castle";
				mes "^FF00FF●^000000 Central Square";
				next;
				break;
			
			case 4:  // Clear
				viewpoint 3, 0, 0, 0, 0;
				
				mes "[Guide]";
				mes "All markers have been";
				mes "removed from the map!";
				next;
				break;
			
			case 5:  // Exit
				mes "[Guide]";
				mes "Goodbye!";
				close;
		}
	}
}
```

---

## 🎨 Integration with Other Elements

### Viewpoint + Emotion

```javascript
mes "[Guide]";
mes "I'll mark the bank!";

emotion e_bzz;  // 💡 Got idea
viewpoint 1, 132, 217, 1, 0x0000FF;

mes "[Guide]";
mes "^0000FFMarked!^000000";
close;
```

### Viewpoint + Visual Effect

```javascript
mes "[Mystic]";
mes "Revealing secret location...";

specialeffect EF_MAGNIFICAT;
sleep2 1000;

viewpoint 1, 200, 200, 1, 0xFFD700;
specialeffect2 EF_CONE;

mes "[Mystic]";
mes "^FFD700Location revealed!^000000";
close;
```

### Viewpoint + Teleport

```javascript
mes "[Kafra]";
mes "I can take you there!";
next;

// Show on map
viewpoint 1, 143, 165, 1, 0x00FF00;

mes "[Kafra]";
mes "This is the location (green).";
mes "Teleport now?";
next;

if (select("Yes:No") == 1) {
	// Clear marker
	viewpoint 3, 0, 0, 0, 0;
	
	// Teleport
	specialeffect2 EF_PORTAL;
	close2;
	warp "prontera", 143, 165;
	end;
}

close;
```

---

## 📊 Complete Example: Professional Guide System

```javascript
//═══════════════════════════════════════════════════════════
// GUIDE SYSTEM WITH VIEWPOINT - COMPLETE
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Prontera Guide	4_F_KAFRA1	{
	
	// ══════ GREETING ══════
	emotion e_ho;
	
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "I'm the official Prontera guide!";
	next;
	
	// ══════ MAIN MENU ══════
	while (1) {
		mes "[Guide]";
		mes "^00FF00Navigation Menu^000000";
		mes "────────────────";
		next;
		
		switch(select(
			"📍 Show All Locations:" +
			"🏦 Services:" +
			"🛒 Commerce:" +
			"🏰 Tourist Spots:" +
			"🧹 Clear Markers:" +
			"❌ Exit"
		)) {
			
			// ══════ OPTION 1: ALL ══════
			case 1:
				mes "[Guide]";
				mes "Marking ALL locations!";
				
				specialeffect EF_CONE;
				
				// Services
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Bank
				
				// Commerce
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Weapons
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armors
				viewpoint 1, 120, 130, 5, 0xFF00FF;  // Potions
				
				// Tourist
				viewpoint 1, 156, 360, 6, 0xFFD700;  // Castle
				viewpoint 1, 150, 150, 7, 0x00FFFF;  // Center
				
				next;
				
				mes "[Guide]";
				mes "^00FF00═══ LEGEND ═══^000000";
				mes " ";
				mes "^FFD700SERVICES:^000000";
				mes "^00FF00●^000000 Kafra (143,165)";
				mes "^0000FF●^000000 Bank (132,217)";
				mes " ";
				mes "^FFD700COMMERCE:^000000";
				mes "^FF0000●^000000 Weapons (175,185)";
				mes "^FFA500●^000000 Armors (165,150)";
				mes "^FF00FF●^000000 Potions (120,130)";
				next;
				
				mes "[Guide]";
				mes "^FFD700TOURIST:^000000";
				mes "^FFD700●^000000 Castle (156,360)";
				mes "^00FFFF●^000000 Square (150,150)";
				next;
				break;
			
			// ══════ OPTION 2: SERVICES ══════
			case 2:
				mes "[Guide]";
				mes "Marking services...";
				
				viewpoint 1, 143, 165, 1, 0x00FF00;
				viewpoint 1, 132, 217, 2, 0x0000FF;
				
				emotion e_no1;
				next;
				
				mes "[Guide]";
				mes "^00FF00●^000000 Kafra - Storage";
				mes "^0000FF●^000000 Bank - Zeny Management";
				next;
				break;
			
			// ══════ OPTION 3: COMMERCE ══════
			case 3:
				mes "[Guide]";
				mes "Marking shops...";
				
				viewpoint 1, 175, 185, 3, 0xFF0000;
				viewpoint 1, 165, 150, 4, 0xFFA500;
				viewpoint 1, 120, 130, 5, 0xFF00FF;
				
				emotion e_cash;
				next;
				
				mes "[Guide]";
				mes "^FF0000●^000000 Weapon Shop";
				mes "^FFA500●^000000 Armor Shop";
				mes "^FF00FF●^000000 Potion Shop";
				next;
				break;
			
			// ══════ OPTION 4: TOURIST ══════
			case 4:
				mes "[Guide]";
				mes "Marking tourist spots...";
				
				viewpoint 1, 156, 360, 6, 0xFFD700;
				viewpoint 1, 150, 150, 7, 0x00FFFF;
				
				emotion e_lv;
				next;
				
				mes "[Guide]";
				mes "^FFD700●^000000 Prontera Castle";
				mes "   King's residence";
				mes " ";
				mes "^00FFFF●^000000 Central Square";
				mes "   Meeting point";
				next;
				break;
			
			// ══════ OPTION 5: CLEAR ══════
			case 5:
				viewpoint 3, 0, 0, 0, 0;
				
				mes "[Guide]";
				mes "All markers have been";
				mes "removed from your map!";
				
				emotion e_ok;
				next;
				break;
			
			// ══════ OPTION 6: EXIT ══════
			case 6:
				emotion e_thx;
				
				mes "[Guide]";
				mes "Thank you for using the";
				mes "guide service!";
				mes " ";
				mes "Come back anytime!";
				close;
		}
	}
}
```

---

## 📚 Lesson Summary

You learned:

✅ **viewpoint** - Map marker system  
✅ **3 actions** - Add (1), Remove (2), Clear (3)  
✅ **Hexadecimal colors** - 0xRRGGBB  
✅ **Unique IDs** - Manage individual markers  
✅ **Legends** - Explain colors to player  
✅ **Integration** - Combine with emotions/effects  
✅ **Complete system** - Navigation menu  

### Professional Viewpoint Checklist

- [ ] Unique IDs for each marker?
- [ ] Meaningful and consistent colors?
- [ ] Clear legend for player?
- [ ] Option to clear markers?
- [ ] Correct coordinates tested?
- [ ] Colors contrast on minimap?
- [ ] Intuitive system to use?

---

## 🔗 Next Steps

**Next Lesson:** Interactive Guide System - Project

You'll learn:
- Integrate ALL previous concepts
- Create complete guide (dialogs + menus + viewpoints + effects)
- Integrated teleport system
- Professional interface
- Complete hands-on project

**Prepare for:** Creating a professional navigation system!

---

**[→ Next Lesson: Interactive Guide - Project](lesson-07-interactive-guide.md)**

[← Previous Lesson](lesson-05-special-effects.md) | [Back to Module](README.md)
