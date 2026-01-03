# Lesson 10: Reputation System in Dialogs

## 🎯 Lesson Objective

Implement a complete reputation system that affects how NPCs interact with the player, creating a living world where your actions have lasting consequences and relationships evolve organically.

**Estimated duration:** 2-3 hours  
**Level:** Advanced  
**Prerequisite:** Lessons 01-09

---

## 📖 Why Does Reputation Matter?

In games without reputation, you can do **ANYTHING** and the world doesn't change. In games with reputation, the world **RESPONDS** to your actions!

### Real World Analogy

```
WORLD WITHOUT REPUTATION:     WORLD WITH REPUTATION:
═══════════════════           ═══════════════════

You help 100 people           You help 100 people
↓                             ↓
Nothing changes               ✓ NPCs recognize you
                              ✓ Better prices
                              ✓ VIP area access
                              ✓ Special quests
                              ✓ Unique dialogs

You steal from someone        You steal from someone
↓                             ↓
Nothing changes               ✗ Guards watch you
                              ✗ Shops refuse you
                              ✗ NPCs avoid you
                              ✗ Factions hate you
                              ✗ Real consequences
```

**Reputation system** = The world has **MEMORY**!

---

## 💡 Fundamental Concepts

### What Is Reputation?

Reputation is a **numeric value** that represents how NPCs/factions see you.

```javascript
// Global reputation variable
#reputation = 0;   // Neutral

// Typical scale
#reputation = -100;  // Mortal enemy
#reputation = -50;   // Despised
#reputation = 0;     // Unknown/Neutral
#reputation = +50;   // Respected
#reputation = +100;  // Legendary hero
```

### Scale Visualization

```
     VILLAIN        NEUTRAL         HERO
    ◄────────────────┼────────────────►
   -100            0             +100
    
   ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░
   Hostile
   
   ░░░░░░░░░████░░░░░░░░░░░░░░░░░░░
   Despised
   
   ░░░░░░░░░░░░░████░░░░░░░░░░░░░░░
   Neutral (default)
   
   ░░░░░░░░░░░░░░░░░████░░░░░░░░░░░
   Respected
   
   ░░░░░░░░░░░░░░░░░░░░░░░░████████
   Hero
```

---

## 🎚️ Types of Reputation Systems

### 1. Global Reputation (Simple)

**Use:** A single variable for the entire server

```javascript
#reputation = 0;  // Everyone sees you this way

// Good action
#reputation += 10;

// Bad action
#reputation -= 5;
```

**Pros:**
- ✅ Simple to implement
- ✅ Easy to understand
- ✅ Consistent

**Cons:**
- ❌ Doesn't differentiate factions
- ❌ All actions affect everyone
- ❌ Less realistic

### 2. Faction Reputation (Advanced)

**Use:** Each faction/group has its own reputation

```javascript
#rep_prontera = 0;    // Prontera City
#rep_geffen = 0;      // Geffen City
#rep_thieves = 0;     // Thieves Guild
#rep_knights = 0;     // Knights Order

// Helping Prontera increases there, but doesn't affect Geffen
#rep_prontera += 10;

// Helping thieves may decrease with knights!
#rep_thieves += 20;
#rep_knights -= 10;  // They don't like thieves
```

**Pros:**
- ✅ Much more realistic
- ✅ Complex choices
- ✅ Replayability
- ✅ Interesting conflicts

**Cons:**
- ❌ More complex
- ❌ Needs balancing
- ❌ More variables

### 3. Hybrid Reputation

**Use:** Global + specific factions

```javascript
#rep_global = 0;      // General world reputation
#rep_prontera = 0;    // Prontera specific
#rep_thieves = 0;     // Thieves specific

// Some actions affect global
// Others affect only faction
```

---

## 📊 Reputation Categories

```javascript
// Function to get title based on reputation
function	script	GetRepTitle	{
	.@rep = getarg(0);
	
	if (.@rep >= 100) return "Living Legend";
	else if (.@rep >= 75) return "Hero";
	else if (.@rep >= 50) return "Honored";
	else if (.@rep >= 25) return "Respected";
	else if (.@rep >= 10) return "Known";
	else if (.@rep >= -10) return "Unknown";
	else if (.@rep >= -25) return "Suspect";
	else if (.@rep >= -50) return "Despised";
	else if (.@rep >= -75) return "Criminal";
	else if (.@rep >= -99) return "Enemy";
	else return "Arch-Enemy";
}

// Use:
.@title$ = callfunc("GetRepTitle", #reputation);
mes "Status: ^FFD700" + .@title$ + "^000000";
```

