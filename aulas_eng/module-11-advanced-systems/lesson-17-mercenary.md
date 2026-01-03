# Lesson 17: Mercenary System

## 🎯 Objective
Implement complete mercenary system: hiring, control, stats, skills and mercenary management.

**Duration:** 1.5 hours | **Level:** Advanced

---

## 📖 What Are Mercenaries?

**Mercenaries** = Soldiers hired temporarily to fight alongside you.

**Differences:**

| Pet | Homunculus | Mercenary |
|-----|------------|-----------|
| Permanent | Alchemist only, Grows/evolves | ANY class |
| Just follows | Fights, permanent | TEMPORARY (time limit) |
| Intimacy | - | Hired by Zeny/time, Fixed stats |

---

## 💡 Mercenary Types

**Basic Mercenaries:**
- **ARCHER**: Range attack, Medium damage, Skills: Double Strafe, Arrow Shower
- **SWORDSMAN**: Melee tank, High HP/DEF, Skills: Bash, Provoke
- **SPEARMAN**: Melee DPS, High damage, Skills: Pierce, Spear Boomerang

---

## 🎨 Mercenary Commands

```javascript
// Create mercenary
mercenary_create mercenary_id, contract_time;  // time in milliseconds
mercenary_create 6017, 1800000;  // 30 minutes

// Dismiss
mercenary_delete;

// Heal mercenary
mercenary_heal hp_amount, sp_amount;
mercenary_heal 1000, 500;  // +1000 HP, +500 SP

// Apply status
mercenary_sc_start status_type, duration, level;
mercenary_sc_start SC_BLESSING, 300000, 10;

// Get/Set calls (contracts)
.@calls = mercenary_get_calls(mercenary_id);
mercenary_set_calls mercenary_id, amount;

// Get/Set faith (reputation)
.@faith = mercenary_get_faith(mercenary_id);
mercenary_set_faith mercenary_id, value;

// Get info
getmercinfo(type)
// 0=Merc ID, 1=Class, 2=HP, 3=Max HP, 4=SP, 5=Max SP, 6=Kill Count, 7=Contract Time Left(ms)
```

---

## 🔧 Mercenary Hiring Agency (Optimized)

