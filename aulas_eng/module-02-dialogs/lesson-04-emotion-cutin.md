# Lesson 04: Emotion and Cutin - Visual Expressions in Dialogs

## 🎯 Lesson Objective

Master the use of `emotion` (facial expressions and icons) and `cutin` (character images) to add visual language to dialogs, creating more immersive, emotional and cinematic experiences.

**Estimated duration:** 2 hours  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-03 (Dialogs, Menus, Input)

---

## 📖 Why Do Emotions and Cutins Matter?

Humans communicate **70% through body language and expressions**, not just words!

### Real World Analogy

```
CONVERSATION ONLY WITH TEXT:    WITH EXPRESSIONS:
├─ "I'm happy."                ├─ 😊 "I'm happy!"
├─ "What a scare!"             ├─ 😱 "What a scare!"
├─ "Thank you."                ├─ 🙏 "Thank you."
└─ Impact: 30%                 └─ Impact: 100%

BOOK vs MOVIE:
Book = Only text               Movie = Visual + Sound
You imagine                    You SEE and FEEL
```

**Emotions and Cutins** = Transform text into cinema!

---

## 💡 `emotion` Command - Expressions and Icons

### What Are Emotions?

**Emotions** are icons/expressions that appear **above** the heads of NPCs or players, like in anime/manga.

```
     ❤️  ← Emotion
    [NPC]
     │││
     └┴┘
```

### Basic Syntax

```javascript
emotion e_<name>;                    // On current NPC
emotion e_<name>, getnpcid(0);       // On explicit NPC
emotion e_<name>, getcharid(3);      // On player
```

### Command Anatomy

```javascript
emotion e_ho;
  │      │  └─ Emotion name (ho = happy)
  │      └─ Mandatory prefix
  └─ Command

// Result:
     😊  ← Appears above NPC
    [NPC]
```

---

## 🎨 Complete Emotion Catalog

### 1. Joy and Positivity

```javascript
e_ho        // 😊 Happy - Simple smile
e_heh       // 😄 Laughing
e_ok        // 👌 OK - Approval gesture
e_lv        // ❤️ Love - Heart
e_lv2       // 💕 Love 2 - Two hearts
e_thx       // 🙏 Thanks - Gratitude
e_heh2      // 😆 Big Laugh
```

**Example:**

```javascript
prontera,150,150,4	script	Vendor	4_M_BARBER	{
	
	emotion e_ho;  // 😊 Friendly smile
	
	mes "[Vendor]";
	mes "Hello! Welcome!";
	next;
	
	mes "[Vendor]";
	mes "We have a sale today!";
	
	emotion e_lv;  // ❤️ Shows love for sale
	next;
	
	mes "[Vendor]";
	mes "Thank you for visiting!";
	
	emotion e_thx;  // 🙏 Thanks
	close;
}
```

### 2. Surprise and Alert

```javascript
e_gasp      // 😮 Gasping - Surprised
e_what      // ❓ What - Confused/Questioning
e_omg       // ❗ Oh My God - Shocked
e_no1       // ❗ Exclamation - Alert/Attention
e_dots      // ... Three Dots - Thoughtful/Suspense
```

**Example:**

```javascript
mes "[Guard]";
mes "Halt!";

emotion e_no1;  // ❗ Alert!
next;

mes "[Guard]";
mes "Did you see the dragon?";

emotion e_omg;  // ❗😱 Shocked
next;

mes "[You]";
mes "(What dragon?)";

emotion e_what, getcharid(3);  // ❓ on PLAYER
```

### 3. Sadness and Melancholy

```javascript
e_sob       // 😢 Sobbing - Crying
e_sob2      // 😭 Crying Loud - Crying hard
e_swt       // 😓 Sweating - Cold sweat
e_swt2      // 😰 Cold Sweat - Nervous sweat
e_hmm       // 🤔 Hmm - Thoughtful
e_gg        // 💀 GG - Defeated/Dead
```

**Example:**

```javascript
mes "[Orphan]";
mes "I lost my family...";

emotion e_sob;  // 😢 Crying
next;

mes "[Orphan]";
mes "Nobody can help me...";

emotion e_sob2;  // 😭 Crying loud
next;

if (select("Help:Ignore") == 1) {
	mes "[Orphan]";
	mes "Thank you!";
	
	emotion e_thx;  // 🙏
} else {
	mes "[Orphan]";
	mes "...";
	
	emotion e_gg;  // 💀 Discouraged
}
```

### 4. Anger and Frustration

```javascript
e_ag        // 😠 Angry - Irritated
e_an        // 😡 Furious
e_dum       // 😤 Pissed - Very angry
e_dots      // 💢 Popping Veins
```

**Example:**

```javascript
mes "[Unsatisfied Customer]";
mes "This is absurd!";

emotion e_ag;  // 😠
next;

mes "[Unsatisfied Customer]";
mes "UNACCEPTABLE!";

emotion e_an;  // 😡 Furious
next;

mes "[You]";
mes "Calm down, I'll fix it...";

emotion e_swt, getcharid(3);  // 😓 You sweating
```

