# Lesson 05: Special Effects in Dialogs

## 🎯 Lesson Objective

Master the use of visual effects (`specialeffect`), sound effects (`soundeffect`) and other techniques to create cinematic and immersive dialogs that capture player attention.

**Estimated duration:** 2 hours  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-04

---

## 📖 Why Do Special Effects Matter?

Effects transform **static** dialogs into **dynamic** experiences!

### Real World Analogy

```
THEATER vs CINEMA:

THEATER:                 CINEMA:
├─ Fixed scenery        ├─ Visual effects
├─ Only actors          ├─ CGI, explosions
├─ Ambient sound        ├─ Soundtrack
└─ Limited              └─ Unlimited

SIMPLE DIALOG:          WITH EFFECTS:
"You were healed"       ✨ "You were healed" + green light
"Explosion!"            💥 "Explosion!" + visual effect
"Level up!"             🎉 "Level up!" + sound + effect
```

**Effects** = Visual/sound feedback = Memorable experience!

---

## 💡 `specialeffect` Command - Effects on NPC

### Syntax

```javascript
specialeffect EF_<name>;                // On NPC
specialeffect EF_<name>, AREA, "<npc>"; // On specific NPC
```

### What It Does

**Displays a visual effect** that appears **once** at the NPC's position.

```
    ✨ ← Visual effect
   [NPC]
    │││
```

**Difference from emotion:**
- **emotion** = Icon that stays for a time (expression)
- **specialeffect** = Animation that plays and disappears (action)

---

## 🎨 Visual Effect Categories

### 1. Healing and Buffs

```javascript
EF_HEAL            // ✨ Green healing light
EF_BLESSING        // 🌟 Golden blessing
EF_INCAGILITY      // 💨 Blue Increase AGI
EF_MAGNIFICAT      // ✨ Bright Magnificat
EF_GLORIA          // 🌟 Divine Gloria
EF_ANGELUS         // 👼 Angelus (wings)
EF_IMPOSITIO       // 📿 Impositio Manus
```

**Example - Healer:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
	mes "[Healer]";
	mes "Need healing?";
	next;
	
	if (select("Yes:No") == 1) {
		mes "[Healer]";
		mes "May the light heal you...";
		next;
		
		// Green healing effect
		specialeffect2 EF_HEAL;
		percentheal 100, 100;
		
		mes "[Healer]";
		mes "^00FF00Healed!^000000";
		close;
	}
	
	close;
}
```

### 2. Magic and Elements

```javascript
// FIRE
EF_FIREWALL        // 🔥 Fire wall
EF_FIREBALL        // 🔥 Fireball
EF_METEOR          // ☄️ Meteor

// ICE
EF_COLDBOLT        // ❄️ Cold Bolt
EF_FROSTDIVER      // 🧊 Frost Diver
EF_FREEZING        // 🥶 Freezing

// LIGHTNING
EF_LIGHTBOLT       // ⚡ Lightning Bolt
EF_THUNDERSTORM    // ⛈️ Thunder Storm

// WIND
EF_EARTHSPIKE      // 🌪️ Earth Spike
EF_HEAVENSDRIVE    // 🌪️ Heavens Drive

// LIGHT/HOLY
EF_HOLYCROSS       // ✝️ Holy Cross
EF_GRANDCROSS      // ✝️✝️ Grand Cross
EF_TURNUNDEAD      // 👻 Turn Undead

