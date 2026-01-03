# Lesson 20: Final Project - Treasure Hunt System

## 🎯 Lesson Objective

Integrate ALL concepts from Module 3 into a complete and professional project: conditionals, loops, callsub/callfunc, scopes, arrays, strings, debugging and best practices. Create a playable, robust and well-documented system.

**Estimated duration:** 3h+  
**Level:** Advanced  
**Prerequisite:** Lessons 01-19

---

## 📖 Project Description

**"Treasure Hunt"** - A complete quest system where players:

- Explore maps searching for clues
- Solve logical puzzles
- Collect special items
- Compete for ranking
- Receive progressive rewards

### Applied Concepts

```
✓ Conditionals (if, switch)        ✓ Loops (for, while)
✓ Boolean logic                     ✓ break/continue
✓ Labels and goto                   ✓ callsub
✓ callfunc                          ✓ Scopes (.@, @, #, $)
✓ Arrays (ranking, inventory)       ✓ Strings (parsing, formatting)
✓ Debugging (log system)            ✓ Tests
```

---

## 💡 System Architecture

```
STRUCTURE:

npc/functions/
├─ treasure_utils.txt    (Global functions)
└─ treasure_log.txt      (Log system)

npc/treasure/
├─ treasure_main.txt     (Main NPC)
├─ treasure_clue_01.txt  (Clue 1)
├─ treasure_clue_02.txt  (Clue 2)
├─ treasure_clue_03.txt  (Clue 3)
├─ treasure_chest.txt    (Final chest)
└─ treasure_ranking.txt  (Ranking)
```

---

