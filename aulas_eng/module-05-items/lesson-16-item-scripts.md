# Lesson 16: Custom Item Scripts

## 🎯 Lesson Objective

Master creating custom scripts for consumable items, implementing unique special effects, complex validations, cooldowns, environment interactions, and creating innovative gameplay experiences through programmable items that go beyond standard mechanics.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lesson 15 (Combos)

---

## 📖 What Are Item Scripts?

### Real World Analogy

```
MAGIC POTION vs PROGRAMMABLE POTION:

Normal Potion:
├─ Heals 100 HP
└─ End

Programmable Potion:
├─ IF in combat: heal 100 HP
├─ IF safe: heal 150 HP + remove poison
├─ IF mage: +MATK for 5 min
├─ COOLDOWN: 30 seconds
└─ = INTELLIGENT BEHAVIOR!

RAGNAROK = Scripts in items = INFINITE POWER!
```

---

## 💡 Scripts in item_db.yml

### Basic Structure

```yaml
#═══════════════════════════════════════════════════════════
# STRUCTURE IN item_db.yml
#═══════════════════════════════════════════════════════════

- Id: 12000
  AegisName: Custom_Potion
  Name: Custom Healing Potion
  Type: Healing
  Buy: 1000
  Weight: 10
  Script: |
    // YOUR CODE HERE!
    itemheal 100, 0;
    dispbottom "You feel better!";

/*
IMPORTANT:
- Script: | indicates block start
- Indentation mandatory (2-4 spaces)
- Uses ALL script commands
- Executes when item is used
- No function/NPC wrapper
*/

#═══════════════════════════════════════════════════════════
# EXAMPLE 1: Potion with Extra Effect
#═══════════════════════════════════════════════════════════

- Id: 12001
  AegisName: Power_Potion
  Name: Power Potion
  Type: Healing
  Script: |
    // Heal HP
    itemheal 150, 0;
    
    // Temporary buff
    sc_start SC_INCATKRATE, 60000, 20;
    
    // Feedback
    dispbottom "HP restored + ATK increased!";
    specialeffect2 EF_HEAL;

/*
EFFECT:
1. Heals 150 HP
2. +20% ATK for 1 minute
3. Message + visual effect
*/

#═══════════════════════════════════════════════════════════
# EXAMPLE 2: Item with Validation
#═══════════════════════════════════════════════════════════

- Id: 12002
  AegisName: Combat_Potion
  Name: Combat Potion
  Type: Healing
  Script: |
    // Check if in PvP
    if (getmapflag(strcharinfo(3), mf_pvp)) {
        dispbottom "Cannot use in PvP!";
        end;
    }
    
    // Check cooldown
    if (#combat_potion_cd > gettimetick(2)) {
        .@remaining = #combat_potion_cd - gettimetick(2);
        dispbottom "Cooldown: " + .@remaining + "s";
        end;
    }
    
    // Apply effect
    percentheal 50, 50;
    #combat_potion_cd = gettimetick(2) + 30;
    
    dispbottom "50% HP/SP restored!";

/*
CHARACTERISTICS:
- Blocked in PvP
- 30 second cooldown
- Heals 50% HP/SP
*/

#═══════════════════════════════════════════════════════════
# EXAMPLE 3: Teleport Item
#═══════════════════════════════════════════════════════════

- Id: 12003
  AegisName: Random_Teleport_Scroll
  Name: Random Teleport Scroll
  Type: Usable
  Script: |
    // Check if can teleport
    if (getmapflag(strcharinfo(3), mf_noteleport)) {
        dispbottom "Cannot teleport on this map!";
        end;
    }
    
    // Check if in combat
    if (checkoption(Option_InCombat)) {
        dispbottom "Cannot use in combat!";
        end;
    }
    
    // Teleport to random position
    .@map$ = strcharinfo(3);
    .@x = rand(50, 300);
    .@y = rand(50, 300);
    
    warp .@map$, .@x, .@y;
    
    specialeffect2 EF_TELEPORTATION;
    dispbottom "Teleported!";

#═══════════════════════════════════════════════════════════
# EXAMPLE 4: Complex Buff Item
#═══════════════════════════════════════════════════════════

- Id: 12004
  AegisName: Power_Elixir
  Name: Power Elixir
  Type: Usable
  Script: |
    // Global cooldown
    if (#power_elixir_cd > gettimetick(2)) {
        .@wait = #power_elixir_cd - gettimetick(2);
        .@minutes = .@wait / 60;
        .@seconds = .@wait % 60;
        dispbottom "Cooldown: " + .@minutes + "m " + .@seconds + "s";
        end;
    }
    
    // Multiple buffs
    sc_start SC_INCATKRATE, 300000, 30;    // +30% ATK
    sc_start SC_INCMATKRATE, 300000, 30;   // +30% MATK
    sc_start SC_INCHITRATE, 300000, 20;    // +20% Hit
    sc_start SC_INCDEFRATE, 300000, 15;    // +15% DEF
    
    // Full heal
    percentheal 100, 100;
    
    // 10 minute cooldown
    #power_elixir_cd = gettimetick(2) + 600;
    
    // Epic feedback
    announce "POWER ELIXIR ACTIVATED! Buffs for 5 minutes!", bc_self | bc_blue;
    specialeffect2 EF_ANGEL;
    specialeffect2 EF_BLESSING;
```