// DARKNESS
EF_DARKBREATH      // 💀 Dark Breath
EF_DARKNESS        // 🌑 Darkness
```

**Example - Elemental Mage:**

```javascript
prontera,150,150,4	script	Elemental Mage	4_M_WIZARD	{
	
	mes "[Mage]";
	mes "Which element do you want to see?";
	next;
	
	switch(select("Fire:Ice:Lightning:Wind")) {
		case 1:  // Fire
			mes "[Mage]";
			mes "^FF0000I invoke the power of fire!^000000";
			
			specialeffect EF_FIREWALL, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_FIREBALL, AREA, strnpcinfo(0);
			break;
		
		case 2:  // Ice
			mes "[Mage]";
			mes "^0000FFFreezing!^000000";
			
			specialeffect EF_COLDBOLT, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_FROSTDIVER, AREA, strnpcinfo(0);
			break;
		
		case 3:  // Lightning
			mes "[Mage]";
			mes "^FFD700Thunder power!^000000";
			
			specialeffect EF_LIGHTBOLT, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_THUNDERSTORM, AREA, strnpcinfo(0);
			break;
		
		case 4:  // Wind
			mes "[Mage]";
			mes "^00FF00Winds of the earth!^000000";
			
			specialeffect EF_EARTHSPIKE, AREA, strnpcinfo(0);
			break;
	}
	
	next;
	mes "[Mage]";
	mes "Impressive, right?";
	close;
}
```

### 3. Combat and Impact

```javascript
EF_HIT1, EF_HIT2, EF_HIT3    // 💥 Physical impact
EF_HIT4, EF_HIT5, EF_HIT6    // 💥 More variations

EF_ENTRY             // ⚔️ Combat entry
EF_EXIT              // 🚪 Exit
EF_WARP              // 🌀 Teleport
EF_ENHANCE           // ⬆️ Upgrade/Enhancement

EF_REPAIRWEAPON      // 🔨 Repair weapon
EF_CRASHEARTH        // 💥 Crash Earth
EF_BRANDISH          // ⚔️ Brandish
```

**Example - Combat Arena:**

```javascript
mes "[Announcer]";
mes "FIGHT 1!";

specialeffect EF_ENTRY;
sleep2 500;

mes "[Announcer]";
mes "ATTACK!";

specialeffect EF_HIT5;
sleep2 500;
specialeffect EF_HIT6;
next;

mes "[Announcer]";
mes "KNOCKOUT!";

specialeffect EF_CRASHEARTH;
close;
```

### 4. Special and Events

```javascript
EF_LEVEL99          // 🎉 Level up / Celebration
EF_LEVEL99_2        // 🎊 Alternative level up
EF_PORTAL           // 🌀 Magic portal
EF_CONE             // 📍 Light cone (marker)
EF_STEAL            // 💰 Steal/Take item
EF_ENHANCE          // ✨ Enhancement/Shine

EF_COIN             // 💰 Coin
EF_ENDURE           // 🛡️ Endure (shield)
EF_MAGNUMBREAK      // 💥 Magnum Break
EF_RECOVERY         // 💚 Recovery

EF_TELEPORTATION    // ✨ Bright teleport
EF_ASPERSIO         // 💧 Aspersio (holy water)
EF_LEXAETERNA       // ⭐ Lex Aeterna
```

**Example - Level Up Event:**

```javascript
mes "[System]";
mes "Congratulations!";

specialeffect2 EF_LEVEL99;
soundeffect "_joblvup.wav", 0;

mes "[System]";
mes "^FFD700YOU LEVELED UP!^000000";

BaseLevel++;
StatusPoint += 5;

close;
```

---

## 💡 `specialeffect2` - Effects on Player

### Fundamental Difference

```javascript
specialeffect EF_HEAL;   // Effect on NPC
specialeffect2 EF_HEAL;  // Effect on PLAYER
```

**When to use each:**

```
specialeffect:          specialeffect2:
- Effect on scenery    - Effect on player
- NPC casting magic    - Player receiving
- Decoration           - Direct feedback
```

**Comparative example:**

```javascript
mes "[Mage]";
mes "I'll give you power!";

// Mage casting (effect on him)
specialeffect EF_MAGNIFICAT;
next;

mes "[Mage]";
mes "Receive!";

// Player receives (effect on him)
specialeffect2 EF_BLESSING;
sc_start SC_BLESSING, 300000, 10;

