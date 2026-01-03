# Lesson 12: NPC Personality - Creating Memorable Characters

## 🎯 Lesson Objective

Master the art of creating NPCs with unique, consistent and memorable personalities through speech patterns, mannerisms, quirks, backstory and character development, transforming generic NPCs into unforgettable characters that players love (or love to hate).

**Estimated duration:** 3-4 hours  
**Level:** Advanced  
**Prerequisite:** Lessons 01-11

---

## 📖 Why Does Personality Matter?

NPCs without personality are **robots**. NPCs with personality are **people** living in your world!

### Real World Analogy

```
GENERIC PERSON:              PERSON WITH PERSONALITY:
═══════════════              ═══════════════════════════

"Hello."                    "Nyah~! Hello-meow! >w<"
"How can I help?"           "*whispers* Psst... I have some
                             items here that... *looks
                             around* don't tell anyone,
                             okay?"

"Goodbye."                  "See you later, you rascal! 
                             HAHAHA! *slaps back*"

RESULT:                     RESULT:
You forget                  You NEVER forget
in 5 seconds                this character!
```

### Why Does Personality Create Connection?

```
WITHOUT PERSONALITY:        WITH PERSONALITY:
├─ All the same             ├─ Each unique
├─ Predictable              ├─ Surprising  
├─ Without emotion          ├─ Exciting
├─ Forgettable              ├─ Memorable
└─ "Another NPC"            └─ "MY FAVORITE NPC!"
```

---

## 💡 The 7 Pillars of Personality

### 1. SPEECH PATTERN (Voice)

How the character SPEAKS reveals who they ARE.

```javascript
// FORMAL/ARISTOCRAT
mes "[Duke]";
mes "Your Excellency honors us";
mes "with your illustrious presence.";
mes "How may we serve you?";

// CASUAL/YOUNG
mes "[Pedro]";
mes "Hey bro! What's up?";
mes "Come on in! Need";
mes "something?";

// INTELLECTUAL/PROFESSOR
mes "[Professor]";
mes "Interesting... very interesting.";
mes "You see, the question you've";
mes "raised has multiple facets";
mes "we must carefully analyze.";

// SHY/NERVOUS
mes "[Apprentice]";
mes "A-ah! Y-you...";
mes "*swallows hard*";
mes "S-sorry... I'm k-kind of...";
mes "*trembling voice*";
mes "...nervous around strangers...";

// SARCASTIC/CYNICAL
mes "[Veteran]";
mes "Oh, sure. Another 'hero'.";
mes "*rolls eyes*";
mes "Let me guess: going to";
mes "'save the world', right?";
mes "How original...";

// CHEERFUL/ENERGETIC
mes "[Cheerleader]";
mes "AAAAH! HELLO!!!";
mes "*jumps excited*";
mes "What a WONDERFUL DAY!";
mes "You look AMAZING today!";
mes "LET'S DO SOMETHING FUN!";
```

### 2. MANNERISMS (Tics)

Repeated behaviors that define the character.

```javascript
// STUTTER
mes "[Timothy]";
mes "I-I h-have... *takes deep breath*";
mes "...I-I have i-items f-for s-sale...";

// COUGH (SICK/ELDERLY)
mes "[Elder]";
mes "Ah... *cough* *cough*";
mes "In my days... *cough*";
mes "Things were... *cough* different...";

// CLEAR THROAT
mes "[Bureaucrat]";
mes "*clears throat* Ahem.";
mes "According to protocol";
mes "section 4.2, paragraph 3...";
mes "*clears throat again*";

// SCRATCH HEAD (CONFUSED)
mes "[Distracted]";
mes "Hmm... where did I put it?";
mes "*scratches head*";
mes "I was sure it was here...";
mes "*keeps scratching*";

// CHARACTERISTIC LAUGH
mes "[Pirate]";
mes "ARRR! HARR HARR HARR!";
mes "*slaps own leg*";
mes "Good one, sailor!";

// SNIFF (INVESTIGATOR)
mes "[Detective]";
mes "*sniffs the air*";
mes "Hmm... interesting...";
mes "*sniffs again*";
mes "Someone was here recently...";
```

### 3. QUIRKS (Peculiarities)

Unique behaviors that make the character UNFORGETTABLE.