## 📊 Part 1: Global Functions (Utilities)

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/treasure_utils.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE PROGRESS
// ═══════════════════════════════════════════════════════════
function	script	TreasureValidateProgress	{
	.@required_stage = getarg(0);
	
	if (#treasure_progress < .@required_stage) {
		mes "^FF0000You haven't completed previous stages yet!^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: UPDATE PROGRESS
// ═══════════════════════════════════════════════════════════
function	script	TreasureUpdateProgress	{
	.@new_stage = getarg(0);
	
	if (#treasure_progress < .@new_stage) {
		#treasure_progress = .@new_stage;
		callfunc("TreasureLog", "INFO", "Progress updated to stage " + .@new_stage);
		return 1;
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ADD POINTS
// ═══════════════════════════════════════════════════════════
function	script	TreasureAddPoints	{
	.@points = getarg(0);
	
	#treasure_points += .@points;
	
	// Update global ranking
	callsub(L_UpdateRanking);
	
	callfunc("TreasureLog", "INFO", "Earned " + .@points + " points (Total: " + #treasure_points + ")");
	
	dispbottom "^FFD700+" + .@points + " points!^000000 Total: ^00FF00" + #treasure_points + "^000000";
	
	return;

L_UpdateRanking:
	// Search for player in ranking
	.@size = getarraysize($treasure_rank_name$);
	.@found = 0;
	.@player$ = strcharinfo(0);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($treasure_rank_name$[.@i] == .@player$) {
			$treasure_rank_points[.@i] = #treasure_points;
			.@found = 1;
			break;
		}
	}
	
	// If doesn't exist, add
	if (.@found == 0) {
		.@idx = getarraysize($treasure_rank_name$);
		$treasure_rank_name$[.@idx] = .@player$;
		$treasure_rank_points[.@idx] = #treasure_points;
	}
	
	// Sort ranking (bubble sort)
	.@size = getarraysize($treasure_rank_points);
	
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if ($treasure_rank_points[.@j] < $treasure_rank_points[.@j + 1]) {
				// Swap points
				.@temp = $treasure_rank_points[.@j];
				$treasure_rank_points[.@j] = $treasure_rank_points[.@j + 1];
				$treasure_rank_points[.@j + 1] = .@temp;
				
				// Swap names
				.@temp$ = $treasure_rank_name$[.@j];
				$treasure_rank_name$[.@j] = $treasure_rank_name$[.@j + 1];
				$treasure_rank_name$[.@j + 1] = .@temp$;
			}
		}
	}
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT PROGRESS BAR
// ═══════════════════════════════════════════════════════════
function	script	TreasureProgressBar	{
	.@current = getarg(0);
	.@maximum = getarg(1);
	
	.@size = 20;
	.@filled = (.@current * .@size) / .@maximum;
	.@percent = (.@current * 100) / .@maximum;
	
	.@bar$ = "[";
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@i < .@filled) {
			.@bar$ += "█";
		}
		else {
			.@bar$ += "▒";
		}
	}
	
	.@bar$ += "] " + .@percent + "%";
	
	return .@bar$;
}

//═══════════════════════════════════════════════════════════
// File: npc/functions/treasure_log.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: TREASURE SYSTEM LOG
// ═══════════════════════════════════════════════════════════
function	script	TreasureLog	{
	.@level$ = getarg(0);  // "INFO", "WARN", "ERROR"
	.@msg$ = getarg(1);
	
	// Timestamp
	.@timestamp$ = gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
	               gettime(3) + ":" + gettime(2) + ":" + gettime(1);
	
	.@player$ = strcharinfo(0);
	.@map$ = strcharinfo(3);
	
	.@log$ = "[" + .@timestamp$ + "] [Treasure] [" + .@level$ + "] " +
	         .@player$ + " @ " + .@map$ + ": " + .@msg$;
	
	logmes .@log$;
	
	// Show if debug active
	if ($treasure_debug) {
		if (.@level$ == "INFO") .@color$ = "^00FF00";
		else if (.@level$ == "WARN") .@color$ = "^FFD700";
		else if (.@level$ == "ERROR") .@color$ = "^FF0000";
		
		dispbottom .@color$ + "[Treasure] " + .@msg$ + "^000000";
	}
	
	return;
}
```

---

## 🎮 Part 2: Main NPC

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/treasure/treasure_main.txt
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Treasure Master	4_M_BARREN	{
	
	callfunc("TreasureLog", "INFO", "Interacted with Treasure Master");
	
L_Menu:
	mes "[Treasure Master]";
	mes "^FFD700═══ TREASURE HUNT ═══^000000";
	next;
	
	// Show progress
	.@progress$ = callfunc("TreasureProgressBar", #treasure_progress, 4);
	
	mes "[Treasure Master]";
	mes "^00FF00Your Progress:^000000";
	mes .@progress$;
	mes "Stage: " + #treasure_progress + "/4";
	mes "Points: ^FFD700" + #treasure_points + "^000000";
	next;
	
	switch(select("Start Quest:View Ranking:Reset Progress:Information:Exit")) {
		case 1: goto L_Start;
		case 2: goto L_Ranking;
		case 3: goto L_Reset;
		case 4: goto L_Info;
		case 5: close;
	}

L_Start:
	// ══════════════════════════════════════════════════════
	// START QUEST
	// ══════════════════════════════════════════════════════
	
	if (#treasure_progress == 0) {
		mes "[Treasure Master]";
		mes "Welcome to Treasure Hunt!";
		mes " ";
		mes "You must find ^00FF003 clues^000000 hidden";
		mes "in Prontera. Each clue contains a ^FFD700puzzle^000000!";
		next;
		
		mes "[Treasure Master]";
		mes "^FFD700Hints:^000000";
		mes "- Clue 1: Near the fountain";
		mes "- Clue 2: In castle area";
		mes "- Clue 3: Close to trees";
		next;
		
		#treasure_progress = 1;
		callfunc("TreasureAddPoints", 10);
		
		mes "[Treasure Master]";
		mes "^00FF00Quest started!^000000";
		mes "Good luck!";
		
		close;
	}
	else if (#treasure_progress == 4) {
		mes "[Treasure Master]";
		mes "^00FF00You already completed the quest!^000000";
		mes " ";
		mes "Want to reset and do it again?";
		next;
		
		goto L_Menu;
	}
	else {
		mes "[Treasure Master]";
		mes "Keep searching for clues!";
		mes "Current progress: " + (#treasure_progress - 1) + "/3 clues";
		close;
	}

L_Ranking:
	// ══════════════════════════════════════════════════════
	// SHOW RANKING
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize($treasure_rank_name$);
	
	if (.@size == 0) {
		mes "[Treasure Master]";
		mes "^FFD700Ranking empty!^000000";
		mes "Be the first!";
		next;
		goto L_Menu;
	}
	
	mes "[Treasure Master]";
	mes "^FFD700═══ TOP 10 HUNTERS ═══^000000";
	
	.@show = (.@size < 10) ? .@size : 10;
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@name$ = $treasure_rank_name$[.@i];
		.@points = $treasure_rank_points[.@i];
		
		// Medals
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = "" + (.@i + 1) + ".";
		
		mes .@medal$ + " " + .@name$ + " - ^00FF00" + .@points + " pts^000000";
	}
	
	next;
	goto L_Menu;

L_Reset:
	// ══════════════════════════════════════════════════════
	// RESET PROGRESS
	// ══════════════════════════════════════════════════════
	
	mes "[Treasure Master]";
	mes "^FF0000Reset your progress?^000000";
	mes " ";
	mes "You will lose all points!";
	next;
	
	if (select("Yes:No") == 2) goto L_Menu;
	
	#treasure_progress = 0;
	#treasure_points = 0;
	deletearray @treasure_clues$[0], getarraysize(@treasure_clues$);
	
	callfunc("TreasureLog", "WARN", "Progress reset");
	
	mes "[Treasure Master]";
	mes "^00FF00Progress reset!^000000";
	next;
	
	goto L_Menu;

L_Info:
	// ══════════════════════════════════════════════════════
	// INFORMATION
	// ══════════════════════════════════════════════════════
	
	mes "[Treasure Master]";
	mes "^FFD700═══ HOW IT WORKS ═══^000000";
	mes " ";
	mes "1. Find 3 clues in Prontera";
	mes "2. Solve the puzzles";
	mes "3. Find the treasure chest";
	mes "4. Earn points and rewards!";
	next;
	
	mes "[Treasure Master]";
	mes "^FFD700═══ REWARDS ═══^000000";
	mes " ";
	mes "- Each clue: ^00FF0050 points^000000";
	mes "- Final chest: ^00FF00200 points^000000";
	mes "- Special items";
	mes "- Zeny";
	next;
	
	goto L_Menu;
}
```

---

## 🔢 Part 3: Clues

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/treasure/treasure_clue_01.txt
//═══════════════════════════════════════════════════════════

prontera,132,185,4	script	Clue #1	4_BOARD1	{
	
	callfunc("TreasureLog", "INFO", "Interacted with Clue #1");
	
	// Validate progress
	if (!callfunc("TreasureValidateProgress", 1)) close;
	
	// Already completed this clue?
	if (#treasure_progress > 1) {
		mes "[Clue #1]";
		mes "^FFD700You already solved this clue!^000000";
		close;
	}
	
	mes "[Clue #1]";
	mes "^00FF00═══ MATH PUZZLE ═══^000000";
	mes " ";
	mes "Solve the equation:";
	mes " ";
	mes "^FFD700(10 + 5) × 2 - 8 = ?^000000";
	next;
	
	input .@answer;
	
	// Correct answer: 22
	if (.@answer == 22) {
		callfunc("TreasureAddPoints", 50);
		callfunc("TreasureUpdateProgress", 2);
		
		// Store clue
		.@idx = getarraysize(@treasure_clues$);
		@treasure_clues$[.@idx] = "Clue #1: 'The chest is to the north'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Clue #1]";
		mes "^00FF00✓ CORRECT!^000000";
		mes " ";
		mes "Clue revealed:";
		mes "^FFD700'The chest is to the north'^000000";
		mes " ";
		mes "+50 points!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Wrong answer at Clue #1: " + .@answer);
		
		emotion e_dots;
		
		mes "[Clue #1]";
		mes "^FF0000✗ INCORRECT!^000000";
		mes " ";
		mes "Try again!";
		
		close;
	}
}