### 5. Others and Specials

```javascript
e_zzz       // 😴 Sleeping
e_bzz       // 💡 Idea - Got an idea
e_ic        // 🧊 Ice - Frozen
e_kis       // 😘 Kiss
e_kis2      // 💋 Kiss Mark - Lipstick mark
e_scissors  // ✌️ Peace/Victory
e_rock      // ✊ Rock (rock-paper-scissors)
e_paper     // 🖐️ Paper
e_cash      // 💰 Cash - Money
e_dice1     // 🎲 Dice (various faces)
```

**Example - Hint-giving NPC:**

```javascript
mes "[Sage]";
mes "Hmm, let me think...";

emotion e_hmm;  // 🤔 Thinking
next;

mes "[Sage]";
mes "Ah! I know!";

emotion e_bzz;  // 💡 Got idea!
next;

mes "[Sage]";
mes "The answer is 42!";
close;
```

---

## 🎬 Emotions on Player vs NPC

### Emotion on NPC (Default)

```javascript
emotion e_ho;  // Appears above NPC that executed
```

### Emotion on Player

```javascript
emotion e_lv, getcharid(3);
//            └─ Player ID
//               Appears above PLAYER
```

### Comparative Example

```javascript
prontera,150,150,4	script	Cupid	4_M_ORIENT01	{
	
	mes "[Cupid]";
	mes "I'll give you luck in love!";
	
	emotion e_lv;  // ❤️ on CUPID
	next;
	
	specialeffect2 EF_BLESSING;
	
	mes "[Cupid]";
	mes "Done! Now you're";
	mes "irresistible!";
	
	emotion e_lv, getcharid(3);  // ❤️ on PLAYER
	next;
	
	mes "[Cupid]";
	mes "Good luck!";
	
	emotion e_scissors;  // ✌️ Victory
	close;
}
```

**Visual result:**

```
STEP 1:          STEP 2:          STEP 3:
  ❤️               ❤️                 ✌️
[Cupid]          [Player]         [Cupid]
```

---

## 🖼️ `cutin` Command - Character Images

### What Are Cutins?

**Cutins** are large character images that appear on screen during dialogs, **visual novel** or Japanese RPG style.

```
┌─────────────────────────────────┐
│ Dialog text here...             │
│                                 │
│                    ┌──────────┐ │
│                    │          │ │
│                    │  IMAGE   │ │← Cutin
│                    │  OF NPC  │ │
│                    │          │ │
│                    └──────────┘ │
└─────────────────────────────────┘
```

### Syntax

```javascript
cutin "file", position;

// Positions:
0 = Bottom left
1 = Bottom center
2 = Bottom right
3 = Screen center (fullscreen)
255 = Close/Remove cutin
```

### Position Visualization

```
POSITION 0 (left):
┌─────────────────────────┐
│ Dialog...               │
│ ┌────┐                  │
│ │IMG │                  │
│ └────┘                  │
└─────────────────────────┘

POSITION 1 (center):
┌─────────────────────────┐
│ Dialog...               │
│      ┌────┐             │
│      │IMG │             │
│      └────┘             │
└─────────────────────────┘

POSITION 2 (right):
┌─────────────────────────┐
│ Dialog...               │
│                  ┌────┐ │
│                  │IMG │ │
│                  └────┘ │
└─────────────────────────┘

POSITION 3 (fullscreen):
┌─────────────────────────┐
│     ┌────────────┐      │
│     │            │      │
│     │   IMAGE    │      │
│     │  FULLSIZE  │      │
│     │            │      │
│     └────────────┘      │
└─────────────────────────┘
```

### Available Cutins

#### Kafras

```javascript
"kafra_01"  // Standard Kafra (purple)
"kafra_02"  // Green Kafra
"kafra_03"  // Blue Kafra
"kafra_04"  // Red Kafra
"kafra_05"  // Orange Kafra
"kafra_06"  // Pink Kafra
"kafra_07"  // Brown Kafra
"kafra_08"  // Black Kafra
"kafra_09"  // Special Kafra
```

#### Classes and NPCs

```javascript
"soldier"       // Soldier
"swordman"      // Swordman
"magician"      // Mage
"archer"        // Archer
"acolyte"       // Acolyte
"merchant"      // Merchant
"thief"         // Thief

"priest"        // Priest
"wizard"        // Wizard
"blacksmith"    // Blacksmith
"hunter"        // Hunter
"assassin"      // Assassin
"knight"        // Knight
```

#### Monsters and Bosses

```javascript
"poring"        // Poring
"drops"         // Drops
"baphomet"      // Baphomet
"osiris"        // Osiris
"drake"         // Drake
"eddga"         // Eddga
```

---

## 📝 Basic Cutin Example

```javascript
prontera,150,150,4	script	Kafra	4_F_KAFRA1	{
	
	// Show cutin on right corner
	cutin "kafra_01", 2;
	
	mes "[Kafra]";
	mes "Welcome to Kafra services!";
	next;
	
	mes "[Kafra]";
	mes "How can I help you today?";
	next;
	
	// ★ CRITICAL: Always close cutin!
	cutin "", 255;
	
	close;
}
```