```javascript
// ALWAYS COUNTS TO 3
mes "[Counter]";
mes "Well, there are three things:";
mes "One, you need the item.";
mes "Two, I have the item.";
mes "Three, we make a deal!";
mes "Three things! Always three!";

// RHYMES EVERYTHING
mes "[Poet]";
mes "In the city of Prontera,";
mes "Where adventure is certain,";
mes "Come and participate,";
mes "In this joyful fate!";

// SPEAKS IN THIRD PERSON
mes "[Grok]";
mes "Grok sells items!";
mes "Grok has good prices!";
mes "You buy from Grok, yes?";

// SUPERSTITIOUS
mes "[Mystic]";
mes "Wait! *observes moon*";
mes "The moon is waxing...";
mes "Good sign! We can proceed!";
mes "*touches amulet*";

// ALWAYS QUOTES BOOKS
mes "[Librarian]";
mes "As the Great Sage said:";
mes "'Knowledge is power'.";
mes "*adjusts glasses*";
mes "Quote from Tome III, page 47.";
```

### 4. EMOTICONS AND EXPRESSIONS

Use emotions and effects to SHOW personality.

```javascript
// ROMANTIC
mes "[Maiden]";
emotion e_kis2;
specialeffect EF_HEARTCASTING;
mes "♥ Ah, love is in the air! ♥";

// NERVOUS
mes "[Coward]";
emotion e_omg;
mes "*trembling*";
mes "M-monsters! HELP!";

// ANGRY
mes "[Angry Warrior]";
emotion e_an;
specialeffect EF_HIT1;
mes "GRRRR! This makes me angry!";
mes "*punches wall*";

// SLEEPY
mes "[Lazy]";
emotion e_zzz;
mes "*yawns*";
mes "So sleepy... *stretches*";
mes "Don't you want to sleep too?";

// GREEDY
mes "[Miser]";
emotion e_cash;
specialeffect EF_COIN;
mes "*eyes shining*";
mes "MONEY! $$$ I want MORE!";
```

### 5. BACKSTORY (History)

Every character has a PAST that explains who they are.

```javascript
//═══════════════════════════════════════════════════════════
// NPC WITH DEEP BACKSTORY
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Scarred Blacksmith	4_M_ORIENT01	{
	
	mes "[Blacksmith]";
	mes "*hammering iron*";
	mes "Hmm? Need something?";
	next;
	
	switch(select("About you:Forge weapon:Exit")) {
		case 1:  // BACKSTORY
			mes "[Blacksmith]";
			mes "*stops hammering*";
			mes "About me?";
			mes "*looks at scar on arm*";
			next;
			
			mes "[Blacksmith]";
			mes "I was the best blacksmith";
			mes "in Geffen... 10 years ago.";
			next;
			
			mes "[Blacksmith]";
			mes "One day, a client ordered";
			mes "a 'special' sword...";
			mes "*clenches fists*";
			next;
			
			mes "[Blacksmith]";
			mes "It was cursed.";
			mes "When I finished forging,";
			mes "the sword... attacked.";
			next;
			
			cutin "blacksmith_sad", 2;
			
			mes "[Blacksmith]";
			mes "I lost my apprentice that day.";
			mes "*touches scar*";
			mes "This mark reminds me of him...";
			next;
			
			mes "[Blacksmith]";
			mes "That's why I never forged";
			mes "magical weapons again. Only basics.";
			mes "I don't want more blood on";
			mes "my hands...";
			
			cutin "", 255;
			next;
			
			mes "[Blacksmith]";
			mes "*goes back to hammering*";
			mes "But honest work...";
			mes "honest work I do.";
			break;
		
		case 2:
			// Forge weapon
			break;
	}
	
	close;
}
```

### 6. RELATIONSHIPS

How the NPC interacts with OTHER NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// NPC RELATIONSHIP SYSTEM
//═══════════════════════════════════════════════════════════

