# Lesson 18: Evolution Systems (Pet/Hom/Merc)

## 🎯 Objective
Create custom evolution systems for pets, homunculus and mercenaries with unique mechanics.

**Duration:** 1.5 hours | **Level:** Expert

---

## 📖 Evolution Systems Concept

**Evolution** = Transformation of companions into more powerful forms.

**Possible Mechanics:**
1. **Level-based** (Lv 99 → Evolve)
2. **Item-based** (Collect items → Evolve)
3. **Quest-based** (Complete quest → Evolve)
4. **Time-based** (X days → Evolve)
5. **Hybrid** (Multiple requirements)

---

## 💡 Custom Pet Evolution System

```javascript
prontera,160,185,4	script	Pet Evolutionist	4_F_VALKYRIE	{
	if (getpetinfo(0) == 0) {
		mes "You need a pet!";
		close;
	}
	
	.@pet_class = getpetinfo(1);
	.@intimacy = getpetinfo(3);
	
	mes "[Pet Evolutionist]";
	mes "Pet Evolution System!";
	next;
	
	// Define evolutions
	setarray .@from[0], 1002, 1113, 1063, 1031;  // Poring, Drops, Lunatic, Poporing
	setarray .@to[0], 1242, 1784, 1219, 1784;     // Evolutions
	setarray .@items[0], 969, 991, 7938, 7227;    // Required items
	setarray .@amounts[0], 10, 5, 20, 15;
	
	// Find evolution
	.@found = -1;
	for (.@i = 0; .@i < getarraysize(.@from); .@i++) {
		if (.@from[.@i] == .@pet_class) {
			.@found = .@i;
			break;
		}
	}
	
	if (.@found == -1) {
		mes "Your pet can't evolve!";
		close;
	}
	
	mes "Evolve to: ^00FF00" + strmobinfo(1, .@to[.@found]) + "^000000";
	mes "Requirements:";
	mes "• Intimacy: 1000";
	mes "• " + .@amounts[.@found] + "x " + getitemname(.@items[.@found]);
	next;
	
	if (.@intimacy < 1000) {
		mes "Intimacy too low!";
		close;
	}
	
	if (countitem(.@items[.@found]) < .@amounts[.@found]) {
		mes "Not enough items!";
		close;
	}
	
	delitem .@items[.@found], .@amounts[.@found];
	makepet .@to[.@found];
	
	mes "^00FF00Pet evolved!^000000";
	specialeffect2 EF_ABSORBSPIRITS;
	close;
}
```

---

## 🔥 Homunculus Growth Stages

```javascript
-	script	HomGrowthSystem	-1,{
end;

OnPCLevelUpEvent:
	if (!checkhomcall()) end;
	
	.@hom_level = gethominfo(6);
	
	// Growth stages with bonuses
	if (.@hom_level == 50) {
		announce "Your Homunculus reached level 50! Bonus unlocked!", bc_self | bc_blue;
		getitem 12414, 1;  // Aspersio Scroll
	}
	else if (.@hom_level == 75) {
		announce "Your Homunculus reached level 75! Special skill!", bc_self | bc_blue;
		getitem 12415, 1;  // Assumptio Scroll
	}
	else if (.@hom_level == 99) {
		announce "Your Homunculus reached MAX level! Ready to evolve!", bc_self | bc_WoE;
		getitem 7227, 5;  // TCG Card
	}
	end;
}
```

---

## 🎁 Mercenary Tier Upgrade System

```javascript
prontera,145,185,4	script	Merc Upgrader	4_M_ARMORMAN	{
	mes "[Merc Upgrader]";
	mes "Mercenary Upgrades!";
	mes "Transform your mercenary to ELITE version!";
	next;
	
	if (getmercinfo(0) == 0) {
		mes "You need a mercenary!";
		close;
	}
	
	.@merc_class = getmercinfo(1);
	.@merc_kills = getmercinfo(6);
	
	// Define upgrades
	switch (.@merc_class) {
		case 6017:  // Archer → Elite Archer
			.@new_merc = 6020;
			.@req_kills = 100;
			.@req_item = 1723;  // Arbalest
			break;
		case 6018:  // Swordsman → Elite Swordsman
			.@new_merc = 6021;
			.@req_kills = 100;
			.@req_item = 1185;  // Violet Fear
			break;
		default:
			mes "Your mercenary can't be upgraded!";
			close;
	}
	
	mes "Upgrade to: ELITE";
	mes "Requirements:";
	mes "• 100 Kills (current: " + .@merc_kills + ")";
	mes "• 1x " + getitemname(.@req_item);
	next;
	
	if (.@merc_kills < .@req_kills) {
		mes "Not enough kills!";
		close;
	}
	
	if (countitem(.@req_item) < 1) {
		mes "Missing item!";
		close;
	}
	
	delitem .@req_item, 1;
	mercenary_delete;
	mercenary_create .@new_merc, 3600000;  // 1 hour
	
	mes "^00FF00MERCENARY UPGRADED!^000000";
	specialeffect2 EF_COIN;
	close;
}
```

---

## 📚 Summary
✅ Custom pet evolution ✅ Homunculus growth stages ✅ Mercenary tier upgrades ✅ Reward systems ✅ Level-based mechanics ✅ Item-based mechanics ✅ Hybrid requirements

**Congratulations! You completed the Pet/Hom/Merc Systems block!** 🎉

**[→ Next: Achievement System](lesson-19-achievement-system.md)**
[← Previous](lesson-17-mercenary.md) | [Module](README.md)