mes "[Mage]";
mes "Power granted!";
close;
```

---

## 🔊 `soundeffect` Command - Sound Effects

### Syntax

```javascript
soundeffect "file.wav", type;

// Types:
0 = Only for player
1 = For area
```

### Common RO Sounds

```javascript
// SYSTEM
"_joblvup.wav"       // Level up!
"_baselvup.wav"      // Base level up
"_lvup.wav"          // Generic level up

// REFINE
"_re01.wav"          // Refine success
"_re02.wav"          // Refine failure
"_re03.wav"          // Critical refine

// ITEMS/MONEY
"_kaching.wav"       // Money/Coin
"_chest_open.wav"    // Chest opening
"_suiton.wav"        // Water sound

// EMOTIONAL
"_lullaby.wav"       // Soft music
"_scream4.wav"       // Scream
"_curse.wav"         // Curse

// COMBAT
"_hit.wav"           // Impact
"_miss.wav"          // Miss
```

**Example - Upgrade System:**

```javascript
mes "[Blacksmith]";
mes "I'll try to refine your weapon...";
next;

mes "[Blacksmith]";
mes "^FFD700*Hammering*^000000";

specialeffect2 EF_REPAIRWEAPON;
sleep2 1000;

.@chance = rand(1,100);

if (.@chance > 50) {
	// SUCCESS
	soundeffect "_re01.wav", 0;
	specialeffect2 EF_ENHANCE;
	
	mes "[Blacksmith]";
	mes "^00FF00SUCCESS!^000000";
	mes "Weapon refined!";
} else {
	// FAILURE
	soundeffect "_re02.wav", 0;
	specialeffect2 EF_SUI_EXPLOSION;
	
	mes "[Blacksmith]";
	mes "^FF0000FAILED!^000000";
	mes "The weapon broke...";
}

close;
```

---

## 🎬 Advanced Cinematic Techniques

### 1. Timed Sequence

```javascript
mes "[Boss]";
mes "YOU DARE CHALLENGE ME?";

specialeffect EF_GRANDCROSS;
soundeffect "_scream4.wav", 0;
sleep2 1000;

specialeffect EF_EARTHQUAKE;
sleep2 500;

specialeffect EF_DARKBREATH;
sleep2 500;

mes "[Boss]";
mes "DIE!";

specialeffect2 EF_HIT6;
close;
```

### 2. Magical Ritual

```javascript
mes "[Priestess]";
mes "I'll invoke divine power...";
next;

mes "[Priestess]";
mes "^FFD700*Chanting mantra*^000000";

specialeffect EF_GLORIA;
sleep2 1000;

specialeffect EF_ANGELUS;
sleep2 1000;

specialeffect EF_MAGNIFICAT;
sleep2 1000;

mes "[Priestess]";
mes "^00FF00INVOCATION COMPLETE!^000000";

specialeffect2 EF_BLESSING;
soundeffect "_lullaby.wav", 0;

close;
```

### 3. Dramatic Teleport

```javascript
mes "[Sage]";
mes "I'll take you there!";
next;

mes "[Sage]";
mes "Get ready!";

emotion e_bzz;
sleep2 500;

mes "[Sage]";
mes "^0000FF*Conjuring portal*^000000";

specialeffect2 EF_PORTAL;
soundeffect "_suiton.wav", 0;
sleep2 1000;

specialeffect2 EF_TELEPORTATION;