// NPC 1: OLDER SISTER
prontera,150,150,4	script	Clara	4_F_KAFRA1	{
	
	mes "[Clara]";
	mes "Hello! Need something?";
	next;
	
	if (select("About you:About your brother:Exit") == 2) {
		emotion e_an;
		
		mes "[Clara]";
		mes "My brother? *sighs*";
		mes "That LAZY bum?";
		next;
		
		mes "[Clara]";
		mes "He stays ALL day sleeping";
		mes "by the fountain!";
		mes "While I work hard here!";
		next;
		
		emotion e_ag;
		
		mes "[Clara]";
		mes "If you see him, tell him that";
		mes "his sister is VERY ANGRY!";
		
		// Set flag
		@clara_angry = 1;
	}
	
	close;
}

// NPC 2: YOUNGER BROTHER
prontera,160,140,4	script	Bruno	4_M_KID1	{
	
	mes "[Bruno]";
	emotion e_zzz;
	mes "*sleeping*";
	mes "Zzzzz...";
	next;
	
	mes "^777777(He's sleeping...)^000000";
	next;
	
	if (select("Wake up:Let him sleep") == 1) {
		specialeffect2 EF_HIT1;
		emotion e_omg;
		
		mes "[Bruno]";
		mes "GAH! WHAT?! WHO?!";
		mes "*jumps scared*";
		next;
		
		emotion e_swt;
		
		mes "[Bruno]";
		mes "*yawns*";
		mes "Ah... you...";
		mes "What a scare...";
		next;
		
		// Check if Clara is angry
		if (@clara_angry == 1) {
			emotion e_omg;
			
			mes "[Bruno]";
			mes "WAIT! Did you talk";
			mes "to my sister?!";
			next;
			
			mes "[Bruno]";
			mes "Is she angry again?";
			mes "*nervous*";
			mes "I... I was going to work!";
			mes "Really! Just 5 more minutes...";
			next;
			
			emotion e_sob;
			
			mes "[Bruno]";
			mes "She's so BOSSY!";
			mes "*muttering*";
			mes "Just because she's older...";
		}
	}
	
	close;
}
```

### 7. DEVELOPMENT (Character Arc)

Characters can EVOLVE over time.

```javascript
//═══════════════════════════════════════════════════════════
// CHARACTER WITH DEVELOPMENT ARC
// State 0: Coward -> State 3: Hero
//═══════════════════════════════════════════════════════════

prontera,180,160,4	script	Timid Hero	4_M_KID1	{
	
	switch(#timid_arc) {
		case 0:  // START: Coward
			emotion e_omg;
			
			mes "[Tim]";
			mes "*hiding behind barrel*";
			mes "D-don't hurt me!";
			next;
			
			mes "[Tim]";
			mes "I-I'm scared of everything...";
			mes "Monsters... people... life...";
			next;
			
			mes "[Tim]";
			mes "I wish... I wish I was brave...";
			mes "Like the heroes...";
			next;
			
			if (select("I can help you:You're hopeless") == 1) {
				emotion e_omg;
				
				mes "[Tim]";
				mes "R-really?! You'd help ME?";
				next;
				
				mes "[Tim]";
				mes "Maybe... maybe I CAN change!";
				#timid_arc = 1;
			}
			break;
		
		case 1:  // Training
			mes "[Tim]";
			mes "*holding wooden sword*";
			mes "I'm... I'm training!";
			next;
			
			mes "[Tim]";
			mes "It's hard but...";
			mes "I won't give up!";
			next;
			
			// After quest
			if (#timid_quest_done) {
				emotion e_no1;
				
				mes "[Tim]";
				mes "I... I DID IT!";
				mes "I defeated my first monster!";
				next;
				
				#timid_arc = 2;
			}
			break;
		
		case 2:  // Confident
			emotion e_ok;
			
			mes "[Tim]";
			mes "Hello, friend!";
			mes "*firm voice*";
			next;
			
			mes "[Tim]";
			mes "Thanks to you, I'm not";
			mes "afraid anymore!";
			next;
			
			mes "[Tim]";
			mes "I'm going to help others now!";
			#timid_arc = 3;
			break;
		
		case 3:  // Hero
			emotion e_no1;
			specialeffect2 EF_BLESSING;
			
			mes "[Hero Tim]";
			mes "Greetings!";
			mes "*confident smile*";
			next;
			
			mes "[Hero Tim]";
			mes "Remember when I was a coward?";
			mes "Look at me now!";
			next;
			
			mes "[Hero Tim]";
			mes "I'm a HERO! And it's";
			mes "all thanks to YOU!";
			break;
	}
	
	close;
}
```

---

## 📊 5 Complete Personality Examples

### 1. Forgetful Grandpa - Comic/Touching

```javascript
//═══════════════════════════════════════════════════════════
// 1. FORGETFUL GRANDPA - COMIC/TOUCHING
//═══════════════════════════════════════════════════════════