```javascript
prontera,140,180,4	script	Mercenary Agency	4_M_JOB_KNIGHT1	{
	mes "[Mercenary Agent]";
	mes "Hire professional mercenaries!";
	next;
	
	if (getmercinfo(0) > 0) {
		.@merc_class = getmercinfo(1);
		.@time_left = getmercinfo(7);
		.@minutes = .@time_left / 60000;
		
		mes "Active: " + strmobinfo(1, .@merc_class);
		mes "Time left: ^0000FF" + .@minutes + " minutes^000000";
		next;
		
		switch (select("Status:Extend:Dismiss:Cancel")) {
			case 1: goto L_Status;
			case 2: goto L_Extend;
			case 3: goto L_Dismiss;
			case 4: close;
		}
	}
	
	mes "Choose mercenary type:";
	next;
	
	switch (select("Archer (Range):Swordsman (Tank):Spearman (DPS):Cancel")) {
		case 1: .@merc_id = 6017; .@name$ = "Archer"; .@p30 = 50000; .@p60 = 90000; break;
		case 2: .@merc_id = 6018; .@name$ = "Swordsman"; .@p30 = 60000; .@p60 = 100000; break;
		case 3: .@merc_id = 6019; .@name$ = "Spearman"; .@p30 = 70000; .@p60 = 120000; break;
		case 4: close;
	}
	
	mes "^0000FF" + .@name$ + " Mercenary^000000";
	mes "Contract duration:";
	mes "1. 30 min - ^FF0000" + .@p30 + " Zeny^000000";
	mes "2. 60 min - ^FF0000" + .@p60 + " Zeny^000000";
	next;
	
	.@choice = select("30 minutes:60 minutes:Cancel");
	if (.@choice == 3) close;
	
	if (.@choice == 1) {
		.@time = 1800000; .@price = .@p30; .@dur$ = "30 minutes";
	} else {
		.@time = 3600000; .@price = .@p60; .@dur$ = "60 minutes";
	}
	
	mes "Contract: ^0000FF" + .@name$ + "^000000";
	mes "Duration: ^00FF00" + .@dur$ + "^000000";
	mes "Cost: ^FF0000" + .@price + " Zeny^000000";
	next;
	
	if (select("Hire:Cancel") == 2) close;
	if (Zeny < .@price) { mes "^FF0000Not enough Zeny!^000000"; close; }
	
	Zeny -= .@price;
	mercenary_create .@merc_id, .@time;
	
	mes "^00FF00Contract completed!^000000";
	mes "Your mercenary is ready for battle!";
	specialeffect2 EF_ENHANCEMENT;
	close;

L_Status:
	.@merc_class = getmercinfo(1);
	.@merc_hp = getmercinfo(2);
	.@merc_maxhp = getmercinfo(3);
	.@merc_kills = getmercinfo(6);
	.@merc_time = getmercinfo(7);
	
	mes "[Status]";
	mes "Type: " + strmobinfo(1, .@merc_class);
	mes "HP: ^00FF00" + .@merc_hp + "^000000 / " + .@merc_maxhp;
	mes "Kills: ^FFD700" + .@merc_kills + "^000000";
	mes "Time left: ^FF0000" + (.@merc_time / 60000) + " min^000000";
	close;

L_Extend:
	mes "Extend contract:";
	mes "1. +30 min - ^FF000050,000 Zeny^000000";
	mes "2. +60 min - ^FF000090,000 Zeny^000000";
	next;
	.@choice = select("30 min:60 min:Cancel");
	if (.@choice == 3) close;
	.@price = (.@choice == 1) ? 50000 : 90000;
	if (Zeny < .@price) { mes "Not enough Zeny!"; close; }
	Zeny -= .@price;
	mes "^00FF00Contract extended!^000000";
	close;

L_Dismiss:
	mes "Dismiss mercenary?";
	mes "^FF0000Remaining time will be lost!^000000";
	next;
	if (select("Yes:No") == 2) close;
	mercenary_delete;
	mes "Mercenary dismissed.";
	close;
}
```

---

## 📊 Faith System (Reputation)

```javascript
-	script	MercenaryFaith	-1,{
end;

OnNPCKillEvent:
	if (getmercinfo(0) == 0) end;
	
	.@kills = getmercinfo(6);
	
	if (.@kills % 10 == 0) {  // Every 10 kills, +1 faith
		.@merc_id = getmercinfo(1);
		.@current_faith = mercenary_get_faith(.@merc_id);
		
		if (.@current_faith < 1000) {
			mercenary_set_faith .@merc_id, .@current_faith + 1;
			dispbottom "Mercenary Faith: +" + (.@current_faith + 1);
		}
	}
	end;
}
```

---

## 🎁 Mercenary Bonus by Faith

```javascript
function	script	MercenaryBonus	{
	if (getmercinfo(0) == 0) return 0;
	
	.@merc_id = getmercinfo(1);
	.@faith = mercenary_get_faith(.@merc_id);
	
	if (.@faith >= 800) {
		bonus bAtkRate, 10;  // High faith: +10% ATK
	} else if (.@faith >= 500) {
		bonus bAtkRate, 5;  // Medium faith: +5% ATK
	}
	
	return 1;
}
```

---

## 📚 Summary
✅ Mercenary system ✅ Pet/Hom/Merc differences ✅ Mercenary commands ✅ Hiring NPC ✅ Time/contract system ✅ Faith system ✅ Faith-based bonus ✅ Complete mercenary management

**[→ Next: Evolution Systems](lesson-18-evolution.md)**
[← Previous](lesson-16-homunculus.md) | [Module](README.md)