close2;
warp "geffen", 120, 100;
end;
```

---

## 📊 Complete Example: Cinematic Quest NPC

```javascript
//═══════════════════════════════════════════════════════════
// CINEMATIC QUEST - INTEGRATED EXAMPLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mystic Guardian	4_M_SAGE_C	{
	
	// ══════ INTRODUCTION ══════
	cutin "wizard", 2;
	emotion e_gasp;
	
	mes "[Guardian]";
	mes "You... can see me?";
	next;
	
	mes "[Guardian]";
	mes "Few possess this vision...";
	
	emotion e_hmm;
	specialeffect EF_MAGNIFICAT;
	next;
	
	// ══════ REVELATION ══════
	mes "[Guardian]";
	mes "I am the guardian of an";
	mes "ancestral secret...";
	
	specialeffect EF_CONE;
	sleep2 500;
	specialeffect EF_GLORIA;
	next;
	
	mes "[Guardian]";
	mes "A power that can save";
	mes "or destroy this world!";
	
	emotion e_omg;
	specialeffect EF_DARKBREATH;
	next;
	
	// ══════ CHOICE ══════
	mes "[Guardian]";
	mes "Are you ready to";
	mes "know this power?";
	next;
	
	if (select("Yes, I'm ready:No, I'm afraid") == 2) {
		emotion e_swt;
		
		mes "[Guardian]";
		mes "I understand your fear...";
		mes "Come back when you're ready.";
		
		cutin "", 255;
		close;
	}
	
	// ══════ ACCEPTED ══════
	emotion e_no1;
	specialeffect EF_ENHANCE;
	
	mes "[Guardian]";
	mes "Very well! Your courage";
	mes "will be rewarded!";
	next;
	
	// ══════ RITUAL ══════
	mes "[Guardian]";
	mes "^FFD700Close your eyes...^000000";
	
	specialeffect EF_GLORIA;
	sleep2 1000;
	
	mes "[Guardian]";
	mes "^FFD700Feel the power flow...^000000";
	
	specialeffect2 EF_MAGNIFICAT;
	soundeffect "_lullaby.wav", 0;
	sleep2 1000;
	
	mes "[Guardian]";
	mes "^FFD700Receive the ancestral blessing!^000000";
	
	specialeffect2 EF_BLESSING;
	specialeffect2 EF_ANGELUS;
	soundeffect "_joblvup.wav", 0;
	sleep2 1000;
	
	// ══════ CONCLUSION ══════
	emotion e_thx;
	
	mes "[Guardian]";
	mes "^00FF00It is done!^000000";
	mes " ";
	mes "You now possess the";
	mes "^FFD700Ancestral Power^000000!";
	next;
	
	// Give permanent buff
	sc_start SC_BLESSING, 600000, 10;
	sc_start SC_INC_AGI, 600000, 10;
	
	emotion e_lv, getcharid(3);
	
	mes "[Guardian]";
	mes "Use it wisely...";
	mes "And protect this world!";
	
	cutin "", 255;
	close;
}
```

**Example analysis:**
- ✅ Cutin to establish presence
- ✅ Synchronized emotions
- ✅ Progressive visual effects
- ✅ Sounds at key moments
- ✅ Timing with sleep2
- ✅ Feedback on player
- ✅ Cinematic narrative

---

## 📚 Lesson Summary

You learned:

✅ **specialeffect** - Effects on NPC/scenery  
✅ **specialeffect2** - Effects on player  
✅ **100+ visual effects** - Healing, magic, combat  
✅ **soundeffect** - Sounds and music  
✅ **sleep2** - Control timing  
✅ **Combinations** - Effects + sounds + emotions  
✅ **Sequences** - Create cinematics  
✅ **Visual feedback** - Reinforce actions  

### Professional Effects Checklist

- [ ] Effects match the action?
- [ ] Natural timing (not too fast)?
- [ ] Sounds reinforce key moments?
- [ ] Doesn't abuse (visual pollution)?
- [ ] Tests performance (lag)?
- [ ] Clear feedback for player?
- [ ] Sequences make sense?

---

## 🔗 Next Steps

**Next Lesson:** Viewpoint - Map Markers

You'll learn:
- Complete viewpoint system
- Add markers on minimap
- Marker colors and IDs
- Manage multiple points
- Create visual guide system
- Integrate with dialogs

**Prepare for:** Guiding players visually!

---

**[→ Next Lesson: Viewpoint](lesson-06-viewpoint.md)**

[← Previous Lesson](lesson-04-emotion-cutin.md) | [Back to Module](README.md)