prontera,140,170,4	script	Grandpa	4_M_GRAMPA	{
	
	emotion e_dots;
	
	mes "[Grandpa]";
	mes "Hmm? Who are you?";
	mes "*squints*";
	next;
	
	// Wrong name ALWAYS
	.@wrong_names$ = "João:Maria:José:Ana:Pedro";
	.@wrong = rand(1,5);
	
	mes "[Grandpa]";
	mes "Ah yes! " + .@wrong + "!";
	mes "How are you, " + .@wrong + "?";
	next;
	
	mes "[" + strcharinfo(0) + "]";
	mes "Actually, my name is";
	mes strcharinfo(0) + "...";
	next;
	
	emotion e_omg;
	
	mes "[Grandpa]";
	mes "Ah! Sorry, sorry!";
	mes "Memory isn't what it";
	mes "used to be... *cough* *cough*";
	next;
	
	mes "[Grandpa]";
	mes "In MY time... *cough*";
	mes "Things were different...";
	mes "*starts dozing off*";
	next;
	
	mes "[Grandpa]";
	mes "*snoring* Zzzzz...";
	next;
	
	if (select("Let him sleep:Wake gently") == 2) {
		specialeffect2 EF_HIT6;
		emotion e_omg;
		
		mes "[Grandpa]";
		mes "GAH! WHAT?! THE WAR?!";
		mes "GRAB THE WEAPONS!";
		next;
		
		emotion e_swt;
		
		mes "[Grandpa]";
		mes "Ah... no... sorry...";
		mes "*adjusts glasses*";
		mes "Dreamed about the war again...";
		next;
		
		// MOMENT OF LUCIDITY
		emotion e_dots;
		
		mes "[Grandpa]";
		mes "...";
		mes "You know, young one...";
		next;
		
		mes "[Grandpa]";
		mes "I may forget names...";
		mes "I may forget faces...";
		mes "But I NEVER forget...";
		next;
		
		cutin "oldman_wise", 2;
		
		mes "[Grandpa]";
		mes "...that kindness";
		mes "is ALWAYS worth it.";
		next;
		
		mes "[Grandpa]";
		mes "You were kind to me.";
		mes "A forgotten old man...";
		mes "That's rare these days.";
		next;
		
		mes "[Grandpa]";
		mes "Take this. *hands old medallion*";
		mes "It was my late wife's...";
		mes "Take good care of it...";
		
		getitem 2613, 1;  // Medallion
		
		cutin "", 255;
		
		next;
		
		emotion e_zzz;
		
		mes "[Grandpa]";
		mes "*dozes off again*";
		mes "Zzzzz... thank you, João... Zzzzz...";
	}
	
	close;
}
```

### 2-5. Additional Examples

```javascript
// ═══════════════════════════════════════════════════════════
// 4. MYSTERIOUS MERCHANT - SHADOWY/ENIGMATIC
// ═══════════════════════════════════════════════════════════