**⚠️ VERY IMPORTANT:** Always close cutin with `cutin "", 255;` before `close`!

**Common error:**

```javascript
// ❌ WRONG:
cutin "kafra_01", 2;
mes "Hello!";
close;  // ← Cutin gets stuck on screen!

// ✅ CORRECT:
cutin "kafra_01", 2;
mes "Hello!";
cutin "", 255;  // ← Close cutin
close;
```

---

## 🎭 Combining Emotions and Cutins

**The real power is in the combination!**

```javascript
prontera,150,150,4	script	Priestess	4_F_SISTER	{
	
	// Show cutin
	cutin "priest", 2;
	
	mes "[Priestess]";
	mes "Adventurer! I need your help!";
	
	// Add urgency emotion
	emotion e_omg, getnpcid(0);  // ❗😱
	next;
	
	mes "[Priestess]";
	mes "Monsters invaded the temple!";
	mes "They're destroying everything!";
	
	emotion e_sob, getnpcid(0);  // 😢 Crying
	next;
	
	mes "[Priestess]";
	mes "Please, can you save us?";
	next;
	
	// Choice menu
	switch(select("Yes, I'll help!:Sorry, I can't...")) {
		case 1:  // Accept
			emotion e_thx, getnpcid(0);  // 🙏 Thanks
			
			mes "[Priestess]";
			mes "Thank you! May the gods";
			mes "protect you!";
			
			// Emotion on player
			emotion e_lv, getcharid(3);  // ❤️ on player
			next;
			
			mes "[Priestess]";
			mes "Here, take this blessing!";
			
			specialeffect2 EF_BLESSING;
			sc_start SC_BLESSING, 300000, 10;
			break;
		
		case 2:  // Refuse
			emotion e_swt, getnpcid(0);  // 😓 Disappointed
			
			mes "[Priestess]";
			mes "I understand... Too bad...";
			
			emotion e_sob2, getnpcid(0);  // 😭
			break;
	}
	
	// Close cutin
	cutin "", 255;
	close;
}
```

**Example analysis:**
- ✅ Cutin establishes visual
- ✅ Emotions show feelings
- ✅ Emotions on player create connection
- ✅ Synchronized timing
- ✅ Cutin closed correctly

---

## 🎬 Cinematic Techniques

### 1. Cutin Change (Character Switch)

```javascript
mes "[King]";
cutin "king", 2;
mes "Bring me the legendary sword!";
next;

// Switch to another character
cutin "", 255;  // Close previous
cutin "knight", 0;  // Open new (left)

mes "[Knight]";
mes "Yes, Your Majesty!";
next;

cutin "", 255;
```

### 2. Dramatic Sequence

```javascript
mes "[???]";
cutin "baphomet", 3;  // Fullscreen (intimidating)
mes "You... dare challenge me?";

emotion e_an;  // 😡 Furious
next;

mes "[Baphomet]";
mes "DIE!";

specialeffect EF_FIREWALL;
next;

cutin "", 255;
```

### 3. Surprise Revelation

```javascript
mes "[Merchant]";
cutin "merchant", 2;
mes "I have something special for you...";

emotion e_bzz;  // 💡 Idea
next;

mes "[Merchant]";
mes "But... are you prepared?";

emotion e_hmm;  // 🤔
next;

// Reveal identity
cutin "", 255;
cutin "wizard", 2;  // Switch to wizard!

mes "[Grand Wizard]";
mes "Actually, I'm the Grand Wizard!";

emotion e_omg, getcharid(3);  // ❗ Player surprised!
next;

cutin "", 255;
```

---

## 📚 Lesson Summary

You learned:

✅ **emotion** - Visual expressions above head  
✅ **50+ emotions** - All categories  
✅ **Emotion on NPC** - `emotion e_name;`  
✅ **Emotion on player** - `emotion e_name, getcharid(3);`  
✅ **cutin** - Character images  
✅ **4 positions** - 0, 1, 2, 3, 255  
✅ **Always close** - `cutin "", 255;`  
✅ **Combination** - Emotions + Cutins  
✅ **Timing** - Synchronize with dialog  
✅ **Cinematic techniques** - Switch, drama, surprise  

### Professional Usage Checklist

- [ ] Emotions match emotional context?
- [ ] Natural timing (not spam)?
- [ ] Cutins close before close?
- [ ] Uses emotions on player when appropriate?
- [ ] Appropriate cutin position?
- [ ] Doesn't abuse (less is more)?
- [ ] Tests visually in game?

---

## 🔗 Next Steps

**Next Lesson:** Special Effects in Dialogs

You'll learn:
- specialeffect and specialeffect2
- Complete visual effects (fire, ice, light)
- soundeffect (sounds)
- Effect timing
- Create cinematic sequences
- Combine everything for maximum impact

**Prepare for:** Transforming dialogs into cinema!

---

**[→ Next Lesson: Special Effects](lesson-05-special-effects.md)**

[← Previous Lesson](lesson-03-input-prompt.md) | [Back to Module](README.md)
