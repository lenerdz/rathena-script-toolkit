# Lesson 16: Homunculus System and AI

## 🎯 Objective
Master Homunculus system: creation, evolution, skills, intimacy, feeding and AI customization.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 What Are Homunculus?

**Homunculus** = Exclusive companions for **Alchemist/Creator** class.

**Differences: Pet vs Homunculus**

| Pet | Homunculus |
|-----|------------|
| Any class | ONLY Alchemist/Creator |
| Just follows, gives bonus | ACTIVELY FIGHTS |
| Don't fight | Gain EXP and Level UP |
| Simple intimacy | Own skills, Evolution, Customizable AI |

---

## 💡 Homunculus Types

**Normal (Lv 1-99):**
- **LIF** (Lifilis): Support/Heal - Skills: Healing, Resurrection
- **AMISTR** (Amistr): Tank/Defense - Skills: Bulwark, Defense
- **FILIR** (Filir): DPS/Speed - Skills: Flitting, Moonlight
- **VANILMIRTH** (Vanilmirth): Mage/INT - Skills: Caprice, Chaotic Blessings

**Homunculus S (Evolved):**
- Lif → **EIRA** | Amistr → **BAYERI** | Filir → **SERA** | Vanilmirth → **DIETER**

---

## 🎨 Homunculus Commands

```javascript
// Evolve Homunculus
homevolution;  // Requires Lv 99 + intimacy 910+

// Create embryo
morphembryo;

// Mutate Homunculus
hommutate homun_id;  // 6001=Lif, 6002=Amistr, 6003=Filir, 6004=Vanilmirth

// Get info
gethominfo(type)
// 0=Hom ID, 1=Class, 2=Name, 3=Intimacy, 4=Hunger, 5=Rename flag, 6=Base Level, 7=Max HP, 8=Max SP

// Check if active
checkhomcall()

// Reset stats
homshuffle;

// Example:
.@hom_level = gethominfo(6);
.@hom_intimacy = gethominfo(3);
if (.@hom_level >= 99 && .@hom_intimacy >= 910) {
    mes "Ready to evolve!";
}
```

---

## 🔧 Homunculus Manager NPC (Optimized)