prontera,170,150,4	script	???#mysterious	4_M_ORIENT01	{
	
	// Only appears at night
	.@hour = gettime(3);
	
	if (.@hour >= 6 && .@hour < 21) {
		mes "^777777(Nobody here...)^000000";
		close;
	}
	
	// DRAMATIC APPEARANCE
	specialeffect EF_DARKBREATH;
	cutin "merchant_mysterious", 2;
	
	mes "[???]";
	mes "*whispers from shadows*";
	mes "Psssst...";
	next;
	
	mes "[???]";
	mes "You... *looks around*";
	mes "...seek something... special?";
	next;
	
	mes "[???]";
	mes "*opens cloak revealing items*";
	mes "I have things you...";
	mes "...WON'T find...";
	mes "..ANYWHERE else...";
	next;
	
	switch(select("What do you have?:Who are you?:Leave")) {
		case 1:  // Items
			mes "[???]";
			mes "*smiles mysteriously*";
			mes "Ah... interested...";
			next;
			
			mes "[???]";
			mes "But FIRST...";
			mes "...I need to know...";
			mes "...if I can TRUST...";
			next;
			
			mes "[???]";
			mes "Answer: What do you";
			mes "desire most?";
			next;
			
			switch(select("Power:Wealth:Knowledge:Revenge")) {
				case 1:  // Power
					mes "[???]";
					mes "Power... *laughs low*";
					mes "Everyone wants power...";
					mes "But few... DESERVE...";
					break;
				
				case 2:  // Wealth
					emotion e_cash;
					mes "[???]";
					mes "Wealth... *shakes head*";
					mes "So... temporary...";
					mes "So... empty...";
					break;
				
				case 3:  // Knowledge
					emotion e_omg;
					mes "[???]";
					mes "Knowledge! *gets excited*";
					mes "THAT... is valuable!";
					mes "You... are wise...";
					next;
					
					mes "[???]";
					mes "Very well...";
					mes "You DESERVE to see...";
					mes "...my collection...";
					// Special shop
					break;
				
				case 4:  // Revenge
					emotion e_gg;
					mes "[???]";
					mes "Revenge... *dark voice*";
					mes "Careful... young one...";
					mes "It consumes... the soul...";
					break;
			}
			break;
		
		case 2:  // Identity
			mes "[???]";
			mes "Who... am I?";
			mes "*laughs mysteriously*";
			next;
			
			mes "[???]";
			mes "I am... nobody...";
			mes "I am... everyone...";
			mes "I am... the shadow...";
			mes "...between worlds...";
			next;
			
			mes "[???]";
			mes "I was... many things...";
			mes "But now... I'm just...";
			mes "...a merchant...";
			mes "...of shadows...";
			break;
		
		case 3:  // Leave
			mes "[???]";
			mes "Go then... *waves*";
			mes "But remember...";
			next;
			
			specialeffect EF_TELEPORTATION;
			
			mes "[???]";
			mes "...I'll always be...";
			mes "...in the shadows...";
			mes "...waiting...";
			mes "*disappears*";
			break;
	}
	
	cutin "", 255;
	close;
}

// ═══════════════════════════════════════════════════════════
// 5. COURT JESTER - ANNOYING COMEDIAN
// ═══════════════════════════════════════════════════════════

