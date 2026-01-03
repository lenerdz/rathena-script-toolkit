# Lesson 14: Variable Scope - Advanced Management

## 🎯 Lesson Objective

Completely master rAthena's variable scope system, understand when to use each type (`.@local`, `@temp`, `.npc`, `$global`, `#permanent`, `##account`, `'instance`), avoid conflicts, manage memory and build efficient and organized systems.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-13

---

## 📖 What Is Scope?

**Scope** determines **where** and **how long** a variable exists!

### Real World Analogy

```
TYPES OF MEMORY:

.@local (Post-it):       @temp (Notebook):
══════════════           ═════════════════
Quick note               Session note
Throw away after use     Keep until exit

.npc (Employee file):    $global (Public board):
═══════════════════      ═══════════════════════
Employee's file          Public notice board
Only they access         Everyone sees

#permanent (HD):         'instance (Private room):
════════════════         ════════════════════════
Saved on player's HD     Only for those in room
Never loses              Erased when room closes
```

---

## 💡 Complete Scope Table

```
╔════════════╦════════════╦═══════════════╦════════════╦═══════════╗
║ PREFIX     ║ NAME       ║ DURATION      ║ ACCESS     ║ MEMORY    ║
╠════════════╬════════════╬═══════════════╬════════════╬═══════════╣
║ .@         ║ Local      ║ End of block  ║ Only func  ║ Minimal   ║
║ @          ║ Temporary  ║ Logout        ║ Player     ║ Low       ║
║ .          ║ NPC        ║ Srv restart   ║ Only NPC   ║ Medium    ║
║ $          ║ Global     ║ Srv restart   ║ Everyone   ║ High      ║
║ #          ║ Permanent  ║ Always        ║ Char       ║ DB        ║
║ ##         ║ Acc Perm   ║ Always        ║ Account    ║ DB        ║
║ '          ║ Instance   ║ End instance  ║ Instance   ║ Medium    ║
╚════════════╩════════════╩═══════════════╩════════════╩═══════════╝
```

---

## 📊 Example 1: Demonstration of All Scopes

```javascript
//═══════════════════════════════════════════════════════════
// NPC: SCOPE DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Scope Demo	4_M_SAGE_C	{
	
	mes "[Scope Demo]";
	mes "I'll show all variable types!";
	next;
	
	// ══════════════════════════════════════════════════════
	// 1. LOCAL VARIABLE (.@)
	// ══════════════════════════════════════════════════════
	
	.@local = 100;
	
	mes "[Scope Demo]";
	mes "^00FF00.@local^000000 (Local)";
	mes "Value: " + .@local;
	mes " ";
	mes "Exists ONLY in this block!";
	mes "Disappears at end of execution.";
	next;
	
	callsub(L_TestLocal);
	
	// ══════════════════════════════════════════════════════
	// 2. TEMPORARY VARIABLE (@)
	// ══════════════════════════════════════════════════════
	
	@temp = 200;
	
	mes "[Scope Demo]";
	mes "^FFD700@temp^000000 (Temporary)";
	mes "Value: " + @temp;
	mes " ";
	mes "Exists until you LOGOUT!";
	mes "Accessible in any NPC.";
	next;
	
	// ══════════════════════════════════════════════════════
	// 3. NPC VARIABLE (.)
	// ══════════════════════════════════════════════════════
	
	.npc++;
	
	mes "[Scope Demo]";
	mes "^0000FF.npc^000000 (NPC)";
	mes "Value: " + .npc;
	mes " ";
	mes "Belongs to THIS NPC!";
	mes "Persists until server restart.";
	mes "Other players see same value!";
	next;
	
	// ══════════════════════════════════════════════════════
	// 4. GLOBAL VARIABLE ($)
	// ══════════════════════════════════════════════════════
	
	$global++;
	
	mes "[Scope Demo]";
	mes "^FF0000$global^000000 (Global)";
	mes "Value: " + $global;
	mes " ";
	mes "Shared by ENTIRE SERVER!";
	mes "Any NPC can access/modify.";
	next;
	
	// ══════════════════════════════════════════════════════
	// 5. PERMANENT VARIABLE (#)
	// ══════════════════════════════════════════════════════
	
	#permanent++;
	
	mes "[Scope Demo]";
	mes "^FF00FF#permanent^000000 (Permanent)";
	mes "Value: " + #permanent;
	mes " ";
	mes "Saved in DATABASE!";
	mes "Never loses (until char deletion).";
	next;
	
	// ══════════════════════════════════════════════════════
	// 6. ACCOUNT VARIABLE (##)
	// ══════════════════════════════════════════════════════
	
	##account++;
	
	mes "[Scope Demo]";
	mes "^00FFFF##account^000000 (Account)";
	mes "Value: " + ##account;
	mes " ";
	mes "Shared between ALL chars!";
	mes "From same account.";
	next;
	
	// ══════════════════════════════════════════════════════
	// SUMMARY
	// ══════════════════════════════════════════════════════
	
	mes "[Scope Demo]";
	mes "^FFD700═══ SUMMARY ═══^000000";
	mes " ";
	mes "^00FF00.@local^000000: " + .@local + " (100)";
	mes "^FFD700@temp^000000: " + @temp + " (200)";
	mes "^0000FF.npc^000000: " + .npc;
	mes "^FF0000$global^000000: " + $global;
	mes "^FF00FF#permanent^000000: " + #permanent;
	mes "^00FFFF##account^000000: " + ##account;
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROUTINE: TEST LOCAL
// ═══════════════════════════════════════════════════════════