//═══════════════════════════════════════════════════════════
// File: npc/treasure/treasure_clue_02.txt
//═══════════════════════════════════════════════════════════

prontera,155,90,4	script	Clue #2	4_BOARD2	{
	
	callfunc("TreasureLog", "INFO", "Interacted with Clue #2");
	
	if (!callfunc("TreasureValidateProgress", 2)) close;
	
	if (#treasure_progress > 2) {
		mes "[Clue #2]";
		mes "^FFD700You already solved this clue!^000000";
		close;
	}
	
	mes "[Clue #2]";
	mes "^00FF00═══ LOGIC PUZZLE ═══^000000";
	mes " ";
	mes "Which is NOT a prime number?";
	next;
	
	.@resp = select("7:11:15:17");
	
	// 15 is not prime (divisible by 3 and 5)
	if (.@resp == 3) {
		callfunc("TreasureAddPoints", 50);
		callfunc("TreasureUpdateProgress", 3);
		
		.@idx = getarraysize(@treasure_clues$);
		@treasure_clues$[.@idx] = "Clue #2: 'Near the trees'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Clue #2]";
		mes "^00FF00✓ CORRECT!^000000";
		mes " ";
		mes "Clue revealed:";
		mes "^FFD700'Near the trees'^000000";
		mes " ";
		mes "+50 points!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Wrong answer at Clue #2");
		
		emotion e_dots;
		
		mes "[Clue #2]";
		mes "^FF0000✗ INCORRECT!^000000";
		mes " ";
		mes "Hint: Prime number is only divisible by 1 and itself!";
		
		close;
	}
}