prontera,155,140,4	script	Jester	4_M_SITDOWN	{
	
	emotion e_heh;
	specialeffect2 EF_HIT5;
	
	mes "[Jester]";
	mes "HEY! HEY! HEY!";
	mes "*jumps in front of you*";
	mes "Wanna hear a JOKE?!";
	next;
	
	// Always insists 3 times
	.@tries = 0;
	
	while(.@tries < 3) {
		if (select("YES!:NO!") == 2) {
			.@tries++;
			
			switch(.@tries) {
				case 1:
					emotion e_sob;
					mes "[Jester]";
					mes "Awww! But... but...";
					mes "It's FUNNY! I promise!";
					next;
					break;
				
				case 2:
					emotion e_sob2;
					mes "[Jester]";
					mes "PLEEEEASE! ;__;";
					mes "*puppy eyes*";
					mes "Just ONE little joke!";
					next;
					break;
				
				case 3:
					emotion e_ag;
					mes "[Jester]";
					mes "GRRRR! YOU'RE BORING!";
					mes "*throws water bucket*";
					specialeffect2 EF_WATERBALL;
					mes "TAKE THAT!";
					close;
			}
		}
		else {
			break;  // Accepted
		}
	}
	
	// JOKE!
	emotion e_no1;
	
	mes "[Jester]";
	mes "GREAT! *rubs hands*";
	mes "Pay CLOSE attention!";
	next;
	
	// Random joke
	.@joke = rand(1,3);
	
	switch(.@joke) {
		case 1:
			mes "[Jester]";
			mes "Why doesn't the Poring";
			mes "cross the road?";
			next;
			
			mes "^777777(You wait...)^000000";
			next;
			
			mes "[Jester]";
			mes "Because it HOPS!";
			mes "AHAHAHAHA!";
			break;
		
		case 2:
			mes "[Jester]";
			mes "What did the Healer say";
			mes "to the wounded warrior?";
			next;
			
			mes "^777777(...)^000000";
			next;
			
			mes "[Jester]";
			mes "'HEAL with it!'";
			mes "HAHAHAHA! Get it?!";
			mes "HEAL! DEAL! AHAHA!";
			break;
		
		case 3:
			mes "[Jester]";
			mes "Knock knock!";
			next;
			
			mes "[" + strcharinfo(0) + "]";
			mes "Who's there?";
			next;
			
			mes "[Jester]";
			mes "Poring!";
			next;
			
			mes "[" + strcharinfo(0) + "]";
			mes "Poring who?";
			next;
			
			mes "[Jester]";
			mes "Poring you later!";
			mes "AHAHAHAHA! *laughs hard*";
			break;
	}
	
	emotion e_heh2;
	
	mes "[Jester]";
	mes "*rolling on floor laughing*";
	mes "AHAHAHAHA!";
	mes "Isn't it HILARIOUS?!";
	next;
	
	switch(select("Very funny!:...not funny:It was TERRIBLE")) {
		case 1:  // Liked
			emotion e_kis2;
			specialeffect2 EF_ANGEL;
			
			mes "[Jester]";
			mes "YOU'RE AMAZING!";
			mes "*hugs tight*";
			mes "FINALLY someone who";
			mes "APPRECIATES my work!";
			next;
			
			mes "[Jester]";
			mes "Take this! My gift!";
			mes "*hands item*";
			
			getitem 12016, 1;  // Speed Potion
			
			mes "^00FF00Speed Potion!^000000";
			mes "To laugh FASTER!";
			mes "AHAHAHA!";
			break;
		
		case 2:  // Meh
			emotion e_dots;
			
			mes "[Jester]";
			mes "...";
			mes "You have no sense of humor.";
			mes "*mutters: philistine...*";
			break;
		
		case 3:  // Hated
			emotion e_sob2;
			specialeffect2 EF_RAIN;
			
			mes "[Jester]";
			mes "*cries dramatically*";
			mes "WAAAAH! ;____;";
			mes "NOBODY LOVES ME!";
			next;
			
			mes "[Jester]";
			mes "*sobbing*";
			mes "I... *sniff* ...just wanted...";
			mes "*sniff* ...to make people...";
			mes "*sniff* ...LAUGH! ;__;";
			next;
			
			mes "^777777(You feel bad...)^000000";
			break;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You mastered:

✅ **7 Personality Pillars** - Voice, mannerisms, quirks, emotions, backstory, relationships, development  
✅ **Unique speech patterns** - 6+ different styles  
✅ **Memorable mannerisms** - Defining tics  
✅ **Unforgettable quirks** - Unique behaviors  
✅ **Expressive emotions use** - Show, don't tell  
✅ **Deep backstories** - History that explains  
✅ **NPC relationships** - Connected world  
✅ **Development arcs** - Characters evolve  
✅ **5 complete personalities** - Practical examples  
✅ **Character consistency** - Always coherent  

### Personality Creation Checklist

- [ ] Define 3-5 main traits
- [ ] Choose unique speech pattern
- [ ] Add 2-3 mannerisms
- [ ] Create 1-2 memorable quirks
- [ ] Define characteristic emotions
- [ ] Write backstory (optional)
- [ ] Create relationships (optional)
- [ ] Plan development arc (optional)
- [ ] Test consistency in multiple dialogs
- [ ] Get feedback from other players

### Golden Tips

```
1. LESS IS MORE: 3 strong traits > 10 weak ones
2. CONSISTENCY: Character doesn't change without reason
3. SHOW, DON'T TELL: Use actions, not exposition
4. SUBTEXT: What's NOT said matters
5. EVOLUTION: Characters can change over time
6. TEST: Read dialogs out loud
7. DIVERSITY: Avoid stereotypes
8. MOTIVATION: Every character wants SOMETHING
9. FLAWS: Perfect characters are boring
10. LOVE: Create characters YOU love
```

---

**[→ Next Lesson: PROJECT - Complete Merchant NPC](lesson-13-merchant-project.md)**

[← Previous Lesson](lesson-11-dynamic-dialogs.md) | [Back to Module](README.md)