L_TestLocal:
	.@local_sub = 999;
	
	mes "[Subroutine]";
	mes "Inside subroutine:";
	mes ".@local (main): ^FF0000EMPTY^000000";  // Doesn't exist here!
	mes ".@local_sub: " + .@local_sub;
	next;
	
	// .@local from main DOESN'T exist here!
	// .@local_sub dies at return
	
	return;
}
```

**Variable Lifetime Visualization:**

```
TIMELINE:

NPC starts:
├─ .@local = 100     [BORN]
├─ @temp = 200       [BORN]
├─ .npc++            [ALREADY EXISTS]
├─ $global++         [ALREADY EXISTS]
├─ #permanent++      [ALREADY EXISTS]
└─ ##account++       [ALREADY EXISTS]

callsub(L_TestLocal):
├─ .@local = ?       [DIED! New scope]
└─ .@local_sub = 999 [BORN]

return:
└─ .@local_sub       [DIES]

close:
└─ .@local           [DIES]

Player logs out:
└─ @temp             [DIES]

Server restarts:
├─ .npc              [DIES]
└─ $global           [DIES]

Always persist:
├─ #permanent        [NEVER DIES]
└─ ##account         [NEVER DIES]
```

---

## 🎮 Example 2: When to Use Each Type

```javascript
//═══════════════════════════════════════════════════════════
// PRACTICAL GUIDE: WHEN TO USE EACH SCOPE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Example Shop	4_M_01	{
	
	// ══════════════════════════════════════════════════════
	// .@local - TEMPORARY CALCULATIONS
	// ══════════════════════════════════════════════════════
	
	mes "[Shop]";
	mes "Red Potion: 50z";
	mes "Quantity?";
	input .@quantity, 1, 100;
	
	.@total = .@quantity * 50;  // ← Temporary calculation
	
	if (Zeny < .@total) {
		mes "[Shop]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// @temp - SESSION DATA
	// ══════════════════════════════════════════════════════
	
	@last_purchase = gettimetick(2);  // ← Purchase timestamp
	@times_bought++;                   // ← Session counter
	
	// ══════════════════════════════════════════════════════
	// .npc - NPC STATE
	// ══════════════════════════════════════════════════════
	
	.total_sales++;                    // ← NPC total sales
	.total_profit += .@total;          // ← Accumulated profit
	
	// ══════════════════════════════════════════════════════
	// $ global - SERVER EVENTS
	// ══════════════════════════════════════════════════════
	
	if ($discount_event) {             // ← Global event active?
		.@total = .@total * 80 / 100;  // 20% discount
		mes "[Shop]";
		mes "^00FF00Event discount: 20%!^000000";
	}
	
	// ══════════════════════════════════════════════════════
	// #permanent - PLAYER PROGRESS
	// ══════════════════════════════════════════════════════
	
	#total_purchases++;                // ← Total purchases (always)
	#total_spent += .@total;           // ← Total spent (permanent)
	
	// Loyalty system
	if (#total_purchases >= 100) {
		mes "[Shop]";
		mes "^FFD700You are VIP customer!^000000";
		mes "Got 10% discount!";
		.@total = .@total * 90 / 100;
	}
	
	// ══════════════════════════════════════════════════════
	// ##account - ACCOUNT DATA
	// ══════════════════════════════════════════════════════
	
	##account_purchases++;             // ← All chars in account
	
	// ══════════════════════════════════════════════════════
	// EXECUTE PURCHASE
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@total;
	getitem 501, .@quantity;
	
	emotion e_cash;
	
	mes "[Shop]";
	mes "^00FF00Purchase complete!^000000";
	mes " ";
	mes "Items: " + .@quantity + "x Red Potion";
	mes "Total: " + .@total + "z";
	mes " ";
	mes "^FFD700Statistics:^000000";
	mes "Purchases (session): " + @times_bought;
	mes "Purchases (char): " + #total_purchases;
	mes "Purchases (account): " + ##account_purchases;
	
	close;
	
// ═══════════════════════════════════════════════════════════
// OnInit - NPC INITIALIZATION
// ═══════════════════════════════════════════════════════════

OnInit:
	// .npc variables are initialized here
	.total_sales = 0;
	.total_profit = 0;
	end;
}
```

**Scope Decision:**

```
QUESTION: "I need to remember this..."