### Categories Table

```
POINTS      TITLE            COLOR      TREATMENT
══════      ══════════       ════       ═══════════════════
 100+       Living Legend    ⚡ Gold    Total reverence
 75-99      Hero             ✨ Green+  VIP treatment
 50-74      Honored          ✓ Green    Very respected
 25-49      Respected        ● Blue     Good treatment
 10-24      Known            ○ White+   Friendly treatment
 -9 to +9   Unknown          ○ Gray     Neutral treatment
-10 to -24  Suspect          ! Yellow   Cold treatment
-25 to -49  Despised         ⚠ Orange   Bad treatment
-50 to -74  Criminal         ✗ Red      Hostility
-75 to -99  Enemy            ☠ Purple   Very hostile
-100 or -   Arch-Enemy       ☠ Black    Attacks on sight
```

---

## 🎭 Complete Example: Prontera Reputation System

### System Specification

```
PRONTERA REPUTATION SYSTEM
═══════════════════════════════════════════════

VARIABLE: #rep_prontera (scale -100 to +100)

AFFECTED NPCS:
- Entrance Guard (treats differently)
- Merchant (discount based on rep)
- Kafra (special buffs)
- King (VIP quest access)

WAYS TO GAIN REPUTATION:
+ Complete quests
+ Donate to charity
+ Help citizens
+ Defeat monsters near city

WAYS TO LOSE REPUTATION:
- Refuse to help NPCs
- Steal/cheat
- Attack guards
- Associate with rival factions
```

### Complete Code