---

## 🎓 Demonstration: Item Scripter NPC

```javascript
//═══════════════════════════════════════════════════════════
// ITEM SCRIPTER DEMONSTRATION
// NPC demonstrating item script concepts
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Item Scripter	4_M_SAGE_C	{
	
	mes "[Item Scripter]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  ITEM SCRIPT MASTER      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Advanced item script demonstration!";
	next;
	
	while(1) {
		mes "[Scripter]";
		mes "Choose a category:";
		
		switch(select("Teleport:Buffs:Quest Items:Combat:Utility:Special:Exit")) {
		case 1:
			callsub(S_TeleportItems);
			break;
		case 2:
			callsub(S_BuffItems);
			break;
		case 3:
			callsub(S_QuestItems);
			break;
		case 4:
			callsub(S_CombatItems);
			break;
		case 5:
			callsub(S_UtilityItems);
			break;
		case 6:
			callsub(S_SpecialItems);
			break;
		case 7:
			mes "[Scripter]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// CATEGORY: Teleport Items
//═══════════════════════════════════════════════════════════

S_TeleportItems:
	mes "[Teleport Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Random Teleport Scroll]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Teleports to random position";
	mes "on current map.";
	mes " ";
	mes "^00FF00Script Example:^000000";
	mes "```";
	mes "if (getmapflag(..., mf_noteleport)) {";
	mes "    dispbottom \"Blocked!\";";
	mes "    end;";
	mes "}";
	mes "warp strcharinfo(3), rand(50,300), rand(50,300);";
	mes "```";
	next;
	
	mes "[2. Return Scroll]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Returns to SavePoint.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getmapflag(..., mf_nowarp)) {";
	mes "    end;";
	mes "}";
	mes "warp \"SavePoint\", 0, 0;";
	mes "```";
	next;
	
	mes "[3. Party Teleport]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Teleports entire party to you.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getpartymember getcharid(1), 1;";
	mes "for (.@i = 0; .@i < $@partymembercount; .@i++) {";
	mes "    warp_party_member .@aid, strcharinfo(3), x, y;";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORY: Buff Items
//═══════════════════════════════════════════════════════════