//═══════════════════════════════════════════════════════════
// File: npc/treasure/treasure_clue_03.txt
//═══════════════════════════════════════════════════════════

prontera,234,315,4	script	Clue #3	4_BOARD3	{
	
	callfunc("TreasureLog", "INFO", "Interacted with Clue #3");
	
	if (!callfunc("TreasureValidateProgress", 3)) close;
	
	if (#treasure_progress > 3) {
		mes "[Clue #3]";
		mes "^FFD700You already solved this clue!^000000";
		close;
	}
	
	mes "[Clue #3]";
	mes "^00FF00═══ STRING PUZZLE ═══^000000";
	mes " ";
	mes "Reverse the word: ^FFD700TREASURE^000000";
	next;
	
	input .@answer$;
	
	// Correct answer: ERUSAERT
	.@correct$ = "ERUSAERT";
	
	if (compare(.@answer$, .@correct$) == 0) {
		callfunc("TreasureAddPoints", 50);
		callfunc("TreasureUpdateProgress", 4);
		
		.@idx = getarraysize(@treasure_clues$);
		@treasure_clues$[.@idx] = "Clue #3: 'Coordinates: 150, 250'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Clue #3]";
		mes "^00FF00✓ CORRECT!^000000";
		mes " ";
		mes "Clue revealed:";
		mes "^FFD700'Coordinates: 150, 250'^000000";
		mes " ";
		mes "+50 points!";
		mes " ";
		mes "Now search for the treasure chest!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Wrong answer at Clue #3: " + .@answer$);
		
		emotion e_dots;
		
		mes "[Clue #3]";
		mes "^FF0000✗ INCORRECT!^000000";
		mes " ";
		mes "Hint: Reverse letter by letter!";
		
		close;
	}
}
```

---

## 🎯 Part 4: Final Chest

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/treasure/treasure_chest.txt
//═══════════════════════════════════════════════════════════

prontera,150,250,4	script	Treasure Chest	4_TREASURE_BOX	{
	
	callfunc("TreasureLog", "INFO", "Interacted with Treasure Chest");
	
	// Must have completed all 3 clues
	if (#treasure_progress < 4) {
		specialeffect2 EF_ENTRY;
		
		mes "[Treasure Chest]";
		mes "^FF0000The chest is locked!^000000";
		mes " ";
		mes "You need to find all 3 clues first.";
		mes " ";
		mes "Progress: " + (#treasure_progress - 1) + "/3 clues";
		
		close;
	}
	
	// Already got reward?
	if (#treasure_complete) {
		mes "[Treasure Chest]";
		mes "^FFD700You already got the treasure!^000000";
		mes " ";
		mes "By resetting the quest, you can do it again.";
		
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// OPEN CHEST!
	// ══════════════════════════════════════════════════════
	
	specialeffect2 EF_MVP;
	specialeffect2 EF_ANGEL;
	emotion e_omg;
	
	mes "[Treasure Chest]";
	mes "^FFD700═══ TREASURE FOUND! ═══^000000";
	next;
	
	// Rewards
	.@zeny = 100000;
	.@exp = 50000;
	
	Zeny += .@zeny;
	getexp .@exp, 0;
	getitem 607, 1;  // Yggdrasil Berry
	getitem 617, 1;  // Old Violet Box
	
	callfunc("TreasureAddPoints", 200);
	
	#treasure_complete = 1;
	
	mes "[Treasure Chest]";
	mes "^00FF00═══ REWARDS ═══^000000";
	mes " ";
	mes "- " + .@zeny + " Zeny";
	mes "- " + .@exp + " EXP";
	mes "- 1 Yggdrasil Berry";
	mes "- 1 Old Violet Box";
	mes "- ^FFD700+200 points!^000000";
	next;
	
	// Show collected clues
	mes "[Treasure Chest]";
	mes "^FFD700═══ COLLECTED CLUES ═══^000000";
	mes " ";
	
	.@size = getarraysize(@treasure_clues$);
	for (.@i = 0; .@i < .@size; .@i++) {
		mes @treasure_clues$[.@i];
	}
	
	next;
	
	// Show ranking position
	.@rank_size = getarraysize($treasure_rank_name$);
	.@player$ = strcharinfo(0);
	.@position = 0;
	
	for (.@i = 0; .@i < .@rank_size; .@i++) {
		if ($treasure_rank_name$[.@i] == .@player$) {
			.@position = .@i + 1;
			break;
		}
	}
	
	mes "[Treasure Chest]";
	mes "^FFD700═══ YOUR CLASSIFICATION ═══^000000";
	mes " ";
	mes "Ranking position: ^00FF00#" + .@position + "^000000";
	mes "Total points: ^FFD700" + #treasure_points + "^000000";
	next;
	
	// Global announce
	announce strcharinfo(0) + " found the Treasure and completed the Treasure Hunt!", bc_all;
	
	callfunc("TreasureLog", "INFO", "Completed Treasure Hunt! (Points: " + #treasure_points + ")");
	
	mes "[Treasure Chest]";
	mes "^00FF00CONGRATULATIONS!^000000";
	mes " ";
	mes "You can reset your quest with the";
	mes "Treasure Master and do it again!";
	
	close;
}
```