...only for this calculation?
└─→ .@local

...until player logs out?
└─→ @temp

...between different players using this NPC?
└─→ .npc

...across ENTIRE server?
└─→ $global

...permanently for this char?
└─→ #permanent

...permanently for entire account?
└─→ ##account

...only in this instance/dungeon?
└─→ 'instance
```

---

## 🔢 Example 3: Conflicts and Solutions

```javascript
//═══════════════════════════════════════════════════════════
// CONFLICT DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Conflict Demo	4_M_SAGE_A	{
	
	// ══════════════════════════════════════════════════════
	// PROBLEM: @temp VARIABLE SHARED
	// ══════════════════════════════════════════════════════
	
	mes "[Conflict Demo]";
	mes "^FF0000PROBLEM:^000000 @temp is shared!";
	next;
	
	@value = 100;
	
	mes "[Conflict Demo]";
	mes "Set @value = 100";
	next;
	
	callsub(L_Modify);
	
	mes "[Conflict Demo]";
	mes "After subroutine:";
	mes "@value = " + @value;  // ← CHANGED to 999!
	mes " ";
	mes "^FF0000Was modified by subroutine!^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// SOLUTION: USE .@local
	// ══════════════════════════════════════════════════════
	
	mes "[Conflict Demo]";
	mes "^00FF00SOLUTION:^000000 Use .@local!";
	next;
	
	.@value = 100;
	
	mes "[Conflict Demo]";
	mes "Set .@value = 100";
	next;
	
	callsub(L_ModifyLocal);
	
	mes "[Conflict Demo]";
	mes "After subroutine:";
	mes ".@value = " + .@value;  // ← STILL 100!
	mes " ";
	mes "^00FF00Not affected!^000000";
	
	close;

L_Modify:
	@value = 999;  // ← Modifies main's variable!
	return;

L_ModifyLocal:
	.@value = 999;  // ← LOCAL variable of subroutine
	return;  // .@value dies here
}

//═══════════════════════════════════════════════════════════
// ANOTHER EXAMPLE: CONFLICT BETWEEN NPCs
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	NPC A	4_M_01	{
	
	@shared = 100;
	
	mes "[NPC A]";
	mes "Set @shared = 100";
	mes "Now talk to NPC B!";
	
	close;
}

prontera,157,155,4	script	NPC B	4_M_02	{
	
	mes "[NPC B]";
	mes "@shared = " + @shared;
	mes " ";
	
	if (@shared == 100) {
		mes "^00FF00Received value from NPC A!^000000";
		mes " ";
		mes "This can be useful or DANGEROUS!";
	} else {
		mes "Variable empty or from another NPC.";
	}
	
	close;
}
```

**Golden Rule:**

```
✅ USE .@local for:
   └─ Temporary calculations
   └─ Loops
   └─ Helper variables

✅ USE @temp for:
   └─ Pass data between NPCs
   └─ Store player choices
   └─ Session data

❌ AVOID @temp if:
   └─ Doesn't need to persist
   └─ Can cause conflict
   └─ Just a calculation