S_BuffItems:
	mes "[Buff Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Power Elixir]";
	mes " ";
	mes "^FFD700Effects:^000000";
	mes "• +30% ATK (5 min)";
	mes "• +30% MATK (5 min)";
	mes "• +20% Hit (5 min)";
	mes "• Heals 100% HP/SP";
	mes " ";
	mes "^FF0000Cooldown: 10 minutes^000000";
	next;
	
	mes "[Complete Script]";
	mes "```yaml";
	mes "Script: |";
	mes "  if (#cd > gettimetick(2)) {";
	mes "    dispbottom \"Cooldown: ...\"";
	mes "    end;";
	mes "  }";
	mes "  sc_start SC_INCATKRATE, 300000, 30;";
	mes "  sc_start SC_INCMATKRATE, 300000, 30;";
	mes "  percentheal 100, 100;";
	mes "  #cd = gettimetick(2) + 600;";
	mes "```";
	next;
	
	mes "[2. Class-Specific Buff]";
	mes " ";
	mes "^FFD700Concept:^000000";
	mes "Different buff for each class!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "switch (Class) {";
	mes "case Job_Swordman:";
	mes "    sc_start SC_INCATKRATE, 300000, 50;";
	mes "    break;";
	mes "case Job_Magician:";
	mes "    sc_start SC_INCMATKRATE, 300000, 50;";
	mes "    break;";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORY: Quest Items
//═══════════════════════════════════════════════════════════

S_QuestItems:
	mes "[Quest Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Experience Tome]";
	mes " ";
	mes "^FFD700Effects:^000000";
	mes "• +100,000 Base EXP";
	mes "• +50,000 Job EXP";
	mes "• 100x Red Potion";
	mes " ";
	mes "^FF0000Single use^000000";
	mes "^FFD700Minimum level: 50^000000";
	next;
	
	mes "[Script]";
	mes "```yaml";
	mes "Script: |";
	mes "  if (#exp_tome_used) {";
	mes "    dispbottom \"Already used!\";";
	mes "    end;";
	mes "  }";
	mes "  if (BaseLevel < 50) {";
	mes "    dispbottom \"Level 50 required!\";";
	mes "    end;";
	mes "  }";
	mes "  #exp_tome_used = 1;";
	mes "  getexp 100000, 50000;";
	mes "  getitem 501, 100;";
	mes "  announce \"Tome used!\", bc_self;";
	mes "```";
	next;
	
	mes "[2. Reward Box]";
	mes " ";
	mes "^FFD700Concept:^000000";
	mes "Box that gives random items";
	mes "based on probabilities.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@roll = rand(1, 100);";
	mes "if (.@roll <= 50) {";
	mes "    getitem 501, 10;  // 50%";
	mes "} else if (.@roll <= 80) {";
	mes "    getitem 502, 5;   // 30%";
	mes "} else if (.@roll <= 95) {";
	mes "    getitem 503, 3;   // 15%";
	mes "} else {";
	mes "    getitem 714, 1;   // 5%";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORY: Combat Items
//═══════════════════════════════════════════════════════════

S_CombatItems:
	mes "[Combat Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Emergency Heal]";
	mes " ";
	mes "^FFD700Concept:^000000";
	mes "Heals ONLY if HP < 30%!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@hp_percent = (Hp * 100) / MaxHp;";
	mes "if (.@hp_percent >= 30) {";
	mes "    dispbottom \"HP still high!\";";
	mes "    end;";
	mes "}";
	mes "percentheal 100, 0;";
	mes "dispbottom \"Emergency healed!\";";
	mes "```";
	next;
	
	mes "[2. Combat Boost]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Buffs ONLY in combat.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (!checkoption(Option_InCombat)) {";
	mes "    dispbottom \"Use in combat!\";";
	mes "    end;";
	mes "}";
	mes "sc_start SC_INCREASEAGI, 60000, 10;";
	mes "sc_start SC_BLESSING, 60000, 10;";
	mes "```";
	next;
	
	mes "[3. Last Stand]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "If HP < 10%: Invulnerable 5s!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@hp_percent = (Hp * 100) / MaxHp;";
	mes "if (.@hp_percent >= 10) {";
	mes "    end;";
	mes "}";
	mes "sc_start SC_AETERNA_IMMUNE, 5000, 1;";
	mes "announce \"LAST STAND ACTIVATED!\", bc_self;";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORY: Utility Items
//═══════════════════════════════════════════════════════════

S_UtilityItems:
	mes "[Utility Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Identify All]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Identifies ALL items.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getinventorylist;";
	mes ".@identified = 0;";
	mes "for (.@i = 0; .@i < @inventorylist_count; .@i++) {";
	mes "    if (!@inventorylist_identify[.@i]) {";
	mes "        // Identify item";
	mes "        .@identified++;";
	mes "    }";
	mes "}";
	mes "dispbottom \"Identified: \" + .@identified;";
	mes "```";
	next;
	
	mes "[2. Repair Kit]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Repairs broken equipment.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getinventorylist;";
	mes ".@repaired = 0;";
	mes "for (.@i = 0; .@i < @inventorylist_count; .@i++) {";
	mes "    if (@inventorylist_attribute[.@i] == 1) {";
	mes "        // Repair (attribute = 0)";
	mes "        .@repaired++;";
	mes "    }";
	mes "}";
	mes "dispbottom \"Repaired: \" + .@repaired;";
	mes "```";
	next;
	
	mes "[3. Weight Reducer]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Reduces weight temporarily.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (#weight_reducer_active) {";
	mes "    dispbottom \"Already active!\";";
	mes "    end;";
	mes "}";
	mes "#weight_reducer_active = 1;";
	mes "// Increase MaxWeight for 5 min";
	mes "sc_start SC_INCMAXWEIGHT, 300000, 2000;";
	mes "addtimer 300000, \"OnWeightEnd\";";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORY: Special Items
//═══════════════════════════════════════════════════════════

S_SpecialItems:
	mes "[Special Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Summon Pet Helper]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Summons friendly mob.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getmapflag(strcharinfo(3), mf_nomob)) {";
	mes "    dispbottom \"Cannot summon here!\";";
	mes "    end;";
	mes "}";
	mes "// Summon Poring";
	mes "monster strcharinfo(3), 0, 0, \"Helper\", 1002, 1;";
	mes "dispbottom \"Poring summoned!\";";
	mes "```";
	next;
	
	mes "[2. Guild Buff Item]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Buffs all online guild members!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getcharid(2) == 0) {";
	mes "    dispbottom \"No guild!\";";
	mes "    end;";
	mes "}";
	mes "// Buff entire guild";
	mes "getguildmember getcharid(2), 1;";
	mes "for (.@i = 0; .@i < $@guildmembercount; .@i++) {";
	mes "    // Apply buff if online";
	mes "}";
	mes "```";
	next;
	
	mes "[3. Map-Wide Announcement]";
	mes " ";
	mes "^FFD700Effect:^000000";
	mes "Sends message to ENTIRE map.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "announce strcharinfo(0) + \" used special item!\",";
	mes "    bc_map | bc_blue;";
	mes "// Effect on everyone on map";
	mes "mapannounce strcharinfo(3),";
	mes "    \"Magical energy in the air!\",";
	mes "    bc_map;";
	mes "```";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Scripts in items** - Code in item_db.yml  
✅ **Validations** - Mapflags, cooldowns, requirements  
✅ **Teleport** - Warp, random, return  
✅ **Complex buffs** - Multiple effects  
✅ **Quest items** - Single use, rewards  
✅ **Combat items** - Conditional in battle  
✅ **Utility** - Identify, repair, weight  
✅ **Special** - Summon, guild, map-wide  

### Mastery Checklist

- [ ] Can I add scripts to item_db.yml?
- [ ] Do I implement adequate validations?
- [ ] Do I use cooldowns effectively?
- [ ] Do I create visual and text feedback?
- [ ] Do I consider balance and exploits?
- [ ] Do I document scripts clearly?

### Common Errors

```javascript
// ❌ ERROR 1: Forgetting indentation in YAML
Script: |
itemheal 100, 0;  // WRONG! Needs indentation!

// ✅ CORRECT:
Script: |
  itemheal 100, 0;  // 2 spaces indentation

// ❌ ERROR 2: Not validating cooldown
sc_start SC_INCATKRATE, 300000, 30;
// Player can use infinitely!

// ✅ CORRECT:
if (#cd > gettimetick(2)) {
    end;
}
sc_start SC_INCATKRATE, 300000, 30;
#cd = gettimetick(2) + 600;

// ❌ ERROR 3: Not consuming item
// In item script, it's consumed automatically
// BUT if using end; before applying effect:
if (condition) {
    end;  // Item consumed but no effect!
}

// ✅ CORRECT:
if (condition) {
    dispbottom "Cannot use!";
    // Add item back if necessary
    // getitem XXX, 1;
    end;
}
```

---

**[→ Next Lesson: Trade Systems](lesson-17-trade-systems.md)**

[← Previous Lesson](lesson-15-combos.md) | [Back to Module](README.md)