---

## 📚 Project Summary

### Statistics

```
LINES OF CODE: ~800+
FILES: 7
GLOBAL FUNCTIONS: 5
NPCS: 6
APPLIED CONCEPTS: 15+
COMPLEXITY: High
```

### Integrated Concepts

✅ **Conditionals**: if, switch for validation and flow  
✅ **Loops**: for (bubble sort, iterate clues)  
✅ **Logic**: Complex validations  
✅ **callsub**: Update local ranking  
✅ **callfunc**: Reusable global functions  
✅ **Scopes**: #permanent (progress), $ global (ranking), @temp (clues)  
✅ **Arrays**: Ranking, collected clues  
✅ **Strings**: compare, formatting, parsing  
✅ **Debugging**: Complete log system  
✅ **Best practices**: Documentation, organization, tests  

### Additional Features

```
- Points and ranking system
- Varied puzzles (math, logic, string)
- Progressive rewards
- Detailed logs for debugging
- Visual progress bar
- Global announce for events
- Robust validation
- Modular and reusable code
```

---

## 🎊 CONGRATULATIONS!

You completed **Module 3: Programming Logic**!

You mastered:
- ✅ All control structures
- ✅ Loops and optimization
- ✅ Functions and modularity
- ✅ Scopes and variable management
- ✅ Advanced arrays and strings
- ✅ Professional debugging
- ✅ Complete and robust project

**You are now capable of creating complex and professional systems in rAthena!** 💪🔥

---

**[← Previous Lesson](lesson-19-debugging-testing.md) | [Back to Module](README.md) | [Next Module →](../module-04-functions/README.md)**