```javascript
//═══════════════════════════════════════════════════════════
// PRONTERA REPUTATION SYSTEM
//═══════════════════════════════════════════════════════════
// NPCs react based on #rep_prontera (-100 to +100)
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════
// FUNCTION: GET REPUTATION TITLE
// ══════════════════════════════════════════════════════════

function	script	GetProteraRepTitle	{
	.@rep = #rep_prontera;
	
	if (.@rep >= 100) return "Legend of Prontera";
	else if (.@rep >= 75) return "Hero of Prontera";
	else if (.@rep >= 50) return "Honored Citizen";
	else if (.@rep >= 25) return "Respected Citizen";
	else if (.@rep >= 10) return "Known";
	else if (.@rep >= -10) return "Stranger";
	else if (.@rep >= -25) return "Suspect";
	else if (.@rep >= -50) return "Disturber of Peace";
	else if (.@rep >= -75) return "Criminal";
	else return "Enemy of Prontera";
}

// ══════════════════════════════════════════════════════════
// FUNCTION: GET COLOR BASED ON REPUTATION
// ══════════════════════════════════════════════════════════

function	script	GetRepColor	{
	.@rep = getarg(0);
	
	if (.@rep >= 75) return "^FFD700";       // Gold
	else if (.@rep >= 50) return "^00FF00";  // Green+
	else if (.@rep >= 25) return "^88FF88";  // Green
	else if (.@rep >= 10) return "^00AAFF";  // Blue
	else if (.@rep >= -10) return "^CCCCCC"; // Gray
	else if (.@rep >= -25) return "^FFFF00"; // Yellow
	else if (.@rep >= -50) return "^FF8800"; // Orange
	else if (.@rep >= -75) return "^FF0000"; // Red
	else return "^880088";                    // Purple
}

//═══════════════════════════════════════════════════════════
// NPC 1: ENTRANCE GUARD
// Treats player based on reputation
//═══════════════════════════════════════════════════════════

prontera,150,300,4	script	Guard#rep	4_M_JOB_KNIGHT1	{
	
	// ══════ GET REPUTATION INFO ══════
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	// ══════ DEBUG ══════
	debugmes "Player: " + strcharinfo(0) + " | Rep: " + .@rep + " | Title: " + .@title$;
	
	// ══════ BEHAVIOR BASED ON REPUTATION ══════
	
	if (.@rep >= 75) {
		// ═══════ HERO ═══════
		emotion e_lv;
		specialeffect2 EF_BLESSING;
		
		mes "[Guard]";
		mes "^FFD700" + .@title$ + " " + strcharinfo(0) + "!^000000";
		mes "*salutes*";
		next;
		
		mes "[Guard]";
		mes "It's an honor to have you in our city!";
		mes "What can I do for your excellency?";
		next;
		
		switch(select(
			"City information:" +
			"Full heal (FREE):" +
			"Quick teleport:" +
			"See my reputation:" +
			"Exit"
		)) {
			case 1:  // Info
				callsub(S_CityInfo);
				break;
			
			case 2:  // Free heal
				emotion e_ho;
				
				mes "[Guard]";
				mes "With pleasure, hero!";
				
				specialeffect2 EF_HEAL;
				percentheal 100, 100;
				
				mes "^00FF00Completely healed!^000000";
				break;
			
			case 3:  // Teleport
				mes "[Guard]";
				mes "Where do you want to go?";
				next;
				
				switch(select("Castle:Central Square:VIP Shop:Cancel")) {
					case 1:
						warp "prt_castle", 100, 100;
						end;
					case 2:
						warp "prontera", 156, 191;
						end;
					case 3:
						warp "prt_in", 50, 50;
						end;
				}
				break;
			
			case 4:  // Rep info
				callsub(S_RepInfo);
				break;
		}
	}
	else if (.@rep >= 25) {
		// ═══════ RESPECTED ═══════
		emotion e_ho;
		
		mes "[Guard]";
		mes "Hello, " + .@color$ + .@title$ + "^000000 " + strcharinfo(0) + "!";
		mes "Welcome to Prontera!";
		next;
		
		mes "[Guard]";
		mes "Can I help with something?";
		next;
		
		switch(select(
			"City information:" +
			"Heal (1,000z):" +
			"See my reputation:" +
			"Exit"
		)) {
			case 1:
				callsub(S_CityInfo);
				break;
			
			case 2:
				if (Zeny < 1000) {
					mes "[Guard]";
					mes "You need 1,000 Zeny.";
					close;
				}
				
				Zeny -= 1000;
				percentheal 100, 100;
				
				mes "[Guard]";
				mes "Done!";
				break;
			
			case 3:
				callsub(S_RepInfo);
				break;
		}
	}
	else if (.@rep >= -10) {
		// ═══════ NEUTRAL/UNKNOWN ═══════
		mes "[Guard]";
		mes "Halt.";
		mes "State your name and intentions.";
		next;
		
		mes "[" + strcharinfo(0) + "]";
		mes "I'm " + strcharinfo(0) + ",";
		mes "just passing through the city.";
		next;
		
		mes "[Guard]";
		mes "Hmm... very well.";
		mes "Welcome to Prontera.";
		mes "Behave yourself.";
		next;
		
		mes "[Guard]";
		mes "Information?";
		next;
		
		if (select("Yes:No") == 1) {
			callsub(S_CityInfo);
		}
	}
	else if (.@rep >= -50) {
		// ═══════ SUSPECT/DESPISED ═══════
		emotion e_an;
		
		mes "[Guard]";
		mes "You...";
		mes "*squints eyes*";
		next;
		
		mes "[Guard]";
		mes "I recognize you...";
		mes .@color$ + .@title$ + "^000000...";
		mes "*hand on sword*";
		next;
		
		mes "[Guard]";
		mes "Don't cause trouble.";
		mes "I'm watching you.";
		next;
		
		mes "[Guard]";
		mes "^FF0000And don't think about stealing anything!^000000";
		
		// Active surveillance
		sc_start SC_SIGHT, 30000, 1;
	}
	else {
		// ═══════ CRIMINAL/ENEMY ═══════
		emotion e_omg;
		specialeffect2 EF_HIT1;
		
		mes "[Guard]";
		mes "^FF0000YOU!^000000";
		mes "*unsheathes sword*";
		next;
		
		mes "[Guard]";
		mes "^FF0000" + .@title$ + "!^000000";
		mes "You're not welcome here!";
		next;
		
		mes "[Guard]";
		mes "LEAVE IMMEDIATELY";
		mes "or you'll be ARRESTED!";
		next;
		
		if (select("Leave the city:Try to bribe (10,000z)") == 1) {
			// Expelled
			emotion e_gg;
			
			mes "[Guard]";
			mes "And don't come back!";
			
			warp "prt_fild08", 170, 375;  // Field outside city
			end;
		}
		else {
			// Try bribe
			if (Zeny < 10000) {
				emotion e_pif;
				
				mes "[Guard]";
				mes "You don't even have the money!";
				mes "*kicks you out*";
				
				warp "prt_fild08", 170, 375;
				end;
			}
			
			emotion e_cash;
			
			mes "[Guard]";
			mes "*takes the money*";
			mes "...";
			mes "You have 5 minutes.";
			mes "After that, I'll expel you.";
			
			Zeny -= 10000;
			#rep_prontera -= 5;  // Lose even more rep!
			
			// Expulsion timer
			@prt_timer = gettimetick(2) + 300;  // 5 minutes
		}
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: CITY INFORMATION
// ══════════════════════════════════════════════════════════

S_CityInfo:
	mes "[Guard]";
	mes "^00FF00Prontera Information:^000000";
	mes "════════════════";
	mes "• Castle to North";
	mes "• Central Square";
	mes "• Shops to West";
	mes "• Church to East";
	mes "• Kafra everywhere";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: REPUTATION INFO
// ══════════════════════════════════════════════════════════

S_RepInfo:
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	mes "[Guard]";
	mes "^00FF00Your Reputation in Prontera:^000000";
	mes "════════════════";
	mes "Points: " + .@color$ + .@rep + "/100^000000";
	mes "Title: " + .@color$ + .@title$ + "^000000";
	next;
	
	// Visual bar
	mes "[Guard]";
	mes "Progress:";
	
	.@bars = (.@rep + 100) / 4;  // 0-50 bars
	.@filled$ = "";
	.@empty$ = "";
	
	for (.@i = 0; .@i < .@bars; .@i++) {
		.@filled$ += "█";
	}
	
	for (.@i = .@bars; .@i < 50; .@i++) {
		.@empty$ += "░";
	}
	
	mes .@color$ + .@filled$ + "^777777" + .@empty$ + "^000000";
	next;
	
	// Tips to improve
	if (.@rep < 50) {
		mes "[Guard]";
		mes "^FFD700How to improve:^000000";
		mes "• Complete quests";
		mes "• Help citizens";
		mes "• Donate to charity";
		mes "• Defeat monsters";
		next;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// NPC 2: MERCHANT WITH DISCOUNT
// Prices change based on reputation
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Merchant#rep	4_M_04	{
	
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	// ══════ CALCULATE DISCOUNT ══════
	// Reputation 100 = 20% discount
	// Reputation 0 = no discount
	// Reputation -100 = 50% more expensive!
	
	.@discount = (.@rep / 5);  // -20 to +20
	
	// ══════ GREETING ══════
	if (.@rep >= 50) {
		emotion e_ho;
		mes "[Merchant]";
		mes "Ah! " + .@color$ + .@title$ + "^000000!";
		mes "What a pleasure to see you!";
	}
	else if (.@rep >= 0) {
		mes "[Merchant]";
		mes "Welcome to my shop!";
	}
	else {
		emotion e_an;
		mes "[Merchant]";
		mes "You... *frowns*";
		mes "Money up front.";
	}
	next;
	
	// ══════ SHOW DISCOUNT ══════
	mes "[Merchant]";
	mes "Your reputation: " + .@color$ + .@rep + "^000000";
	
	if (.@discount > 0) {
		mes "^00FF00Discount: " + .@discount + "%^000000";
	}
	else if (.@discount < 0) {
		mes "^FF0000Surcharge: +" + (-.@discount) + "%^000000";
	}
	else {
		mes "Normal price";
	}
	next;
	
	// ══════ SHOP ══════
	mes "[Merchant]";
	mes "What do you want?";
	next;
	
	switch(select("Red Potion:Blue Potion:See reputation:Exit")) {
		case 1:  // Red Potion
			.@base_price = 50;
			.@final_price = .@base_price - (.@base_price * .@discount / 100);
			
			mes "[Merchant]";
			mes "^00FF00Red Potion^000000";
			mes "Base price: " + .@base_price + "z";
			
			if (.@discount != 0) {
				mes "Your price: ^FFD700" + .@final_price + "z^000000";
			}
			
			mes " ";
			mes "How many do you want?";
			next;
			
			input .@amount;
			
			if (.@amount <= 0) {
				mes "Cancelled.";
				close;
			}
			
			.@total = .@final_price * .@amount;
			
			if (Zeny < .@total) {
				emotion e_dots;
				mes "[Merchant]";
				mes "Insufficient Zeny!";
				close;
			}
			
			if (checkweight(501, .@amount) == 0) {
				mes "[Merchant]";
				mes "Too heavy!";
				close;
			}
			
			Zeny -= .@total;
			getitem 501, .@amount;
			
			emotion e_thx;
			mes "[Merchant]";
			mes "Thank you!";
			
			// Small reputation increase
			#rep_prontera += 1;
			
			close;
		
		case 2:  // Blue Potion (similar)
			mes "[Merchant]";
			mes "(Implement similarly)";
			close;
		
		case 3:  // See rep
			.@rep = #rep_prontera;
			.@title$ = callfunc("GetProteraRepTitle");
			.@color$ = callfunc("GetRepColor", .@rep);
			
			mes "[Merchant]";
			mes "Reputation: " + .@color$ + .@rep + "^000000";
			mes "Title: " + .@title$ + "^000000";
			close;
	}
	
	close;
}

//═══════════════════════════════════════════════════════════
// NPC 3: DONATION SYSTEM (GAIN REPUTATION)
//═══════════════════════════════════════════════════════════

prontera,145,175,4	script	Church Priest	4_M_PASTOR	{
	
	mes "[Priest]";
	mes "May the light guide you, child.";
	next;
	
	mes "[Priest]";
	mes "The church accepts donations to";
	mes "help those in need.";
	next;
	
	mes "[Priest]";
	mes "Would you like to donate?";
	next;
	
	switch(select("1,000z:5,000z:10,000z:50,000z:Don't donate")) {
		case 1:
			.@amount = 1000;
			.@rep_gain = 2;
			break;
		case 2:
			.@amount = 5000;
			.@rep_gain = 5;
			break;
		case 3:
			.@amount = 10000;
			.@rep_gain = 10;
			break;
		case 4:
			.@amount = 50000;
			.@rep_gain = 25;
			break;
		case 5:
			mes "[Priest]";
			mes "That's okay, child.";
			mes "Come back when you can.";
			close;
	}
	
	// Check Zeny
	if (Zeny < .@amount) {
		mes "[Priest]";
		mes "You don't have enough...";
		mes "But the intention counts!";
		close;
	}
	
	// Process donation
	Zeny -= .@amount;
	#rep_prontera += .@rep_gain;
	
	emotion e_thx;
	specialeffect2 EF_BLESSING;
	soundeffect "_blessing.wav", 0;
	
	mes "[Priest]";
	mes "God bless you!";
	mes "Your generosity will be remembered!";
	next;
	
	mes "^00FF00Prontera Reputation +" + .@rep_gain + "!^000000";
	mes "Current reputation: ^FFD700" + #rep_prontera + "^000000";
	
	close;
}

//═══════════════════════════════════════════════════════════
// NPC 4: VIP QUEST (HEROES ONLY)
//═══════════════════════════════════════════════════════════

prt_castle,100,100,4	script	King#rep	4_M_KING	{
	
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	if (.@rep < 75) {
		// NOT A HERO
		mes "[Royal Guard]";
		mes "Halt!";
		mes "The King doesn't receive just anyone.";
		next;
		
		mes "[Royal Guard]";
		mes "Come back when you're at least a";
		mes "^FFD700Hero of Prontera^000000!";
		mes " ";
		mes "(Minimum reputation: 75)";
		mes "Your current reputation: " + .@color$ + .@rep + "^000000";
		
		close;
	}
	
	// ══════ IS A HERO! ══════
	cutin "king", 2;
	emotion e_ho;
	
	mes "[King]";
	mes .@color$ + .@title$ + " " + strcharinfo(0) + "!^000000";
	mes "Welcome!";
	next;
	
	mes "[King]";
	mes "Your fame has reached my ears!";
	mes "I have a special mission...";
	mes "Only the most trusted can";
	mes "receive it.";
	next;
	
	mes "[King]";
	mes "Do you accept?";
	next;
	
	if (select("Accept:Refuse") == 1) {
		mes "[King]";
		mes "(VIP Quest here!)";
		// Implement special quest
	}
	
	cutin "", 255;
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **Reputation concept** - World memory  
✅ **3 system types** - Global, faction, hybrid  
✅ **Value scale** - -100 to +100  
✅ **Categories and titles** - 11 different levels  
✅ **Dynamic colors** - Visual feedback  
✅ **Reactive NPCs** - Treatment based on rep  
✅ **Discount system** - Economy affected  
✅ **Donations** - Gain reputation  
✅ **VIP quests** - Exclusive content  
✅ **Visual bar** - Clear progress  
✅ **Lasting consequences** - Actions matter  

### Reputation System Checklist

- [ ] Reputation variable defined
- [ ] Clear scale (-100 to +100)
- [ ] Categories with titles
- [ ] Colors for feedback
- [ ] Multiple affected NPCs
- [ ] Ways to gain rep
- [ ] Ways to lose rep
- [ ] Progress visualization
- [ ] Scalable rewards
- [ ] Balanced system

---

**[→ Next Lesson: Dynamic Dialogs by Context](lesson-11-dynamic-dialogs.md)**

[← Previous Lesson](lesson-09-branching-dialogs.md) | [Back to Module](README.md)