```

---

## 🎯 Example 4: Quest System with Multiple Scopes

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: BOUNTY HUNTER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest Master	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// #permanent - QUEST STATE
	// ══════════════════════════════════════════════════════
	
	switch(#quest_state) {
		case 0: goto L_Start;
		case 1: goto L_Progress;
		case 2: goto L_Complete;
	}

L_Start:
	mes "[Quest Master]";
	mes "Kill ^FF000050 Porings^000000!";
	next;
	
	if (select("Accept:Refuse") == 2) close;
	
	#quest_state = 1;
	#quest_kills = 0;  // ← Permanent counter
	
	mes "[Quest Master]";
	mes "Good luck!";
	close;

L_Progress:
	// .@local - Temporary calculation
	.@remaining = 50 - #quest_kills;
	.@percent = (#quest_kills * 100) / 50;
	
	mes "[Quest Master]";
	mes "Progress: ^00FF00" + #quest_kills + "/50^000000";
	mes "Remaining: " + .@remaining;
	mes "Progress: " + .@percent + "%";
	next;
	
	if (#quest_kills >= 50) {
		#quest_state = 2;
		
		// .npc - NPC statistics
		.quests_completed++;
		
		// $ global - Global ranking
		$total_quests_completed++;
		
		mes "[Quest Master]";
		mes "^00FF00Quest Complete!^000000";
		mes "Get your reward!";
		next;
		
		goto L_Complete;
	}
	
	mes "[Quest Master]";
	mes "Keep hunting!";
	close;

L_Complete:
	// ## account - Unique reward per account
	if (##quest_reward_taken == 0) {
		getitem 501, 50;
		Zeny += 50000;
		##quest_reward_taken = 1;
		
		mes "[Quest Master]";
		mes "^00FF00Reward:^000000";
		mes "- 50 Red Potions";
		mes "- 50,000 Zeny";
	} else {
		mes "[Quest Master]";
		mes "You already took the reward!";
		mes "(limit: 1 per account)";
	}
	
	close;

// ═══════════════════════════════════════════════════════════
// OnNPCKillEvent - KILL COUNTER
// ═══════════════════════════════════════════════════════════

OnNPCKillEvent:
	// Check if Poring (ID 1002)
	if (killedrid == 1002 && #quest_state == 1) {
		#quest_kills++;
		
		// @temp - Visual feedback
		@last_kill = gettimetick(2);
		
		dispbottom "Poring killed! [" + #quest_kills + "/50]";
		
		if (#quest_kills >= 50) {
			announce strcharinfo(0) + " completed Bounty Hunter quest!", bc_all;
		}
	}
	end;
}
```

**Scope Usage:**

```
#quest_state      → Permanent (progress)
#quest_kills      → Permanent (counter)
##quest_reward    → Account (limit per account)
.@remaining       → Local (temporary calculation)
.@percent         → Local (temporary calculation)
@last_kill        → Temp (visual feedback)
.quests_completed → NPC (NPC statistics)
$total_quests     → Global (server ranking)
```

---

## 📚 Best Practices

### Performance

```
SPEED (fastest → slowest):
1. .@local     (VERY FAST)
2. @temp       (FAST)
3. .npc        (MEDIUM)
4. $global     (MEDIUM)
5. #permanent  (SLOW - accesses DB)
6. ##account   (SLOW - accesses DB)

RULE: Use the MOST RESTRICTED scope possible!
```

### Memory

```
MEMORY CONSUMPTION (lower → higher):
1. .@local     (minimal - dies quickly)
2. @temp       (low - until logout)
3. .npc        (medium - per NPC)
4. $global     (high - entire server)
5. #permanent  (DB - permanent)
6. ##account   (DB - permanent)

RULE: Don't use #permanent for temporary data!
```

### Naming

```
✅ GOOD:
.@total_price
@quest_progress
.sales_today
$event_active
#vip_level
##cash_points

❌ BAD:
.@a
@x
.var
$g
#p
##temp
```

---

## 📚 Summary

You learned:

✅ **7 scope types** - .@, @, ., $, #, ##, '  
✅ **Duration** - When each variable dies  
✅ **Access** - Who can see each variable  
✅ **Performance** - Speed and memory  
✅ **Conflicts** - How to avoid bugs  
✅ **When to use** - Correct decision  
✅ **Best practices** - Clean code  
✅ **Real examples** - Complete quest  

### Mastery Checklist

- [ ] Know the 7 scopes?
- [ ] Know when to use each?
- [ ] Avoid @temp unnecessarily?
- [ ] Use .@local for calculations?
- [ ] Use #permanent only for important data?
- [ ] Name variables descriptively?
- [ ] Understand performance impact?

### Quick Decision Table

```
SITUATION                             SCOPE
══════════════════════════════════    ══════
Temporary calculation              → .@local
Loop                               → .@local
Pass data between NPCs (session)   → @temp
Quest progress (permanent)         → #permanent
Server event                       → $global
NPC statistics                     → .npc
Limit per account                  → ##account
Dungeon/Instance                   → 'instance
```

---

**[→ Next Lesson: Recursion](lesson-15-recursion.md)**

[← Previous Lesson](lesson-13-callfunc.md) | [Back to Module](README.md)