```javascript
alde_alche,175,107,4	script	Homunculus Expert	4_M_ALCHE_A	{
	if (Class != Job_Alchemist && Class != Job_Creator && Class != Job_Baby_Alchemist) {
		mes "Only Alchemists!";
		close;
	}
	
	mes "[Homunculus Expert]";
	mes "^0000FFHomunculus Management^000000";
	next;
	
	if (!checkhomcall()) {
		mes "No active Homunculus.";
		next;
		switch (select("Create Embryo:Info:Cancel")) {
			case 1: goto L_CreateEmbryo;
			case 2: goto L_Info;
			case 3: close;
		}
	}
	
	mes "Your Homunculus is active!";
	next;
	
	switch (select("Status:Evolve:Reset Stats:Rename:Cancel")) {
		case 1: goto L_Status;
		case 2: goto L_Evolve;
		case 3: goto L_Reset;
		case 4: goto L_Rename;
		case 5: close;
	}

L_CreateEmbryo:
	mes "Create random Embryo?";
	mes "Cost: ^FF0000100,000 Zeny^000000";
	next;
	if (select("Yes:No") == 2) close;
	if (Zeny < 100000) { mes "Not enough Zeny!"; close; }
	Zeny -= 100000;
	morphembryo;
	mes "^00FF00Embryo created!^000000";
	mes "Use ^0000FFCall Homunculus^000000 skill!";
	close;

L_Status:
	.@hom_class = gethominfo(1);
	.@hom_name$ = gethominfo(2);
	.@hom_intimacy = gethominfo(3);
	.@hom_hunger = gethominfo(4);
	.@hom_level = gethominfo(6);
	.@hom_hp = gethominfo(7);
	.@hom_sp = gethominfo(8);
	
	mes "[Status]";
	mes "Name: ^FFD700" + .@hom_name$ + "^000000";
	mes "Type: " + strmobinfo(1, .@hom_class);
	mes "Level: " + .@hom_level + "/99";
	mes "HP: " + .@hom_hp + " | SP: " + .@hom_sp;
	mes "Intimacy: ^00FF00" + .@hom_intimacy + "/1000^000000";
	mes "Hunger: ^FF0000" + .@hom_hunger + "/100^000000";
	next;
	
	if (.@hom_intimacy >= 910) {
		mes "^00FF00❤ LOYAL ❤^000000 - Ready to evolve!";
	} else if (.@hom_intimacy >= 750) {
		mes "^0000FF😊 CORDIAL^000000";
	} else {
		mes "^FF0000😟 UNHAPPY^000000 - Feed more!";
	}
	close;

L_Evolve:
	.@hom_level = gethominfo(6);
	.@hom_intimacy = gethominfo(3);
	.@hom_class = gethominfo(1);
	
	if (.@hom_level < 99) {
		mes "Requires Level 99! Current: " + .@hom_level;
		close;
	}
	if (.@hom_intimacy < 910) {
		mes "Requires Intimacy 910! Current: " + .@hom_intimacy;
		close;
	}
	if (.@hom_class >= 6048) {
		mes "Already evolved (S)!";
		close;
	}
	
	switch (.@hom_class) {
		case 6001: .@new_name$ = "EIRA"; break;
		case 6002: .@new_name$ = "BAYERI"; break;
		case 6003: .@new_name$ = "SERA"; break;
		case 6004: .@new_name$ = "DIETER"; break;
	}
	
	mes "Evolve to: ^00FF00" + .@new_name$ + "^000000";
	mes "Stats reset to Lv 1 but MUCH higher potential!";
	next;
	if (select("Evolve!:Cancel") == 2) close;
	
	homevolution;
	mes "^00FF00EVOLUTION COMPLETE!^000000";
	mes "Your Homunculus is now: ^FFD700" + .@new_name$ + "^000000!";
	specialeffect2 EF_MAGNUMBREAK;
	close;

L_Reset:
	mes "Reset stats?";
	mes "Cost: ^FF0000500,000 Zeny^000000";
	next;
	if (select("Yes:No") == 2) close;
	if (Zeny < 500000) { mes "Not enough Zeny!"; close; }
	Zeny -= 500000;
	homshuffle;
	mes "^00FF00Stats reset!^000000";
	close;

L_Rename:
	if (gethominfo(5) == 1) { mes "Already renamed!"; close; }
	mes "Enter new name:";
	next;
	input .@new_name$;
	if (getstrlen(.@new_name$) < 3 || getstrlen(.@new_name$) > 24) { mes "Invalid name!"; close; }
	mes "Rename to: ^0000FF" + .@new_name$ + "^000000";
	mes "Cost: ^FF0000100,000 Zeny^000000";
	next;
	if (select("Confirm:Cancel") == 2) close;
	if (Zeny < 100000) { mes "Not enough Zeny!"; close; }
	Zeny -= 100000;
	atcommand "@homname " + .@new_name$;
	mes "^00FF00Renamed!^000000";
	close;

L_Info:
	mes "^FFD700Types:^000000";
	mes "^00FF00LIF^000000 - Support/Heal";
	mes "^FF0000AMISTR^000000 - Tank";
	mes "^0000FFFILIR^000000 - DPS";
	mes "^FF00FFVANILMIRTH^000000 - Mage";
	next;
	mes "^FFD700Evolution:^000000";
	mes "Lv 99 + Intimacy 910+ → Evolve to S form!";
	mes "Lif→EIRA, Amistr→BAYERI, Filir→SERA, Vanilmirth→DIETER";
	close;
}
```

---

## 🤖 Custom AI System

Homunculus AI uses Lua scripts located in: `AI/USER_AI/AI.lua`

```lua
-- Simplified AI example
function OnInit()
    MyState = {
        AttackRange = 2,
        ChaseRange = 10,
        AggressiveMode = true
    }
end

function OnAIProcess()
    local MyID = GetV(V_OWNER, MyID)
    local MyEnemy = GetV(V_TARGET, MyID)
    
    if MyEnemy == 0 then
        MyEnemy = GetEnemy(MyID)
        if MyEnemy ~= 0 then
            SetV(V_TARGET, MyID, MyEnemy)
        end
    end
    
    if MyEnemy ~= 0 then
        Attack(MyID, MyEnemy)
    end
end
```

---

## 📚 Summary
✅ Pet vs Homunculus differences ✅ Homunculus types (Normal and S) ✅ Commands (homevolution, gethominfo, etc) ✅ Intimacy and hunger system ✅ Complete management NPC ✅ Evolution to S form ✅ Stats reset ✅ AI customization intro

**[→ Next: Mercenary System](lesson-17-mercenary.md)**
[← Previous](lesson-15-pet-system.md) | [Module](README.md)
